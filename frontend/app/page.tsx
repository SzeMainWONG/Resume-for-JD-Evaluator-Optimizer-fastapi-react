"use client";

import { useState } from "react";
import {
  Briefcase, FileText, CheckCircle2, AlertCircle, RefreshCw,
  Download, ArrowRight, Settings, Play, Check, ChevronRight, HelpCircle
} from "lucide-react";
import { CopilotSidebar } from "@copilotkit/react-ui";
import { useCopilotReadable, useCopilotAction } from "@copilotkit/react-core";

interface LoopIteration {
  iteration: number;
  score: number;
  resume_text: string;
  matched_keywords: string[];
  missing_gaps: string[];
  recommendations: string[];
}

interface OptimizationResult {
  success: boolean;
  best_iteration: number;
  best_score: number;
  best_resume: string;
  best_evaluation: {
    score: number;
    matched_keywords: string[];
    missing_gaps: string[];
    recommendations: string[];
  };
  termination_reason: string;
  history: LoopIteration[];
}

// Helper to dynamically resolve local/container-proxy URLs based on browser origin
const getApiUrl = (path: string): string => {
  // Use Next.js server-side reverse rewrites proxy to completely bypass browser CORS and preflight OPTIONS blocks
  return `/_api${path.replace("/api", "")}`;
};

export default function Home() {
  // --- STATE VARIABLES ---
  const [provider, setProvider] = useState<string>("Anthropic");
  const [modelName, setModelName] = useState<string>("claude-3-5-sonnet-20241022");
  const [apiKey, setApiKey] = useState<string>("");
  const [targetScore, setTargetScore] = useState<number>(85);
  const [maxIterations, setMaxIterations] = useState<number>(3);

  const [resumeText, setResumeText] = useState<string>("");
  const [jdText, setJdText] = useState<string>("");

  // PDF upload status
  const [isParsingPdf, setIsParsingPdf] = useState<boolean>(false);

  // Planning phase results
  const [isPlanning, setIsPlanning] = useState<boolean>(false);
  const [gapAnalysis, setGapAnalysis] = useState<string>("");
  const [questions, setQuestions] = useState<string[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  // Optimization phase results
  const [isOptimizing, setIsOptimizing] = useState<boolean>(false);
  const [optimizationResult, setOptimizationResult] = useState<OptimizationResult | null>(null);
  const [loopLogs, setLoopLogs] = useState<string[]>([]);
  const [currentProgressRound, setCurrentProgressRound] = useState<number>(0);

  // Navigation tab
  const [activeTab, setActiveTab] = useState<string>("input");

  // --- COPILOTKIT: INTEGRATE READABLE STATE ---
  // Registers active UI state into Copilot context so the sidebar agent knows what's going on!
  useCopilotReadable({
    description: "The original resume pasted or uploaded by the candidate",
    value: resumeText,
  });

  useCopilotReadable({
    description: "The target job description (JD) requirements and qualifications",
    value: jdText,
  });

  useCopilotReadable({
    description: "The gap analysis compiled by the Planner agent",
    value: gapAnalysis,
  });

  useCopilotReadable({
    description: "The candidate's answers to the planner's clarifying questions",
    value: JSON.stringify(answers),
  });

  // --- COPILOTKIT: REGISTER ACTIONS ---
  // Lets the AI Planner or Optimizer trigger actions directly in Next.js state!
  useCopilotAction({
    name: "prefillCandidateAnswers",
    description: "Injects answers for the planning questions automatically if the user requests suggestions.",
    parameters: [
      {
        name: "prefilled_answers",
        type: "object",
        description: "A dictionary mapping the question to a recommended answer based on original resume context.",
        required: true,
      },
    ],
    handler: async ({ prefilled_answers }) => {
      setAnswers((prev) => ({ ...prev, ...(prefilled_answers as Record<string, string>) }));
      return "Answers successfully pre-filled in the UI canvas.";
    },
  });

  useCopilotAction({
    name: "triggerOptimizationCycle",
    description: "Allows the copilot sidebar agent to programmatically start the multi-round optimizer loop.",
    parameters: [],
    handler: async () => {
      handleRunOptimization();
      return "Optimization cycle started successfully.";
    },
  });


  // --- API HANDLERS ---
  const handlePdfUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];

    setIsParsingPdf(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch(getApiUrl("/api/parse-pdf"), {
        method: "POST",
        body: formData,
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to parse PDF");
      const data = await res.json();
      setResumeText(data.text);
    } catch (err: any) {
      alert(`Error reading PDF file: ${err.message}`);
    } finally {
      setIsParsingPdf(false);
    }
  };

  const handleGeneratePlan = async () => {
    if (!resumeText.trim() || !jdText.trim()) return;

    setIsPlanning(true);
    setGapAnalysis("");
    setQuestions([]);

    try {
      const res = await fetch(getApiUrl("/api/plan"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resume_text: resumeText,
          jd_text: jdText,
          provider,
          model_name: modelName,
          api_key: apiKey || "placeholder-env", // Fallback to server env keys
        }),
        credentials: "include",
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.detail || "Failed to generate plan");
      }

      const data = await res.json();
      setGapAnalysis(data.gap_analysis);
      setQuestions(data.questions);

      // Initialize empty answers dictionary
      const initialAnswers: Record<string, string> = {};
      data.questions.forEach((q: string) => {
        initialAnswers[q] = "";
      });
      setAnswers(initialAnswers);

      setActiveTab("planning");
    } catch (err: any) {
      alert(`Error in Planner phase: ${err.message}`);
    } finally {
      setIsPlanning(false);
    }
  };

  const handleRunOptimization = async () => {
    setIsOptimizing(true);
    setLoopLogs([]);
    setOptimizationResult(null);
    setCurrentProgressRound(0);
    setActiveTab("optimization");

    // Formulate candidate answers block
    const answersList = Object.entries(answers).map(([q, a]) => {
      const trimmedAns = a.trim() || "No experience or details provided.";
      return `Q: ${q}\nA: ${trimmedAns}`;
    });
    const answersText = answersList.join("\n\n");

    // Programmatically simulate logs to the canvas
    const logInterval = setInterval(() => {
      setLoopLogs((prev) => {
        if (prev.length === 0) return ["🔄 Starting Multi-Agent Session..."];
        if (prev.length === 1) return [...prev, "🧠 Initializing Optimizer & Evaluator Crews..."];
        if (prev.length === 2) return [...prev, "✍️ Optimizer is processing STAR structures..."];
        return prev;
      });
    }, 3000);

    try {
      const res = await fetch(getApiUrl("/api/optimize"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resume_text: resumeText,
          jd_text: jdText,
          gap_analysis: gapAnalysis,
          answers_text: answersText,
          target_score: targetScore,
          max_iterations: maxIterations,
          provider,
          model_name: modelName,
          api_key: apiKey || "placeholder-env",
        }),
        credentials: "include",
      });

      clearInterval(logInterval);

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.detail || "Optimization loop failed");
      }

      const data: OptimizationResult = await res.json();
      setOptimizationResult(data);

      // Feed historical scores to loop logs
      const finalLogs = data.history.map(
        (h) => `✅ Round ${h.iteration} Complete: Evaluator awarded score **${h.score}/100**`
      );
      setLoopLogs([
        "🔄 Session Started Successfully",
        "🧠 Initialized Optimizer & Evaluator Crews",
        ...finalLogs,
        `🏁 Loop Finished: ${data.termination_reason}`
      ]);
    } catch (err: any) {
      clearInterval(logInterval);
      setLoopLogs((prev) => [...prev, `❌ Error during loop execution: ${err.message}`]);
    } finally {
      setIsOptimizing(false);
    }
  };

  const downloadFile = (text: string, ext: "md" | "txt") => {
    const element = document.createElement("a");
    const file = new Blob([text], {type: "text/plain"});
    element.href = URL.createObjectURL(file);
    element.download = `optimized_resume.${ext}`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleReset = () => {
    setResumeText("");
    setJdText("");
    setGapAnalysis("");
    setQuestions([]);
    setAnswers({});
    setOptimizationResult(null);
    setLoopLogs([]);
    setActiveTab("input");
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* --- LEFT PANEL: SETTINGS & INPUT SIDEBAR --- */}
      <aside className="w-80 bg-white border-r border-slate-200 flex flex-col h-full flex-shrink-0">
        <div className="p-5 border-b border-slate-200 flex items-center gap-3">
          <div className="bg-sky-500 text-white p-2 rounded-lg">
            <Briefcase className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-bold text-slate-800 text-sm">Resume Copilot</h1>
            <p className="text-xs text-slate-400">SaaS Evaluator-Optimizer</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {/* Navigation Control */}
          <div className="space-y-2">
            <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Step Navigation</h2>
            <div className="space-y-1">
              {[
                { id: "input", label: "1. Input Materials", icon: FileText },
                { id: "planning", label: "2. Gap Interview", icon: HelpCircle, disabled: !gapAnalysis },
                { id: "optimization", label: "3. Run Loop", icon: RefreshCw, disabled: !gapAnalysis },
                { id: "compare", label: "4. Compare & Audit", icon: CheckCircle2, disabled: !optimizationResult },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    disabled={tab.disabled}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all ${
                      active
                        ? "bg-slate-900 text-white font-medium"
                        : tab.disabled
                          ? "text-slate-300 cursor-not-allowed"
                          : "text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                    {active && <ChevronRight className="w-4 h-4 ml-auto" />}
                  </button>
                );
              })}
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* API Configuration */}
          <div className="space-y-4">
            <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <Settings className="w-3.5 h-3.5" />
              <span>API Configuration</span>
            </h2>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">LLM Provider</label>
                <select
                  value={provider}
                  onChange={(e) => {
                    setProvider(e.target.value);
                    if (e.target.value === "Anthropic") {
                      setModelName("claude-3-5-sonnet-20241022");
                    } else if (e.target.value === "OpenAI") {
                      setModelName("gpt-4o");
                    } else if (e.target.value === "Google") {
                      setModelName("gemini-3.5-flash");
                    }
                  }}
                  className="w-full border border-slate-200 rounded-lg p-2 text-sm bg-slate-50 text-slate-700 outline-none focus:border-sky-500"
                >
                  <option value="Anthropic">Anthropic</option>
                  <option value="OpenAI">OpenAI</option>
                  <option value="Google">Google (Gemini Free)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Select Model</label>
                <select
                  value={modelName}
                  onChange={(e) => setModelName(e.target.value)}
                  className="w-full border border-slate-200 rounded-lg p-2 text-sm bg-slate-50 text-slate-700 outline-none"
                >
                  {provider === "Anthropic" ? (
                    <>
                      <option value="claude-3-5-sonnet-20241022">Claude 3.5 Sonnet</option>
                      <option value="claude-3-5-haiku-20241022">Claude 3.5 Haiku</option>
                    </>
                  ) : provider === "OpenAI" ? (
                    <>
                      <option value="gpt-4o">GPT-4o</option>
                      <option value="gpt-4-turbo">GPT-4 Turbo</option>
                    </>
                  ) : (
                    <>
                      <option value="gemini-3.5-flash">Gemini 3.5 Flash (Flagship Free)</option>
                      <option value="gemini-3.5-flash-lite">Gemini 3.5 Flash Lite (Low Latency)</option>
                      <option value="gemini-3.5-pro">Gemini 3.5 Pro (Deep Reasoning)</option>
                    </>
                  )}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">
                  {provider === "Anthropic" ? "Anthropic API Key" : provider === "OpenAI" ? "OpenAI API Key" : "Google GenAI API Key"}
                </label>
                <input
                  type="password"
                  placeholder="Enter secret key..."
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  className="w-full border border-slate-200 rounded-lg p-2 text-sm bg-slate-50 text-slate-700 outline-none"
                />
                <p className="text-[10px] text-slate-400 mt-1">
                  If empty, we attempt loading from server env {provider === "Anthropic" ? "ANTHROPIC_API_KEY" : provider === "OpenAI" ? "OPENAI_API_KEY" : "GEMINI_API_KEY"}.
                </p>
              </div>
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* Loop Guard Thresholds */}
          <div className="space-y-4">
            <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Loop Guard Bounds</h2>

            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-500 mb-1">
                  <span>Target Match Score</span>
                  <span className="text-sky-600 font-bold">{targetScore}%</span>
                </div>
                <input
                  type="range" min="60" max="100" step="5"
                  value={targetScore} onChange={(e) => setTargetScore(parseInt(e.target.value))}
                  className="w-full h-1 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-sky-500"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-500 mb-1">
                  <span>Max Cycle Iterations</span>
                  <span className="text-sky-600 font-bold">{maxIterations} loops</span>
                </div>
                <input
                  type="range" min="1" max="5" step="1"
                  value={maxIterations} onChange={(e) => setMaxIterations(parseInt(e.target.value))}
                  className="w-full h-1 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-sky-500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Reset Utility */}
        <div className="p-5 border-t border-slate-200">
          <button
            onClick={handleReset}
            className="w-full border border-slate-200 hover:bg-slate-50 text-slate-500 font-medium py-2 rounded-lg text-sm transition-all"
          >
            Clear All Fields
          </button>
        </div>
      </aside>

      {/* --- CENTER PANEL: INTERACTIVE WORKSPACE CANVAS --- */}
      <main className="flex-1 flex flex-col h-full bg-slate-50 overflow-hidden">
        {/* Workspace Canvas Header */}
        <header className="bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-between flex-shrink-0">
          <div>
            <h2 className="font-semibold text-slate-800 text-lg">Central Optimization Canvas</h2>
            <p className="text-xs text-slate-400">Step-by-step interactive workflow canvas</p>
          </div>
        </header>

        {/* Dynamic Inner Tab Canvas Content */}
        <div className="flex-1 overflow-y-auto p-8 max-w-5xl w-full mx-auto space-y-6">

          {/* TAB 1: INPUT MATERIALS */}
          {activeTab === "input" && (
            <div className="space-y-6">
              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                <h3 className="font-semibold text-slate-800 text-base mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-sky-500" />
                  <span>Upload Original Resume</span>
                </h3>
                <div className="border-2 border-dashed border-slate-200 rounded-xl p-8 text-center bg-slate-50 hover:bg-slate-100/50 transition-all relative">
                  <input
                    type="file" accept=".pdf"
                    onChange={handlePdfUpload}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-slate-600">Drag & Drop Resume PDF here or click to browse</p>
                    <p className="text-xs text-slate-400">PDF text is parsed and prefilled automatically</p>
                  </div>
                </div>
                {isParsingPdf && (
                  <p className="text-xs text-sky-500 mt-2 flex items-center gap-1.5 font-medium">
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Ingesting PDF file content...
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col h-[480px]">
                  <h3 className="font-semibold text-slate-800 text-sm mb-3">📄 Your Resume Raw Text</h3>
                  <textarea
                    placeholder="Paste resume markdown/text details here if PDF is not uploaded..."
                    value={resumeText}
                    onChange={(e) => setResumeText(e.target.value)}
                    className="w-full flex-1 border border-slate-200 rounded-xl p-3 text-sm text-slate-600 outline-none focus:border-sky-500 resize-none font-mono"
                  />
                </div>

                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col h-[480px]">
                  <h3 className="font-semibold text-slate-800 text-sm mb-3">🎯 Job Description Requirements</h3>
                  <textarea
                    placeholder="Paste target job responsibilities, technologies, and certifications here..."
                    value={jdText}
                    onChange={(e) => setJdText(e.target.value)}
                    className="w-full flex-1 border border-slate-200 rounded-xl p-3 text-sm text-slate-600 outline-none focus:border-sky-500 resize-none font-mono"
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  disabled={resumeText.length < 50 || jdText.length < 50 || isPlanning}
                  onClick={handleGeneratePlan}
                  className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-6 py-3 rounded-xl font-medium text-sm disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-md shadow-slate-900/10"
                >
                  {isPlanning ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Planner Auditing...</span>
                    </>
                  ) : (
                    <>
                      <span>🗺️ Audit Gaps & Build Plan</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: INTERACTIVE PLANNING INTERVIEW */}
          {activeTab === "planning" && (
            <div className="space-y-6">
              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                <h3 className="font-semibold text-slate-800 text-base mb-2">🔍 Planner's Gap Analysis</h3>
                <div className="bg-sky-50 border border-sky-100 text-sky-800 text-sm p-4 rounded-xl leading-relaxed">
                  {gapAnalysis}
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
                <div>
                  <h3 className="font-semibold text-slate-800 text-base mb-1">📝 Clarifying Interview Questions</h3>
                  <p className="text-xs text-slate-400">
                    Your answers will be integrated into the resume to optimize it **without any hallucinations or lies**.
                  </p>
                </div>

                <div className="space-y-4">
                  {questions.map((q, idx) => (
                    <div key={idx} className="space-y-2">
                      <label className="block text-sm font-semibold text-slate-700">Q{idx + 1}: {q}</label>
                      <textarea
                        value={answers[q] || ""}
                        placeholder="Type your truthful professional accomplishments or details (leave empty if none)..."
                        onChange={(e) => setAnswers((prev) => ({ ...prev, [q]: e.target.value }))}
                        className="w-full border border-slate-200 rounded-xl p-3 text-sm text-slate-600 outline-none focus:border-sky-500 h-24 resize-none"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={handleRunOptimization}
                  className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-6 py-3 rounded-xl font-medium text-sm transition-all"
                >
                  <span>🚀 Launch Optimization Loop</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: LOOP OPTIMIZATION PROGRESS */}
          {activeTab === "optimization" && (
            <div className="grid grid-cols-3 gap-6">
              <div className="col-span-1 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm h-[480px] flex flex-col">
                <h3 className="font-semibold text-slate-800 text-sm mb-3">🔄 Optimization Loop Logs</h3>
                <div className="flex-1 bg-slate-950 text-emerald-400 font-mono text-xs rounded-xl p-4 overflow-y-auto space-y-3 shadow-inner">
                  {loopLogs.map((log, idx) => (
                    <div key={idx} className="leading-relaxed border-b border-slate-900 pb-1.5 last:border-0">
                      {log}
                    </div>
                  ))}
                  {isOptimizing && (
                    <div className="flex items-center gap-1.5 text-slate-400 text-[10px] animate-pulse">
                      <RefreshCw className="w-3 h-3 animate-spin" /> Executing Multi-Agent validation cycle...
                    </div>
                  )}
                </div>
              </div>

              <div className="col-span-2 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm h-[480px] flex flex-col justify-between">
                <div>
                  <h3 className="font-semibold text-slate-800 text-base mb-1">📈 Real-time Loop Guard Progress</h3>
                  <p className="text-xs text-slate-400">Tracking score convergence over iterations</p>
                </div>

                <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-6">
                  {isOptimizing ? (
                    <div className="space-y-4">
                      <div className="relative flex items-center justify-center">
                        <div className="w-20 h-20 border-4 border-slate-100 border-t-sky-500 rounded-full animate-spin"></div>
                        <RefreshCw className="w-8 h-8 text-sky-500 absolute" />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-700 text-sm">Agents Are Tailoring Content</p>
                        <p className="text-xs text-slate-400 mt-1">Applying STAR, compiling scores, and loop-testing...</p>
                      </div>
                    </div>
                  ) : optimizationResult ? (
                    <div className="space-y-6">
                      <div className="flex items-center justify-center gap-8">
                        <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 shadow-sm w-36">
                          <p className="text-xs text-slate-400 font-medium">Original Score</p>
                          <p className="text-2xl font-bold text-slate-500 mt-1">
                            {optimizationResult.history[0]?.score || "N/A"}/100
                          </p>
                        </div>
                        <div className="bg-sky-50 border border-sky-100 rounded-2xl p-4 shadow-sm w-44">
                          <p className="text-xs text-sky-500 font-medium">Final Best Score</p>
                          <p className="text-3xl font-extrabold text-sky-600 mt-1">
                            {optimizationResult.best_score}/100
                          </p>
                        </div>
                      </div>
                      <div className="bg-emerald-50 text-emerald-800 border border-emerald-100 text-xs p-3 rounded-xl max-w-md mx-auto">
                        🎉 **Termination**: {optimizationResult.termination_reason}
                      </div>
                    </div>
                  ) : (
                    <div className="text-slate-300 flex flex-col items-center gap-2">
                      <Play className="w-12 h-12" />
                      <p className="text-sm">Click start inside tab 2 to execute loop</p>
                    </div>
                  )}
                </div>

                <div className="flex justify-end pt-4 border-t border-slate-100">
                  <button
                    disabled={!optimizationResult}
                    onClick={() => setActiveTab("compare")}
                    className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-6 py-2.5 rounded-xl font-medium text-sm disabled:opacity-30 transition-all"
                  >
                    <span>View Comparisons & Audit</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: COMPARE & AUDIT REPORT */}
          {activeTab === "compare" && optimizationResult && (
            <div className="space-y-6">
              <div className="grid grid-cols-3 gap-6">
                <div className="col-span-2 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
                  <h3 className="font-semibold text-slate-800 text-base mb-2">🛡️ Recruiter & ATS Audit (Round {optimizationResult.best_iteration})</h3>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4">
                      <h4 className="text-xs font-semibold text-emerald-800 mb-2 flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4" /> Matched Keywords & Strengths
                      </h4>
                      <ul className="text-xs text-emerald-700 space-y-1">
                        {optimizationResult.best_evaluation.matched_keywords.map((k, idx) => (
                          <li key={idx} className="flex items-start gap-1">
                            <span className="font-bold">•</span> <span>{k}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-rose-50 border border-rose-100 rounded-xl p-4">
                      <h4 className="text-xs font-semibold text-rose-800 mb-2 flex items-center gap-1.5">
                        <AlertCircle className="w-4 h-4" /> Remaining Gaps or Soft Spots
                      </h4>
                      {optimizationResult.best_evaluation.missing_gaps.length > 0 ? (
                        <ul className="text-xs text-rose-700 space-y-1">
                          {optimizationResult.best_evaluation.missing_gaps.map((g, idx) => (
                            <li key={idx} className="flex items-start gap-1">
                              <span className="font-bold">•</span> <span>{g}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-xs text-emerald-700 italic">No remaining critical gaps detected!</p>
                      )}
                    </div>
                  </div>

                  <div className="border-t border-slate-100 pt-4 space-y-2">
                    <h4 className="text-xs font-semibold text-slate-600">📋 Actionable Recommendations for Manual Fine-Tuning</h4>
                    <ul className="text-xs text-slate-500 space-y-1.5 list-disc pl-4 leading-relaxed">
                      {optimizationResult.best_evaluation.recommendations.map((r, idx) => (
                        <li key={idx}>{r}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="col-span-1 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
                  <div>
                    <h3 className="font-semibold text-slate-800 text-sm mb-1">📥 Export Resume</h3>
                    <p className="text-xs text-slate-400">Download customized copy in Markdown format</p>
                  </div>

                  <div className="space-y-3 py-6">
                    <button
                      onClick={() => downloadFile(optimizationResult.best_resume, "md")}
                      className="w-full flex items-center justify-center gap-2 border border-slate-200 hover:bg-slate-50 text-slate-700 font-medium py-2.5 rounded-xl text-sm transition-all"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download Markdown (.md)</span>
                    </button>
                    <button
                      onClick={() => downloadFile(optimizationResult.best_resume, "txt")}
                      className="w-full flex items-center justify-center gap-2 border border-slate-200 hover:bg-slate-50 text-slate-700 font-medium py-2.5 rounded-xl text-sm transition-all"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download Plain Text (.txt)</span>
                    </button>
                  </div>

                  <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 text-[10px] text-slate-400 leading-relaxed text-center">
                    🔒 Data is parsed fully client-side and never saved.
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 pt-4">
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col h-[540px]">
                  <h3 className="font-semibold text-slate-800 text-sm mb-3">📜 Original Resume Context</h3>
                  <textarea
                    readOnly value={resumeText}
                    className="w-full flex-1 border border-slate-100 bg-slate-50 rounded-xl p-3 text-xs text-slate-400 outline-none resize-none font-mono"
                  />
                </div>

                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col h-[540px]">
                  <h3 className="font-semibold text-slate-800 text-sm mb-3">✨ Fully Optimized Resume (Markdown Preview)</h3>
                  <div className="w-full flex-1 border border-slate-100 bg-slate-50 rounded-xl p-4 overflow-y-auto text-xs text-slate-600 leading-relaxed font-mono whitespace-pre-wrap">
                    {optimizationResult.best_resume}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* --- RIGHT PANEL: INTEGRATED COPILOTKIT SIDEBAR CHAT --- */}
      {/* Enables the user to converse with CopilotKit in a beautiful dashboard */}
      <CopilotSidebar
        defaultOpen={true}
        clickOutsideToClose={false}
        showTriggerButton={false}
        className="border-l border-slate-200 shadow-xl"
        labels={{
          title: "🤖 Resume Copilot Chat",
          initial: "Hello! I am your strategic career copilot. Let me audit your resume against the target JD, extract gaps, or answer any career writing questions!",
          placeholder: "Ask me to edit bullet points, check active verbs...",
        }}
      />
    </div>
  );
}
