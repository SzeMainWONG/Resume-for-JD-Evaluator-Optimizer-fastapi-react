# Implementation Plan: Next.js + React + CopilotKit + FastAPI Architecture

This plan transitions our Resume Evaluator-Optimizer from a single-script Streamlit prototype into a SaaS-grade, multi-page, reactive web application.

---

## 📂 1. Directory Structure

We will transition the monorepo layout into two primary folders: `backend/` and `frontend/`.

```bash
├── backend/                  # Python FastAPI REST Backend & CrewAI Loop
│   ├── main.py               # FastAPI server & route handlers
│   ├── agents.py             # CrewAI Agent factory
│   ├── tasks.py              # CrewAI Task factory (Pydantic schemas)
│   ├── loop_guard.py         # Multi-round Loop Guard controller
│   └── requirements.txt      # Python dependencies (FastAPI, CrewAI, pypdf)
│
├── frontend/                 # Next.js React Frontend & CopilotKit Interface
│   ├── app/
│   │   ├── layout.tsx        # HTML wrapper with <CopilotKit> provider
│   │   ├── page.tsx          # Interactive Canvas Workspace & Sidebar UI
│   │   └── api/
│   │       └── copilotkit/
│   │           └── route.ts  # Next.js Server Actions / Copilot Runtime Endpoint
│   ├── package.json          # Node.js dependencies (React, Tailwinds, CopilotKit)
│   └── tailwind.config.ts    # Styling configurations
│
├── skills.md                 # Agent roles & safety guardrails
├── DESIGN_SPEC.md            # System architecture details
├── QUICK_START.md            # Detailed multi-tier startup guide
└── README.md                 # Project summary
```

---

## 📡 2. API Communication Spec (FastAPI)

FastAPI will expose three principal endpoints on `http://localhost:8000`:

1.  `POST /api/parse-pdf`
    *   **Description**: Ingests a raw multipart PDF upload and returns extracted text.
    *   **Payload**: Multipart File upload.
    *   **Response**: `{"text": "..."}`
2.  `POST /api/plan`
    *   **Description**: Accepts a resume and Job Description, and runs the `Planner Agent` once.
    *   **Payload**: `{"resume_text": "...", "jd_text": "..."}`
    *   **Response**: `{"gap_analysis": "...", "questions": ["Q1", "Q2", "Q3"]}`
3.  `POST /api/optimize`
    *   **Description**: Receives inputs + questionnaires, runs the complete Evaluator-Optimizer loop with `Loop Guard` checks, and streams/returns the final result.
    *   **Payload**:
        ```json
        {
          "resume_text": "...",
          "jd_text": "...",
          "gap_analysis": "...",
          "answers_text": "...",
          "target_score": 85,
          "max_iterations": 3,
          "provider": "Anthropic",
          "model_name": "claude-3-5-sonnet-20241022",
          "api_key": "sk-..."
        }
        ```
    *   **Response**: `OptimizationSessionResult` (best score, tailored resume, scores over iterations, final feedback, and logs).

---

## 🎨 3. CopilotKit Frontend Components

### A. Context Ingestion (`useCopilotReadable`)
We will register React states into Copilot's active context window so the AI always has full awareness of:
*   The current Job Description text.
*   The original resume contents.
*   The interactive user answers.

### B. Inline Canvas Actions (`useCopilotAction`)
We will register client-side callback actions:
*   `updateResumeText(newText)`: Allows the Optimizer Agent to update the central Canvas draft text dynamically.
*   `updateAtsScore(newScore)`: Allows the Evaluator Agent to report and update the matching metrics dynamically on-screen.

### C. Copilot Sidebar (`<CopilotSidebar>`)
*   Provides a polished, sliding chat interface where the Planner Agent asks questions, and the candidate answers.
*   Lets the candidate ask conversational follow-up questions directly to the AI (e.g., "Why did you rewrite Acem Corp's bullet point?").

---

## 🛠️ 4. Verification & Running Plan
*   **Backend**: Run with `uvicorn main:app --host 0.0.0.0 --port 8000 --reload`
*   **Frontend**: Run with `npm run dev` (serving on port 3000)
*   Integrate API keys seamlessly via local environment variables or UI text inputs.
