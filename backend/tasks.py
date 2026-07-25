from crewai import Task
from pydantic import BaseModel, Field
from typing import List

# Define Pydantic models for structured outputs to ensure robust parsing
class PlanningResult(BaseModel):
    gap_analysis: str = Field(description="Brief summary of main gaps identified between Resume and JD.")
    questions: List[str] = Field(description="List of 3 to 5 highly specific, high-yield questions to ask the candidate to fill identified gaps. Do not write more than 5.")

class EvaluationResult(BaseModel):
    score: int = Field(description="The ATS match score from 0 to 100 representing alignment.")
    matched_keywords: List[str] = Field(description="List of keywords, technologies, or competencies successfully matched.")
    missing_gaps: List[str] = Field(description="List of critical keywords, requirements, or achievements still missing or weak.")
    recommendations: List[str] = Field(description="Specific actionable recommendations for further improvement.")


class ResumeCrewsTasks:
    def planning_task(self, agent, resume_text, jd_text) -> Task:
        return Task(
            description=(
                "Analyze the candidate's original resume against the target job description.\n\n"
                "Original Resume:\n"
                "-------------------\n"
                "{resume_text}\n"
                "-------------------\n\n"
                "Target Job Description:\n"
                "-------------------\n"
                "{jd_text}\n"
                "-------------------\n\n"
                "Identify key gaps including technical tools, systems, domains, or scale metrics requested in the JD but absent in the resume. "
                "Draft exactly 3 to 5 highly specific, open-ended questions designed to prompt the candidate for truthful, high-value career details that could bridge these gaps. "
                "For example: 'The JD mentions AWS CDK experience, but your resume only lists AWS in general. Have you used AWS CDK, and if so, how?'"
            ),
            expected_output="A structured PlanningResult with gap analysis and 3 to 5 targeted questions.",
            agent=agent,
            output_pydantic=PlanningResult
        )

    def optimization_task(self, agent, resume_text, jd_text, gap_analysis, answers_text, feedback_text="") -> Task:
        feedback_prompt = ""
        if feedback_text:
            feedback_prompt = (
                "\n\nCRITICAL - PREVIOUS EVALUATION FEEDBACK TO INTEGRATE:\n"
                "The Evaluator reviewed your previous draft and provided the following gaps/suggestions. "
                "You MUST address these suggestions in this iteration:\n"
                f"{feedback_text}\n"
            )

        return Task(
            description=(
                "Tailor the candidate's resume to align with the Job Description, incorporating the original resume, "
                "the gap analysis, and the candidate's explicit answers to the planner's questions.\n\n"
                "Original Resume:\n"
                "-------------------\n"
                "{resume_text}\n"
                "-------------------\n\n"
                "Target Job Description:\n"
                "-------------------\n"
                "{jd_text}\n"
                "-------------------\n\n"
                "Planner's Gap Analysis:\n"
                "-------------------\n"
                f"{gap_analysis}\n"
                "-------------------\n\n"
                "Candidate's Answers to Planner's Questions:\n"
                "-------------------\n"
                f"{answers_text}\n"
                "-------------------\n"
                f"{feedback_prompt}\n\n"
                "TASK DIRECTIONS:\n"
                "1. Rewrite the resume sections (Summary, Experience, Skills, Projects, etc.) to highlight matching achievements.\n"
                "2. Integrate keywords from the JD and details from the candidate's answers naturally. Use active voice and the STAR method.\n"
                "3. CRITICAL: NEVER hallucinate any facts. If the candidate didn't answer a question or list a skill, DO NOT add it. You can only rephrase, restructure, and emphasize real, verified facts.\n"
                "4. Maintain a clean, standard resume outline in clean Markdown formatting."
            ),
            expected_output="A fully tailored, professional resume in clear Markdown format, emphasizing STAR accomplishments.",
            agent=agent
        )

    def evaluation_task(self, agent, optimized_resume_text, jd_text) -> Task:
        return Task(
            description=(
                "Perform a rigorous ATS audit and recruiter assessment on the newly optimized resume against the Job Description.\n\n"
                "Optimized Resume:\n"
                "-------------------\n"
                "{optimized_resume_text}\n"
                "-------------------\n\n"
                "Target Job Description:\n"
                "-------------------\n"
                "{jd_text}\n"
                "-------------------\n\n"
                "Your job is to objectively calculate an ATS alignment score from 0 to 100 based on keyword matching, "
                "years of experience, and role alignment. "
                "List matched requirements, critical missing elements, and actionable recommendations to help the resume reach a higher score in the next iteration."
            ),
            expected_output="A structured EvaluationResult containing the score, matched keywords, missing gaps, and actionable recommendations.",
            agent=agent,
            output_pydantic=EvaluationResult
        )
