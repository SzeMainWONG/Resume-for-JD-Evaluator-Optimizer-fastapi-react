from crewai import Crew
from agents import ResumeCrewsAgents
from tasks import ResumeCrewsTasks
from pydantic import BaseModel
import time

class LoopIterationData(BaseModel):
    iteration: int
    score: int
    resume_text: str
    matched_keywords: list[str]
    missing_gaps: list[str]
    recommendations: list[str]

class OptimizationSessionResult(BaseModel):
    success: bool
    best_iteration: int
    best_score: int
    best_resume: str
    best_evaluation: dict
    history: list[LoopIterationData]
    termination_reason: str

def run_planning_phase(provider: str, model_name: str, api_key: str, resume_text: str, jd_text: str):
    """
    Runs the Planner Agent to generate gaps and clarifying questions.
    """
    # Instantiate agents and tasks
    agents_factory = ResumeCrewsAgents(provider, model_name, api_key)
    tasks_factory = ResumeCrewsTasks()

    planner = agents_factory.planner_agent()
    plan_task = tasks_factory.planning_task(planner, resume_text, jd_text)

    local_embedder = {
        "provider": "huggingface",
        "config": {
            "model": "all-MiniLM-L6-v2"
        }
    }

    crew = Crew(
        agents=[planner],
        tasks=[plan_task],
        verbose=True,
        manager_llm=agents_factory.llm,
        embedder=local_embedder
    )

    result = crew.kickoff()

    # Extract the Pydantic PlanningResult
    planning_res = result.pydantic
    return planning_res


def run_optimization_loop(
    provider: str,
    model_name: str,
    api_key: str,
    resume_text: str,
    jd_text: str,
    gap_analysis: str,
    answers_text: str,
    target_score: int = 85,
    max_iterations: int = 3,
    status_callback=None
) -> OptimizationSessionResult:
    """
    Executes the Evaluator-Optimizer loop with a loop guard.
    """
    agents_factory = ResumeCrewsAgents(provider, model_name, api_key)
    tasks_factory = ResumeCrewsTasks()

    optimizer = agents_factory.optimizer_agent()
    evaluator = agents_factory.evaluator_agent()

    history = []
    best_score = -1
    best_resume = ""
    best_evaluation = None
    best_iteration = 0

    current_feedback = ""
    termination_reason = "Max iterations reached without hitting target score."

    # Use local HuggingFace embeddings to completely disable default OpenAI embeddings checks
    local_embedder = {
        "provider": "huggingface",
        "config": {
            "model": "all-MiniLM-L6-v2"
        }
    }

    for i in range(1, max_iterations + 1):
        if status_callback:
            status_callback(f"🔄 **Starting Optimization Round {i} of {max_iterations}...**", "status", i)

        # 1. OPTIMIZER PHASE
        if status_callback:
            status_callback(f"✍️ Round {i}: Optimizer Agent is writing/revising the resume...", "status", i)

        opt_task = tasks_factory.optimization_task(
            optimizer,
            resume_text,
            jd_text,
            gap_analysis,
            answers_text,
            current_feedback
        )

        optimizer_crew = Crew(
            agents=[optimizer],
            tasks=[opt_task],
            verbose=True,
            manager_llm=agents_factory.llm,
            embedder=local_embedder
        )

        opt_result = optimizer_crew.kickoff()
        current_resume = opt_result.raw

        # 2. EVALUATOR PHASE
        if status_callback:
            status_callback(f"🔍 Round {i}: Evaluator Agent is auditing the revised resume...", "status", i)

        eval_task = tasks_factory.evaluation_task(evaluator, current_resume, jd_text)

        evaluator_crew = Crew(
            agents=[evaluator],
            tasks=[eval_task],
            verbose=True,
            manager_llm=agents_factory.llm,
            embedder=local_embedder
        )

        eval_result_crew = evaluator_crew.kickoff()
        eval_pydantic = eval_result_crew.pydantic

        current_score = eval_pydantic.score
        matched = eval_pydantic.matched_keywords
        gaps = eval_pydantic.missing_gaps
        recs = eval_pydantic.recommendations

        # Record iteration details
        iter_data = LoopIterationData(
            iteration=i,
            score=current_score,
            resume_text=current_resume,
            matched_keywords=matched,
            missing_gaps=gaps,
            recommendations=recs
        )
        history.append(iter_data)

        if status_callback:
            status_callback(
                f"✅ **Round {i} Complete!** Score: **{current_score}/100**",
                "result",
                iter_data
            )

        # Update best tracker
        if current_score > best_score:
            best_score = current_score
            best_resume = current_resume
            best_evaluation = {
                "score": current_score,
                "matched_keywords": matched,
                "missing_gaps": gaps,
                "recommendations": recs
            }
            best_iteration = i

        # LOOP GUARD CHECK 1: Target Score Met
        if current_score >= target_score:
            termination_reason = f"Target score of {target_score} met (achieved {current_score}) in Round {i}!"
            break

        # LOOP GUARD CHECK 2: Plateau or Decreasing Quality (Cycle Protection)
        if i >= 2:
            prev_score = history[-2].score
            if current_score <= prev_score:
                termination_reason = (
                    f"Loop Guard Intervention: Score plateaued or decreased "
                    f"({prev_score} -> {current_score}) between Round {i-1} and {i}. "
                    f"Stopping early to prevent infinite loops and token waste."
                )
                break

        # If continuing, construct feedback for the next iteration
        current_feedback = (
            f"--- Evaluator Feedback from Round {i} (Score: {current_score}/100) ---\n"
            f"Matched Strengths: {', '.join(matched)}\n"
            f"Remaining Gaps: {', '.join(gaps)}\n"
            f"Required Adjustments:\n" + "\n".join([f"- {r}" for r in recs])
        )

        # Add a tiny rest to prevent rate-limiting or API hammering
        time.sleep(1)

    success = best_score >= target_score

    return OptimizationSessionResult(
        success=success,
        best_iteration=best_iteration,
        best_score=best_score,
        best_resume=best_resume,
        best_evaluation=best_evaluation,
        history=history,
        termination_reason=termination_reason
    )
