import os
import sys

# Force mock keys on startup before any package imports
os.environ["OPENAI_API_KEY"] = "mock-openai-key-to-bypass-sdk-checks"

# Add current path to import agents, tasks, loop_guard correctly
sys.path.append(os.path.dirname(os.path.abspath(__file__)))
sys.path.append(os.path.join(os.path.dirname(os.path.abspath(__file__)), "backend"))

from backend.loop_guard import run_planning_phase

def run_test():
    print("🧪 Commencing test audit for Planner Agent using Google Gemini...")

    # Mock resume and Job Description
    mock_resume = """
    John Doe
    Senior Software Engineer with 5 years of experience.
    Skills: Python, Docker, PostgreSQL, AWS.
    Experience: Developed web APIs at TechCorp.
    """

    mock_jd = """
    Target Job: Senior backend developer.
    Requirements:
    - 5+ years Python development.
    - Deep experience with AWS CDK and serverless pipelines.
    - Experience with Go and Kubernetes is a big plus.
    """

    # We will test Google Gemini (gemini-1.5-flash) using a placeholder API key.
    # To bypass mock connection errors on network, we check if the credentials compile and start cleanly.
    provider = "Google"
    model_name = "gemini-1.5-flash"
    api_key = os.environ.get("GEMINI_API_KEY") or os.environ.get("GOOGLE_API_KEY") or "AIzaSy_mock_gemini_key_for_test"

    print(f"  -> Model: {model_name}")
    print(f"  -> Provider: {provider}")
    print(f"  -> Key loaded: {api_key[:10]}...")

    try:
        # Trigger planning phase
        result = run_planning_phase(
            provider=provider,
            model_name=model_name,
            api_key=api_key,
            resume_text=mock_resume,
            jd_text=mock_jd
        )

        print("\n✅ TEST PLANNER COMPILED AND EXECUTED SUCCESSFUL!")
        print(f"📊 Identified Gap Analysis:\n{result.gap_analysis}\n")
        print("📝 Prepared Questions:")
        for idx, q in enumerate(result.questions):
            print(f"  Q{idx+1}: {q}")

    except Exception as e:
        print(f"\n❌ Test failed with exception:\n{str(e)}")
        print("\nDetail traceback lookup:")
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    run_test()
