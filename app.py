import streamlit as st
import os
import pypdf
import pandas as pd
import plotly.express as px
import io
import zipfile
from dotenv import load_dotenv

# Import our custom agent/loop components
from loop_guard import run_planning_phase, run_optimization_loop

# Load environment variables (as a fallback/local convenience)
load_dotenv()

# Helper to create a ZIP of the root-level project files for download
def create_project_zip():
    files_to_include = [
        "app.py",
        "loop_guard.py",
        "agents.py",
        "tasks.py",
        "requirements.txt",
        "skills.md",
        "README.md",
        "DESIGN_SPEC.md",
        "QUICK_START.md"
    ]
    zip_buffer = io.BytesIO()
    with zipfile.ZipFile(zip_buffer, "w", zipfile.ZIP_DEFLATED) as zip_file:
        for file_name in files_to_include:
            if os.path.exists(file_name):
                with open(file_name, "rb") as f:
                    zip_file.writestr(file_name, f.read())
    zip_buffer.seek(0)
    return zip_buffer.getvalue()

# Set up Streamlit page config
st.set_page_config(
    page_title="Resume Evaluator-Optimizer with Loop Guard",
    page_icon="💼",
    layout="wide",
    initial_sidebar_state="expanded"
)

# Helper function to extract text from PDF
def extract_text_from_pdf(file):
    try:
        reader = pypdf.PdfReader(file)
        text = ""
        for page in reader.pages:
            content = page.extract_text()
            if content:
                text += content + "\n"
        return text
    except Exception as e:
        st.error(f"Error reading PDF file: {e}")
        return ""

# Initialize session state variables if they don't exist
if "resume_text" not in st.session_state:
    st.session_state["resume_text"] = ""
if "jd_text" not in st.session_state:
    st.session_state["jd_text"] = ""
if "planning_result" not in st.session_state:
    st.session_state["planning_result"] = None
if "optimization_result" not in st.session_state:
    st.session_state["optimization_result"] = None
if "planner_answers" not in st.session_state:
    st.session_state["planner_answers"] = {}
if "loop_logs" not in st.session_state:
    st.session_state["loop_logs"] = []

# Title & Description
st.title("💼 Multi-Agent Resume Evaluator-Optimizer")
st.markdown(
    "Optimizes your resume for a specific Job Description (JD) using an iterative "
    "**Evaluator-Optimizer loop** backed by **CrewAI**. Features a **Planner Agent** to "
    "conduct a gap analysis and ask clarifying questions first, and a **Loop Guard** "
    "to ensure quality convergence and prevent infinite agent runs."
)

# --- SIDEBAR: API Configurations & Settings ---
st.sidebar.title("🎮 Navigation")
app_mode = st.sidebar.radio(
    "Choose Panel Screen:",
    ["💼 Resume Optimizer", "📊 System Multi-Agent Graph"]
)

st.sidebar.markdown("---")
st.sidebar.title("🛠️ Settings & API Configuration")

# Provider selection
provider = st.sidebar.selectbox(
    "Select LLM Provider",
    ["Anthropic", "OpenAI"],
    index=0
)

# Models dictionary
models_dict = {
    "Anthropic": ["claude-3-5-sonnet-20241022", "claude-3-opus-20240229", "claude-3-5-haiku-20241022"],
    "OpenAI": ["gpt-4o", "gpt-4-turbo", "o1-mini"]
}

model_name = st.sidebar.selectbox(
    "Select LLM Model",
    models_dict[provider]
)

# API Key handling
api_key_env_var = "ANTHROPIC_API_KEY" if provider == "Anthropic" else "OPENAI_API_KEY"
default_api_key = os.environ.get(api_key_env_var, "")

api_key = st.sidebar.text_input(
    f"Enter {provider} API Key",
    value=default_api_key,
    type="password",
    help=f"Required to run the agents. If left blank, we will attempt to load from environment variable `{api_key_env_var}`."
)

st.sidebar.markdown("---")
st.sidebar.subheader("🔄 Loop Guard Settings")

target_score = st.sidebar.slider(
    "Target ATS Match Score (%)",
    min_value=60,
    max_value=100,
    value=85,
    step=5,
    help="The loop will stop early if the Evaluator awards this score or higher."
)

max_iterations = st.sidebar.slider(
    "Max Loop Iterations",
    min_value=1,
    max_value=5,
    value=3,
    step=1,
    help="The absolute maximum number of optimization loops (prevents runaway runs and token waste)."
)

# Reset Button
if st.sidebar.button("🔄 Reset Entire App", use_container_width=True):
    st.session_state.clear()
    st.rerun()

st.sidebar.markdown("---")
st.sidebar.subheader("📦 Export Project Source")
st.sidebar.markdown("Download all root-level code and doc files of this Multi-Agent project as a single, ready-to-run ZIP archive.")

try:
    project_zip_bytes = create_project_zip()
    st.sidebar.download_button(
        label="📥 Download Project Source (.zip)",
        data=project_zip_bytes,
        file_name="Resume-for-JD-Evaluator-Optimizer.zip",
        mime="application/zip",
        use_container_width=True
    )
except Exception as e:
    st.sidebar.error(f"Error creating project zip: {e}")

# Use configured key or fallback to environment
resolved_api_key = api_key if api_key else os.environ.get(api_key_env_var, "")

# Function to render the multi-agent graph panel
def render_agent_graph_page():
    st.header("📊 Multi-Agent System Architecture Graph")
    st.markdown(
        "This interactive graph maps out the precise data flows, relationships, "
        "and iterative feedback cycle driving our **Resume Evaluator-Optimizer** system. "
        "Each agent runs on a dedicated **CrewAI** instance configured with specific roles, Pydantic schemas, and guardrails."
    )

    # Interactive Graphviz SVG Chart
    dot_graph = """
    digraph G {
        fontname="Helvetica,Arial,sans-serif"
        rankdir=TB;
        size="10,6"
        node [fontname="Helvetica,Arial,sans-serif", style=filled, shape=box, penwidth=2]
        edge [fontname="Helvetica,Arial,sans-serif", penwidth=1.5, fontsize=9]

        // Nodes definition
        resume [label="📄 Candidate Resume\\n(PDF / Text)", fillcolor="#e3f2fd", color="#2196f3"];
        jd [label="🎯 Job Description\\n(JD Details)", fillcolor="#e3f2fd", color="#2196f3"];

        planner [label="🧠 Planner Agent\\n(Strategic Inquisitor)", fillcolor="#fff8e1", color="#ffb300", shape=ellipse];
        gaps [label="📝 Pydantic PlanningResult\\n(Gap Analysis & 3-5 Questions)", fillcolor="#fffde7", color="#fbc02d"];

        user_inputs [label="✍️ Candidate Answers\\n(Interactive UI Form)", fillcolor="#fce4ec", color="#e91e63"];

        optimizer [label="⚙️ Optimizer Agent\\n(Content Generator)", fillcolor="#e8f5e9", color="#4caf50", shape=ellipse];
        optimized_draft [label="📜 Tailored Resume Draft\\n(Markdown Format)", fillcolor="#f1f8e9", color="#8bc34a"];

        evaluator [label="🔍 Evaluator Agent\\n(ATS Auditor)", fillcolor="#efe0ff", color="#7c4dff", shape=ellipse];
        evaluation [label="📊 Pydantic EvaluationResult\\n(Score & Recommendations)", fillcolor="#f3e5f5", color="#9c27b0"];

        loop_guard [label="🛡️ Loop Guard\\n(Cycle Controller)", fillcolor="#e0f2f1", color="#009688", shape=diamond];

        analytics [label="📈 Final Analytics\\n(Score Progression Chart)", fillcolor="#ede7f6", color="#673ab7"];
        downloads [label="📥 Export Optimized Files\\n(.md / .txt Downloads)", fillcolor="#ede7f6", color="#673ab7"];

        // Connections
        resume -> planner [color="#2196f3"];
        jd -> planner [color="#2196f3"];

        planner -> gaps [color="#ffb300"];
        gaps -> user_inputs [label=" Renders Form", style=dotted, color="#e91e63"];

        user_inputs -> optimizer [label=" Truthful details", color="#4caf50"];
        resume -> optimizer [color="#4caf50", style=dashed];
        jd -> optimizer [color="#4caf50", style=dashed];
        gaps -> optimizer [label=" Gaps to bridge", color="#4caf50", style=dashed];

        optimizer -> optimized_draft [color="#4caf50"];
        optimized_draft -> evaluator [color="#7c4dff"];
        jd -> evaluator [color="#7c4dff", style=dashed];

        evaluator -> evaluation [color="#9c27b0"];
        evaluation -> loop_guard [color="#009688"];

        // Loop Feedback
        loop_guard -> optimizer [label="  Feedback Loop\\n  (Score < Target & i < Max)", color="#d32f2f", style=dashed, constraint=false];

        // Exit Path
        loop_guard -> analytics [label="  Score >= Target OR\\n  Max loops hit", color="#009688", penwidth=3];
        analytics -> downloads [color="#673ab7"];
    }
    """
    st.graphviz_chart(dot_graph, use_container_width=True)

    # Detailed explanations in columns
    st.markdown("---")
    st.subheader("🧩 Agent Roles and Loop Architecture Decoded")

    col1, col2 = st.columns(2)
    with col1:
        with st.expander("🧠 Planner Agent (Phase 1)", expanded=True):
            st.markdown(
                "**Role**: Strategic Career Consultant & Auditor\\n\\n"
                "**Goal**: Comparative analysis of resume text vs. target JD to find missing components.\\n\\n"
                "**Behavior**: To eliminate artificial hallucinations, the Planner generates **3 to 5 targeted questions** "
                "about real-world experience (e.g., 'Have you worked with Kubernetes?'). "
                "These are dynamically rendered in the Streamlit UI for the candidate's responses."
            )
        with st.expander("⚙️ Optimizer Agent (Phase 3 - Generator)", expanded=True):
            st.markdown(
                "**Role**: Senior Professional Resume Copywriter\\n\\n"
                "**Goal**: Adapt summaries and experiences using strong active verbs and the STAR framework.\\n\\n"
                "**Behavior**: Integrates original resume contents, the gap analysis, and the user's questionnaire answers "
                "to tailor keywords naturally without inventing credentials. Implements feedback from preceding rounds "
                "when looping."
            )

    with col2:
        with st.expander("🔍 Evaluator Agent (Phase 3 - Auditor)", expanded=True):
            st.markdown(
                "**Role**: Simulated Applicant Tracking System (ATS) & Hiring Manager\\n\\n"
                "**Goal**: Objectively audit the customized resume on alignment, completeness, and formatting.\\n\\n"
                "**Behavior**: Awards an uninflated score (0 to 100), outputs successfully matched items, "
                "lists remaining gaps, and details precise structural advice to feed back into the loop."
            )
        with st.expander("🛡️ Loop Guard Cycle Controller", expanded=True):
            st.markdown(
                "**Role**: Programmatic State-Machine Controller\\n\\n"
                "**Goal**: Control iteration, optimize quality, and prevent runaway LLM costs.\\n\\n"
                "**Guards Executed**:\\n"
                "1. **Success Guard**: Exits the loop immediately if the ATS score meets your target (e.g., 85%).\\n"
                "2. **Plateau Guard**: Evaluates the delta (ΔS = S_i - S_i-1). If quality stagnates or drops, "
                "stops the cycle early to avoid cyclic rewrites.\\n"
                "3. **Token Limit Guard**: Hard-stops at the Max Loop Iterations setting (e.g., 3 rounds).\\n"
                "4. **Best Draft Recovery**: Automatically returns the highest-scoring candidate draft seen in *any* round, "
                "guaranteeing peak output."
            )

# Handle different application modes
if app_mode == "📊 System Multi-Agent Graph":
    render_agent_graph_page()
    st.stop()  # Halt execution so the rest of app.py isn't rendered

# --- MAIN CONTENT LAYOUT ---
if not resolved_api_key:
    st.warning(
        f"⚠️ **Please enter your {provider} API Key in the sidebar** to start utilizing the Planner and Optimizer crews. "
        f"Alternatively, set the `{api_key_env_var}` environment variable in your terminal."
    )

# Tab structure
input_tab, planning_tab, optimization_tab, compare_tab = st.tabs(
    ["📥 Step 1: Input Materials", "📝 Step 2: Planning & Interview", "🚀 Step 3: Optimization & Loop", "📊 Step 4: Compare & Audit"]
)

# --- TAB 1: INPUT MATERIALS ---
with input_tab:
    st.subheader("Provide Resume and Job Description")
    col1, col2 = st.columns(2)

    with col1:
        st.markdown("### 📄 Your Original Resume")
        uploaded_file = st.file_uploader("Upload Resume (PDF format)", type=["pdf"])

        # Text area fallback/direct input
        resume_raw_text = st.text_area(
            "Or Paste Resume Text here:",
            height=350,
            value=st.session_state["resume_text"],
            placeholder="[Paste your resume details here...]"
        )

        if uploaded_file is not None:
            pdf_text = extract_text_from_pdf(uploaded_file)
            if pdf_text:
                resume_raw_text = pdf_text
                st.success("Successfully extracted text from uploaded PDF!")

        # Update session state
        st.session_state["resume_text"] = resume_raw_text

    with col2:
        st.markdown("### 🎯 Target Job Description (JD)")
        jd_raw_text = st.text_area(
            "Paste Job Description here:",
            height=435,
            value=st.session_state["jd_text"],
            placeholder="[Paste the full job description details, required skills, and duties here...]"
        )
        st.session_state["jd_text"] = jd_raw_text

    st.markdown("---")

    # Validation before proceeding
    can_proceed_to_plan = len(st.session_state["resume_text"].strip()) > 50 and len(st.session_state["jd_text"].strip()) > 50

    if st.button("🗺️ Generate Optimization Plan & Questions", disabled=not (can_proceed_to_plan and bool(resolved_api_key))):
        with st.spinner("🧠 Planner Agent is auditing materials and preparing interview questions..."):
            try:
                plan_res = run_planning_phase(
                    provider=provider,
                    model_name=model_name,
                    api_key=resolved_api_key,
                    resume_text=st.session_state["resume_text"],
                    jd_text=st.session_state["jd_text"]
                )
                st.session_state["planning_result"] = plan_res
                # Initialize input answers dictionary
                st.session_state["planner_answers"] = {q: "" for q in plan_res.questions}
                st.success("Plan and targeted questions generated successfully! Go to **Step 2** to review.")
            except Exception as e:
                st.error(f"Error during planning phase: {e}")


# --- TAB 2: PLANNING & INTERVIEW ---
with planning_tab:
    st.subheader("Strategic Gap Audit & Candidate Interview")

    if st.session_state["planning_result"] is None:
        st.info("💡 Please complete **Step 1** to generate the gap analysis and questions.")
    else:
        plan = st.session_state["planning_result"]

        st.markdown("### 🔍 Planner's Gap Analysis")
        st.info(plan.gap_analysis)

        st.markdown("### 📝 Clarifying Interview Questions")
        st.markdown(
            "The Planner Agent identified several critical gaps and needs your input. "
            "Your answers will be integrated into the resume to optimize it **without any hallucinations or lies**."
        )

        # Render questions dynamically as Streamlit inputs
        updated_answers = {}
        for idx, q in enumerate(plan.questions):
            saved_val = st.session_state["planner_answers"].get(q, "")
            updated_answers[q] = st.text_area(
                f"**Question {idx + 1}**: {q}",
                value=saved_val,
                key=f"q_input_{idx}",
                placeholder="Type your truthful experience or details here (leave blank if not applicable)...",
                height=100
            )

        # Save answers to state
        st.session_state["planner_answers"] = updated_answers

        st.markdown("---")

        if st.button("🚀 Proceed to Optimization Loop"):
            st.success("Answers captured! Please switch to **Step 3** to launch the Evaluator-Optimizer Loop.")


# --- TAB 3: OPTIMIZATION & LOOP ---
with optimization_tab:
    st.subheader("Evaluator-Optimizer Loop Execution")

    if st.session_state["planning_result"] is None:
        st.info("💡 Complete the planning phase in **Step 2** first.")
    else:
        # Formulate answers text
        answers_list = []
        for q, a in st.session_state["planner_answers"].items():
            ans_str = a.strip() if a else "No additional information provided."
            answers_list.append(f"Q: {q}\nA: {ans_str}")
        answers_text = "\n\n".join(answers_list)

        col_opt1, col_opt2 = st.columns([1, 2])

        with col_opt1:
            st.markdown("### 🎛️ Optimization Control")
            st.write("Click below to run the multi-agent loop with the current configuration.")

            run_btn = st.button(
                "⚡ Start Loop Guard Optimization",
                type="primary",
                disabled=not bool(resolved_api_key)
            )

            # Settings recap
            st.write(f"**Provider**: {provider}")
            st.write(f"**Model**: `{model_name}`")
            st.write(f"**Target Score**: {target_score}%")
            st.write(f"**Max Loops**: {max_iterations}")

            # Logs container
            st.markdown("### 📋 Live Progress Logs")
            log_container = st.container(height=350)

        with col_opt2:
            st.markdown("### 📈 Live Execution Analytics")

            # Progress bar & Score indicators
            progress_bar = st.progress(0.0)
            score_metric_col1, score_metric_col2 = st.columns(2)

            with score_metric_col1:
                start_score_placeholder = st.empty()
            with score_metric_col2:
                final_score_placeholder = st.empty()

            chart_placeholder = st.empty()

        # Execute Loop
        if run_btn:
            st.session_state["loop_logs"] = []
            st.session_state["optimization_result"] = None

            # Reset visual placeholders
            progress_bar.progress(0.0)
            start_score_placeholder.metric("Initial Score", "N/A")
            final_score_placeholder.metric("Current Best Score", "N/A")

            # Logging callback to push status updates from loop_guard to streamlit
            def status_callback(msg, msg_type, data=None):
                if msg_type == "status":
                    st.session_state["loop_logs"].append(msg)
                    # Update progress bar based on iteration index
                    progress_pct = min(1.0, (data / max_iterations))
                    progress_bar.progress(progress_pct)
                elif msg_type == "result":
                    # data is LoopIterationData
                    st.session_state["loop_logs"].append(msg)

                    # Live chart plotting
                    iter_history = [log for log in history_temp] + [data]
                    scores = [h.score for log in iter_history] # just tracking live

                    # Update metric card
                    if len(iter_history) == 1:
                        start_score_placeholder.metric("Initial Score", f"{data.score}/100")
                    final_score_placeholder.metric("Current Best Score", f"{max([h.score for h in iter_history])}/100")

                # Re-render logs
                with log_container:
                    st.markdown("\n\n".join(st.session_state["loop_logs"]))

            history_temp = []

            # Custom callback wrapper to feed history_temp
            def status_callback_wrapper(msg, msg_type, data=None):
                if msg_type == "result":
                    history_temp.append(data)
                status_callback(msg, msg_type, data)

            try:
                with st.spinner("⚙️ Executing Multi-Agent Loop..."):
                    opt_session_res = run_optimization_loop(
                        provider=provider,
                        model_name=model_name,
                        api_key=resolved_api_key,
                        resume_text=st.session_state["resume_text"],
                        jd_text=st.session_state["jd_text"],
                        gap_analysis=st.session_state["planning_result"].gap_analysis,
                        answers_text=answers_text,
                        target_score=target_score,
                        max_iterations=max_iterations,
                        status_callback=status_callback_wrapper
                    )

                st.session_state["optimization_result"] = opt_session_res
                st.success("🎉 Evaluator-Optimizer run completed!")
                st.info(f"**Termination Reason**: {opt_session_res.termination_reason}")

            except Exception as e:
                st.error(f"An error occurred during loop execution: {e}")

        # Render static/historical data if results exist
        if st.session_state["optimization_result"] is not None:
            res = st.session_state["optimization_result"]

            # Render analytics chart
            scores_data = []
            for item in res.history:
                scores_data.append({"Round": f"Round {item.iteration}", "Score": item.score})
            df = pd.DataFrame(scores_data)

            fig = px.line(
                df, x="Round", y="Score", text="Score", markers=True,
                title="ATS Alignment Score Trend across Rounds",
                labels={"Score": "ATS Match Score (%)"}
            )
            fig.update_traces(textposition="top center", line=dict(color="#1f77b4", width=3))
            fig.update_layout(yaxis_range=[0, 105])
            chart_placeholder.plotly_chart(fig, use_container_width=True)

            start_score_placeholder.metric("Initial Score", f"{res.history[0].score}/100")
            final_score_placeholder.metric(
                "Best Score Achieved",
                f"{res.best_score}/100",
                delta=f"+{res.best_score - res.history[0].score}" if res.best_score > res.history[0].score else "0"
            )

            st.markdown("---")
            st.markdown("### Next Steps:")
            st.markdown("Head over to **Step 4: Compare & Audit** to review the resulting optimized resume and export it!")


# --- TAB 4: COMPARE & AUDIT ---
with compare_tab:
    st.subheader("Resume Comparison & ATS Audit Report")

    if st.session_state["optimization_result"] is None:
        st.info("💡 Run the optimization loop in **Step 3** to produce the audit materials.")
    else:
        res = st.session_state["optimization_result"]

        audit_col, download_col = st.columns([3, 1])

        with audit_col:
            st.markdown(f"### 🛡️ Final Recruiter & ATS Audit (Round {res.best_iteration})")
            st.write(f"**Highest ATS Match Score achieved**: **{res.best_score}/100**")

            col_audit_list1, col_audit_col2 = st.columns(2)
            with col_audit_list1:
                st.markdown("🟢 **Matched Keywords & Strengths**")
                for key in res.best_evaluation["matched_keywords"]:
                    st.markdown(f"- {key}")
            with col_audit_col2:
                st.markdown("🔴 **Remaining Gaps or Soft Spots**")
                if res.best_evaluation["missing_gaps"]:
                    for gap in res.best_evaluation["missing_gaps"]:
                        st.markdown(f"- {gap}")
                else:
                    st.write("*No critical gaps remaining!*")

            st.markdown("📋 **Actionable Suggestions for Manual Fine-Tuning**")
            for rec in res.best_evaluation["recommendations"]:
                st.markdown(f"- {rec}")

        with download_col:
            st.markdown("### 📥 Export Optimized Resume")
            st.write("Download the resulting optimized resume as a professional Markdown file.")

            st.download_button(
                label="📥 Download Resume (.md)",
                data=res.best_resume,
                file_name="optimized_resume.md",
                mime="text/markdown"
            )

            st.download_button(
                label="📄 Download Resume (.txt)",
                data=res.best_resume,
                file_name="optimized_resume.txt",
                mime="text/plain"
            )

        st.markdown("---")
        st.markdown("### 👁️ Side-by-Side Comparison")

        diff_col1, diff_col2 = st.columns(2)
        with diff_col1:
            st.markdown("#### 📜 Original Resume")
            st.text_area("Original Content:", value=st.session_state["resume_text"], height=600, disabled=True)

        with diff_col2:
            st.markdown("#### ✨ Optimized Resume (Markdown Preview)")
            # Render markdown dynamically
            st.markdown(
                f"<div style='border: 1px solid #ccc; padding: 15px; border-radius: 5px; height: 600px; overflow-y: scroll;'>\n"
                f"{res.best_resume}\n"
                f"</div>",
                unsafe_allowed_html=True
            )
