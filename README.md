# SaaS AI Resume Copilot Workspace (Next.js + CopilotKit + FastAPI)

A state-of-the-art, SaaS-grade web application that leverages a **Multi-Agent Evaluator-Optimizer loop** (backed by **CrewAI**) and a highly responsive React frontend (backed by **CopilotKit**) to optimize resumes against target Job Descriptions (JD).

Featuring an interactive **Planner Agent** to conduct comparative gap audits, custom **Pydantic** structured validations, a robust programmatic **Loop Guard** with plateau cycling protection, and an integrated **Copilot Chat Sidebar** to collaborate with agents in real-time, this application is a ready-to-run template for high-fidelity AI products.

---

## 🎨 Polished SaaS Interface

```
┌──────────────────────────────────────────────────────────┐
│  💼 AI Resume Copilot Workspace (Next.js + CopilotKit)   │
├───────────────────────────────────────┬──────────────────┤
│ 📄 RESUME WORKSPACE [CANVAS]          │ 💬 COPILOT CHAT  │
├───────────────────────────────────────┤                  │
│ SUMMARY                               │ Planner Agent:   │
│ Senior full-stack engineer with 6+   │ I found 3 gaps   │
│ years of experience.                  │ in your resume:  │
│                                       │ 1. AWS CDK       │
│ EXPERIENCE                            │ 2. Kubernetes    │
│ Acme Corp | 2024 - Present            │ 3. Go            │
│ ░ Led the migration to Kubernetes.    │                  │
│   (Scaled to 50 microservices)        │ [Answer Qs]      │
│                                       │                  │
│ SKILLS                                │ 🚀 OPTIMIZE      │
│ - Python, Go (Added)                  │ Current Score:   │
│ - Kubernetes (Added), Docker          │ 🟢 88% / 100%    │
│ - AWS, AWS CDK (Added)                │                  │
│                                       │ [Type message...]│
└───────────────────────────────────────┴──────────────────┘
```

---

## 🚀 Key Features

*   **SaaS-Grade Next.js Frontend**: Clean, responsive dashboard styled with Tailwind CSS, Lucide icons, and modern, tabbed workflows.
*   **CopilotKit Ingestions & sidebars**:
    *   `<CopilotSidebar>`: Offers a polished, slide-out chat canvas to speak directly to the underlying agents.
    *   `useCopilotReadable`: Syncs Job Descriptions, original resumes, and custom questionnaires to the active AI context.
    *   `useCopilotAction`: Authorizes the AI to programmatically trigger client-side page updates, prefill forms, or start runs.
*   **FastAPI REST Python Backend**: Standardized endpoints for parsing PDF resumes, initiating the Planner agent, and driving the multi-round loop.
*   **Double-Engine Loop Guard**: Programmatically prevents infinite cycling, rate limits, and token waste by checking targets, tracking loop score history, and detecting plateaus.
*   **Anti-Hallucination Guardrails**: The Optimizer is strictly forbidden from inventing details, relying on candidate-supplied answers to bridge gaps honestly.

---

## 📂 Project Directory Structure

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
└── README.md                 # This guide
```

---

## 📦 Installation & Setup

Ensure you have **Python 3.10+** and **Node.js (v18+)** installed.

### 1. Launch the Backend API
Navigate into the `backend/` directory, create a virtual environment, install packages, and start the server:
```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate  # Windows: .venv\Scripts\activate
pip install -r requirements.txt
python3 main.py
```
*The API is now running and live at **`http://localhost:8000`**!*

### 2. Launch the Frontend UI
In a new terminal window, navigate into the `frontend/` directory, install Node modules, and start the Next.js development server:
```bash
cd frontend
npm install
npm run dev
```
*The web interface is now running and live at **`http://localhost:3000`**!*

For detailed instructions, step-by-step walk-throughs, and screenshot guides, please refer to [QUICK_START.md](QUICK_START.md).
