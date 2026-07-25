# Quick Start Guide: SaaS AI Resume Copilot Workspace

Welcome to the **SaaS AI Resume Copilot Workspace**! This guide is designed to get your Next.js React frontend and FastAPI backend running in under 5 minutes.

---

## 🛠️ Step 1: Initalize and Run the FastAPI Backend

The backend manages our CrewAI Agents, Pydantic schemas, and the multi-round Loop Guard cycle.

### 1. Change Directory to Backend
Open your terminal and navigate into the `backend/` folder:
```bash
cd Resume-for-JD-Evaluator-Optimizer/backend
```

### 2. Create and Activate a Python Virtual Environment
It is highly recommended to isolate your Python dependencies:
```bash
python3 -m venv .venv

# On macOS/Linux:
source .venv/bin/activate

# On Windows:
.venv\Scripts\activate
```

### 3. Install Python Dependencies
```bash
pip install --upgrade pip
pip install -r requirements.txt
```

### 4. Run the FastAPI Server
Start the Uvicorn web server on port `8000`:
```bash
python3 main.py
```
The backend API is now running and live at **`http://localhost:8000`**! You can open your browser to `http://localhost:8000/docs` to explore the interactive Swagger documentation.

---

## 🎨 Step 2: Initialize and Run the Next.js Frontend

The frontend hosts our polished, SaaS-grade React dashboard and the **CopilotKit** interactive sidebars.

### 1. Open a NEW Terminal and Change Directory to Frontend
```bash
cd Resume-for-JD-Evaluator-Optimizer/frontend
```

### 2. Install Node.js Dependencies
Ensure you have **Node.js (v18+)** installed. Run:
```bash
npm install
```

### 3. Start the Next.js Dev Server
```bash
npm run dev
```
The React frontend is now compiling and running at **`http://localhost:3000`**!

---

## ⚙️ Step 3: API Key Configuration

To power the Copilot chat sidebar and the backend CrewAI Crews, you can configure your secret keys in two convenient ways:

1.  **Directly in the UI (Recommended)**:
    *   Open `http://localhost:3000` in your browser.
    *   Enter your key in the **API Password Key** input box in the left-hand settings sidebar.
2.  **Using Environment Variables**:
    *   Create a file named `.env` in the `backend/` folder and paste your keys:
        ```env
        ANTHROPIC_API_KEY=your-anthropic-key-here
        OPENAI_API_KEY=your-openai-key-here
        ```
    *   Also, save them in the `frontend/` folder to authorize CopilotKit:
        ```env
        ANTHROPIC_API_KEY=your-anthropic-key-here
        OPENAI_API_KEY=your-openai-key-here
        ```

---

## 🚀 Step 4: Step-by-Step Optimization Session

Once both servers are running and you've opened **`http://localhost:3000`**:

1.  **Step 1: Input Materials**:
    *   Drag and drop your resume in **PDF** format into the uploader. The FastAPI backend will parse and prefill all text.
    *   Paste the target Job Description in the right text area.
    *   Click **🗺️ Audit Gaps & Build Plan**.
2.  **Step 2: Interactive Interview**:
    *   Review the **Gap Analysis** prepared by the Planner Agent.
    *   Fill out the answers to the 3-5 custom questions.
    *   *Tip*: You can ask the Copilot in the right-side chat sidebar: *"Can you suggest prefilled answers for the questions based on my resume?"* and it will automatically inject recommendations into the form using CopilotKit Actions!
3.  **Step 3: Run Optimization**:
    *   Click **🚀 Launch Optimization Loop**.
    *   Watch the real-time Multi-Agent Crew logs compile inside the console panel.
    *   Observe the final scores and termination logs.
4.  **Step 4: Audit & Export**:
    *   Review matched and unmatched keywords compiled by the ATS auditor.
    *   Inspect detailed feedback.
    *   Review side-by-side comparative boxes of the original resume and the customized resume.
    *   Click **Download Markdown (.md)** to download your finalized resume!
