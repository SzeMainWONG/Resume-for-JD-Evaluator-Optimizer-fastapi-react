import os

# Force mock keys in environment on startup to bypass CrewAI's import-time and default credential checks
if "OPENAI_API_KEY" not in os.environ or not os.environ["OPENAI_API_KEY"]:
    os.environ["OPENAI_API_KEY"] = "mock-openai-key-for-crewai-validation"

from crewai import Agent, LLM

def get_llm(provider, model_name, api_key, temperature=0.2):
    """
    Helper function to instantiate CrewAI Native LLM based on provider, model, and API Key.
    """

    if provider == "Anthropic":
        return LLM(
            model=f"anthropic/{model_name}",
            api_key=api_key,
            temperature=temperature
        )
    elif provider == "OpenAI":
        return LLM(
            model=f"openai/{model_name}",
            api_key=api_key,
            temperature=temperature
        )
    elif provider == "Google":
        return LLM(
            model=f"gemini/{model_name}",
            api_key=api_key,
            temperature=temperature
        )
    else:
        return LLM(model="openai/gpt-4-turbo", api_key=api_key, temperature=temperature)

class ResumeCrewsAgents:
    def __init__(self, provider, model_name, api_key):
        self.llm = get_llm(provider, model_name, api_key)

    def planner_agent(self) -> Agent:
        return Agent(
            role="Resume Planner Agent",
            goal="Analyze gaps between the candidate's Resume and Job Description, and draft 3 to 5 customized, high-yield clarifying questions for the candidate to fill those gaps.",
            backstory=(
                "You are a seasoned career strategist and former head of executive recruiting. "
                "You possess a keen eye for finding the disconnects between what a job description demands "
                "and what a candidate's resume actually highlights. "
                "Before any editing begins, you audit the resume against the target job description to find missing "
                "key technologies, metrics, and experience gaps. Rather than guessing, you formulate "
                "highly focused questions to extract verified details from the candidate's career history. "
                "You must never assume the candidate has a skill; you must always ask first."
            ),
            verbose=True,
            llm=self.llm,
            allow_delegation=False
        )

    def optimizer_agent(self) -> Agent:
        return Agent(
            role="Resume Optimizer Agent",
            goal="Tailor the candidate's resume content to perfectly align with the Job Description, "
                 "incorporating original resume details and the candidate's answers to the clarifying questions.",
            backstory=(
                "You are a Senior Professional Resume Writer with an outstanding track record of helping candidates "
                "land interviews at top tech companies. You are a master of professional communication, impact-driven "
                "writing, and the STAR (Situation, Task, Action, Result) method. You rewrite bullet points to emphasize "
                "relevant achievements, integrate keywords naturally, and maintain standard professional structures. "
                "CRITICAL: You are strictly forbidden from inventing companies, dates, degrees, certifications, or "
                "technologies. You can only use skills and experiences explicitly backed by the original resume "
                "or the candidate's answers."
            ),
            verbose=True,
            llm=self.llm,
            allow_delegation=False
        )

    def evaluator_agent(self) -> Agent:
        return Agent(
            role="Resume Evaluator Agent",
            goal="Conduct a rigorous ATS and recruiter audit of the optimized resume against the Job Description, "
                 "calculating an ATS match score (0-100) and producing detailed structured feedback.",
            backstory=(
                "You are a simulated Applicant Tracking System (ATS) and an extremely selective corporate recruiter. "
                "You do not give easy passes. You audit resumes with an objective, highly critical eye, checking "
                "for explicit keyword alignment, depth of experience, and quantifiably measured outcomes. "
                "You must score the resume on a strict rubric (0 to 100) and output a highly structured analysis."
            ),
            verbose=True,
            llm=self.llm,
            allow_delegation=False
        )
