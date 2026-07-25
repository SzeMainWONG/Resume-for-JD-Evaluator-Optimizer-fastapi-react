import os
import sys

# Force mock keys in environment on startup to bypass CrewAI's import-time and default credential checks
if "OPENAI_API_KEY" not in os.environ or not os.environ["OPENAI_API_KEY"]:
    os.environ["OPENAI_API_KEY"] = "mock-openai-key-for-crewai-validation"

from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
import pypdf

# Add current path to import agents, tasks, loop_guard correctly
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from loop_guard import run_planning_phase, run_optimization_loop

app = FastAPI(
    title="Resume Evaluator-Optimizer API",
    description="SaaS Backend managing CrewAI multi-agent cycles and Loop Guards",
    version="1.0.0"
)

# Configure CORS so our Next.js frontend can communicate seamlessly with cookies/credentials
app.add_middleware(
    CORSMiddleware,
    allow_origin_regex=r"https://.*-student-32\.mrchloep\.com|https://.*\.mrchloep\.com|http://localhost:.*|http://127\.0\.0\.1:.*",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- REQUEST/RESPONSE SCHEMAS ---
class PlanRequest(BaseModel):
    resume_text: str
    jd_text: str
    provider: str = Field(default="Anthropic")
    model_name: str = Field(default="claude-3-5-sonnet-20241022")
    api_key: str

class OptimizationRequest(BaseModel):
    resume_text: str
    jd_text: str
    gap_analysis: str
    answers_text: str
    target_score: int = Field(default=85)
    max_iterations: int = Field(default=3)
    provider: str = Field(default="Anthropic")
    model_name: str = Field(default="claude-3-5-sonnet-20241022")
    api_key: str


# --- ENDPOINTS ---
@app.get("/")
def read_root():
    return {"status": "online", "message": "Resume Evaluator-Optimizer API Server is active!"}

@app.post("/api/parse-pdf")
async def parse_pdf(file: UploadFile = File(...)):
    """
    Ingests a PDF resume upload, extracts all text and returns it.
    """
    if not file.filename.endswith('.pdf'):
        raise HTTPException(status_code=400, detail="Only PDF file uploads are accepted.")

    try:
        reader = pypdf.PdfReader(file.file)
        text = ""
        for page in reader.pages:
            content = page.extract_text()
            if content:
                text += content + "\n"
        return {"text": text.strip()}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to parse PDF resume: {str(e)}")

@app.post("/api/plan")
def generate_plan(payload: PlanRequest):
    """
    Triggers the Planner Agent to perform comparative analysis and yield clarifying questions.
    """
    resolved_key = payload.api_key
    if resolved_key == "placeholder-env":
        if payload.provider == "Anthropic":
            resolved_key = os.environ.get("ANTHROPIC_API_KEY", "")
        elif payload.provider == "OpenAI":
            resolved_key = os.environ.get("OPENAI_API_KEY", "")
        elif payload.provider == "Google":
            resolved_key = os.environ.get("GEMINI_API_KEY") or os.environ.get("GOOGLE_API_KEY") or ""

    if not resolved_key or not resolved_key.strip():
        raise HTTPException(status_code=400, detail=f"API Key for {payload.provider} is required.")

    try:
        planning_result = run_planning_phase(
            provider=payload.provider,
            model_name=payload.model_name,
            api_key=resolved_key,
            resume_text=payload.resume_text,
            jd_text=payload.jd_text
        )
        return {
            "gap_analysis": planning_result.gap_analysis,
            "questions": planning_result.questions
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error running Planner Agent: {str(e)}")

@app.post("/api/optimize")
def optimize_resume(payload: OptimizationRequest):
    """
    Executes the multi-round Evaluator-Optimizer feedback loop with Loop Guard.
    """
    resolved_key = payload.api_key
    if resolved_key == "placeholder-env":
        if payload.provider == "Anthropic":
            resolved_key = os.environ.get("ANTHROPIC_API_KEY", "")
        elif payload.provider == "OpenAI":
            resolved_key = os.environ.get("OPENAI_API_KEY", "")
        elif payload.provider == "Google":
            resolved_key = os.environ.get("GEMINI_API_KEY") or os.environ.get("GOOGLE_API_KEY") or ""

    if not resolved_key or not resolved_key.strip():
        raise HTTPException(status_code=400, detail=f"API Key for {payload.provider} is required.")

    try:
        session_result = run_optimization_loop(
            provider=payload.provider,
            model_name=payload.model_name,
            api_key=resolved_key,
            resume_text=payload.resume_text,
            jd_text=payload.jd_text,
            gap_analysis=payload.gap_analysis,
            answers_text=payload.answers_text,
            target_score=payload.target_score,
            max_iterations=payload.max_iterations
        )

        # Format history records to simple dictionary list
        history_list = []
        for h in session_result.history:
            history_list.append({
                "iteration": h.iteration,
                "score": h.score,
                "resume_text": h.resume_text,
                "matched_keywords": h.matched_keywords,
                "missing_gaps": h.missing_gaps,
                "recommendations": h.recommendations
            })

        return {
            "success": session_result.success,
            "best_iteration": session_result.best_iteration,
            "best_score": session_result.best_score,
            "best_resume": session_result.best_resume,
            "best_evaluation": session_result.best_evaluation,
            "termination_reason": session_result.termination_reason,
            "history": history_list
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error running optimization loop: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
