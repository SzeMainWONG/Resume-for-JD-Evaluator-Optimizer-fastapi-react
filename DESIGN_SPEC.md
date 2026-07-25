# Design Specification: SaaS Multi-Agent Resume Copilot Workspace

This Design Specification outlines the system architecture, REST endpoints, CopilotKit integration points, and Pydantic validation structures of our Next.js + FastAPI Resume Optimizer.

---

## 1. Modular SaaS Architecture

The application is structured as a decoupled monorepo composed of an asynchronous **Next.js React Frontend** and a high-performance **Python FastAPI Backend**.

```
  ┌────────────────────────────────────────────────────────┐
  │                   NEXT.JS FRONTEND                     │
  │                  (localhost:3000)                      │
  │                                                        │
  │   - React Canvas Workspace (Dashboard, Tabs)           │
  │   - useCopilotReadable (Syncs states to AI context)     │
  │   - useCopilotAction (AI triggers UI updates & loops)  │
  │   - <CopilotSidebar> (Slide-out Chat Interface)        │
  └──────────────────────────┬─────────────────────────────┘
                             │
            REST API calls   │   /api/parse-pdf
            & state syncs    │   /api/plan
                             │   /api/optimize
                             ▼
  ┌────────────────────────────────────────────────────────┐
  │                    FASTAPI BACKEND                     │
  │                  (localhost:8000)                      │
  │                                                        │
  │   - FastAPI REST Server & CORS Middleware              │
  │   - PDF parser (pypdf Text Extraction Engine)           │
  │   - CrewAI Agents & Task Factory Definitions            │
  │   - Programmatic Loop Guard (State-Machine Controller) │
  └────────────────────────────────────────────────────────┘
```

---

## 2. API Schema Specification (FastAPI)

The backend exposes three REST endpoints to drive the optimization phases:

### A. PDF Ingestion `/api/parse-pdf`
*   **Method**: `POST`
*   **Payload**: Multipart Form-Data (Key: `file`, Type: `.pdf` file)
*   **Response**:
    ```json
    {
      "text": "Extracted resume content..."
    }
    ```

### B. Strategic Gap Analysis `/api/plan`
*   **Method**: `POST`
*   **Payload**:
    ```json
    {
      "resume_text": "...",
      "jd_text": "...",
      "provider": "Anthropic",
      "model_name": "claude-3-5-sonnet-20241022",
      "api_key": "sk-..."
    }
    ```
*   **Response** (`PlanningResult` schema):
    ```json
    {
      "gap_analysis": "Comparative audit summary...",
      "questions": ["Q1", "Q2", "Q3"]
    }
    ```

### C. Feedback Optimization Loop `/api/optimize`
*   **Method**: `POST`
*   **Payload**:
    ```json
    {
      "resume_text": "...",
      "jd_text": "...",
      "gap_analysis": "...",
      "answers_text": "Q1: Answer...",
      "target_score": 85,
      "max_iterations": 3,
      "provider": "Anthropic",
      "model_name": "claude-3-5-sonnet-20241022",
      "api_key": "sk-..."
    }
    ```
*   **Response** (`OptimizationSessionResult` schema):
    ```json
    {
      "success": true,
      "best_iteration": 2,
      "best_score": 88,
      "best_resume": "Optimized resume markdown text...",
      "best_evaluation": {
        "score": 88,
        "matched_keywords": ["K1", "K2"],
        "missing_gaps": ["G1"],
        "recommendations": ["R1", "R2"]
      },
      "termination_reason": "Target score exceeded in round 2.",
      "history": [
        {
          "iteration": 1,
          "score": 75,
          "resume_text": "Draft 1...",
          "matched_keywords": ["K1"],
          "missing_gaps": ["G1", "G2"],
          "recommendations": ["R1"]
        },
        {
          "iteration": 2,
          "score": 88,
          "resume_text": "Draft 2...",
          "matched_keywords": ["K1", "K2"],
          "missing_gaps": ["G1"],
          "recommendations": ["R1", "R2"]
        }
      ]
    }
    ```

---

## 3. CopilotKit Integration Points

Our frontend leverages **CopilotKit** hooks and UI modules to build a highly interactive, conversational SaaS environment.

### A. Context Sync (`useCopilotReadable`)
This hook exposes key client-side variables to the Copilot's active attention span. This gives the AI full real-time awareness of:
*   The original resume text.
*   The target Job Description.
*   The gap analysis plan.
*   The current answers in the questionnaire.

### B. AI-Triggered Events (`useCopilotAction`)
The UI registers custom frontend actions that the Copilot can programmatically invoke on behalf of the user:
*   `prefillCandidateAnswers`: Evaluates the original resume and suggests/injects ready-to-use answers for the Planner's custom questions into the HTML text fields.
*   `triggerOptimizationCycle`: Triggers the optimization loop and directs the user to Step 3.

### C. Sidebar Chat Canvas (`<CopilotSidebar>`)
Renders a polished, slide-out chat side-panel. Instead of a sterile form-only app, candidates can converse with the agents directly:
*   *"Can you review the gap analysis and explain why AWS CDK was flagged?"*
*   *"Add Go to my skills section and rewrite the summary to sound more senior."*

---

## 4. Programmable Loop Guard and Safeguards

The `loop_guard.py` module maintains state integrity over iterations. It intercepts agent actions to enforce three vital boundaries:

1.  **Success Threshold Guard**: Stops the cycle immediately if the Evaluator Agent awards an ATS score exceeding the user's `target_score` (e.g., 85%).
2.  **Plateau Cycle Guard**: Audits the scoring delta ($\Delta S = S_i - S_{i-1}$). If $\Delta S \le 0$ (meaning the score stagnates or drops), the guard triggers early termination. This prevents infinite loops and formatting quality decay.
3.  **Token Limit Guard**: Enforces a strict cap based on the `max_iterations` setting (ranging from 1 to 5 rounds) to prevent rate limits and token overheads.
4.  **Best Draft Recovery**: Tracks the peak score achieved in any round. If a later iteration degrades the score, it automatically recovers and returns the highest-scoring resume draft, ensuring optimal output quality.
