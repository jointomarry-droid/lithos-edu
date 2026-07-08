"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  DashboardSidebar,
  DashboardHeader,
} from "@/components/layout/DashboardSidebar";
import {
  Brain,
  Lightbulb,
  FlaskConical,
  HelpCircle,
  Clock,
  TrendingUp,
  RefreshCw,
  Download,
  Filter,
  Zap,
  Target,
  Layers,
  GitBranch,
  Globe,
  Activity,
  Sparkles,
  Eye,
  RotateCcw,
  MessageCircle,
  Route,
} from "lucide-react";

const activeExperiments = [
  { id: "EXP-042", title: "Optimal Feedback Timing", hypothesis: "Immediate feedback improves retention by 20% vs. delayed", status: "running", progress: 67, startTime: "2h ago", iterations: 1240 },
  { id: "EXP-043", title: "Emotional Context in Grading", hypothesis: "Sentiment-aware grading reduces student anxiety", status: "running", progress: 34, startTime: "45m ago", iterations: 487 },
  { id: "EXP-044", title: "Peer Learning Network Effects", hypothesis: "Connected study groups outperform isolated learners by 15%", status: "running", progress: 89, startTime: "4h ago", iterations: 2103 },
];

const completedExperiments = [
  { id: "EXP-038", title: "Spaced Repetition Optimization", conclusion: "3-day intervals optimal for Grade 9-10 material retention", outcome: "confirmed", insights: 12, date: "2025-01-05" },
  { id: "EXP-039", title: "Question Complexity Cascading", conclusion: "Starting with medium complexity improves overall performance by 18%", outcome: "confirmed", insights: 8, date: "2025-01-03" },
  { id: "EXP-040", title: "Motivation Decay Modeling", conclusion: "Motivation follows exponential decay with 4.2 day half-life", outcome: "partially confirmed", insights: 15, date: "2024-12-28" },
  { id: "EXP-041", title: "Group Size vs. Collaboration Quality", conclusion: "Optimal group size is 4-5 students for project-based learning", outcome: "confirmed", insights: 9, date: "2024-12-20" },
];

const hypotheticalScenarios = [
  { id: 1, scenario: "What if every student had a personal AI tutor from birth?", probability: 15, impact: "transformative", explored: true, branches: 47 },
  { id: 2, scenario: "What if grading was entirely automated with no human review?", probability: 35, impact: "high", explored: true, branches: 23 },
  { id: 3, scenario: "What if schools operated 24/7 with flexible scheduling?", probability: 22, impact: "high", explored: false, branches: 0 },
  { id: 4, scenario: "What if peer assessment replaced teacher grading entirely?", probability: 28, impact: "moderate", explored: true, branches: 31 },
];

const philosophicalQuestions = [
  { id: 1, question: "What is learning? Is it the acquisition of information, the formation of neural pathways, or the transformation of perspective?", depth: 4.8, explored: true, connections: 23 },
  { id: 2, question: "What is understanding? Can an AI truly understand, or only simulate understanding through pattern matching?", depth: 5.0, explored: true, connections: 31 },
  { id: 3, question: "What is the purpose of education — to prepare for employment, to cultivate wisdom, or to enable self-actualization?", depth: 4.5, explored: false, connections: 18 },
  { id: 4, question: "Can creativity be taught, or is it an emergent property that can only be nurtured?", depth: 4.2, explored: true, connections: 14 },
  { id: 5, question: "Is there an optimal balance between structure and freedom in educational environments?", depth: 4.7, explored: false, connections: 21 },
];

const counterfactualEngine = [
  { id: 1, event: "Introduction of calculators in mathematics education", alternative: "What if calculators were never introduced?", consequence: "Mental math skills 40% higher, but STEM participation 25% lower", explored: true },
  { id: 2, event: "Standardized testing became dominant assessment method", alternative: "What if portfolio-based assessment was standard?", consequence: "Higher creativity scores, but lower cross-institutional comparability", explored: true },
  { id: 3, event: "Internet became universally accessible in 2000", alternative: "What if broadband took another decade?", consequence: "Digital divide persisted, traditional methods remained dominant", explored: false },
];

const paradoxTracker = [
  { id: 1, paradox: "The Assessment Paradox", description: "Testing to measure learning may interfere with the learning process itself", tension: 87, attempts: 3, status: "active" },
  { id: 2, paradox: "The Efficiency Paradox", description: "Making education more efficient may reduce the depth of learning", tension: 74, attempts: 5, status: "active" },
  { id: 3, paradox: "The Autonomy Paradox", description: "Giving students more choice may overwhelm and reduce motivation", tension: 62, attempts: 2, status: "monitoring" },
  { id: 4, paradox: "The AI Teacher Paradox", description: "An AI that knows everything about a student may inhibit independent thinking", tension: 91, attempts: 1, status: "active" },
];

const mentalSimulations = [
  { id: 1, scenario: "Implementing universal basic income for teachers", outcomes: { positive: 72, neutral: 18, negative: 10 }, confidence: 88 },
  { id: 2, scenario: "Replacing homework with play-based learning", outcomes: { positive: 65, neutral: 22, negative: 13 }, confidence: 76 },
  { id: 3, scenario: "AI-curated personalized curricula for all students", outcomes: { positive: 78, neutral: 15, negative: 7 }, confidence: 82 },
];

const stats = [
  { label: "Experiments Run", value: "347", icon: FlaskConical, color: "bg-indigo-500/10 text-indigo-600" },
  { label: "Insights Generated", value: "1,247", icon: Lightbulb, color: "bg-blue-500/10 text-blue-600" },
  { label: "Assumptions Challenged", value: "89", icon: RotateCcw, color: "bg-violet-500/10 text-violet-600" },
  { label: "Paradoxes Tracked", value: "12", icon: HelpCircle, color: "bg-purple-500/10 text-purple-600" },
  { label: "Simulations Completed", value: "2,340", icon: Target, color: "bg-indigo-600/10 text-indigo-700" },
  { label: "Philosophical Depth", value: "4.7/5.0", icon: Brain, color: "bg-blue-600/10 text-blue-700" },
];

export default function ThoughtExperimentsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("active");

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/thought-experiments" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Thought Experiments Lab"
          subtitle="Hypothetical reasoning, counterfactual thinking, philosophical exploration"
          actions={
            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-xs font-medium">
              <FlaskConical className="h-3.5 w-3.5" />
              New Experiment
            </button>
          }
        />

        <div className="p-6">
          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-surface rounded-xl p-4 border border-hairline">
                <div className="flex items-center justify-between mb-2">
                  <div className={`w-8 h-8 rounded-lg ${stat.color} flex items-center justify-center`}>
                    <stat.icon className="h-4 w-4" />
                  </div>
                  <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                </div>
                <div className="text-xl font-medium text-ink">{stat.value}</div>
                <div className="text-[10px] text-ink-muted mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Thought Bubble Visualization + Paradox Summary */}
          <div className="grid lg:grid-cols-3 gap-6 mb-6">
            {/* Thought Bubble Animation */}
            <div className="lg:col-span-2 bg-surface rounded-xl border border-hairline p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-medium text-ink">Thought Bubble Field</h3>
                  <p className="text-xs text-ink-muted mt-1">Floating ideas, spiral patterns, philosophical exploration</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                  <span className="text-xs text-indigo-600 font-medium">Active</span>
                </div>
              </div>
              <div className="relative h-72 bg-canvas rounded-xl overflow-hidden">
                {/* Spiral pattern */}
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                >
                  <div className="w-64 h-64 rounded-full border border-indigo-500/10" />
                  <div className="absolute w-48 h-48 rounded-full border border-blue-500/10" />
                  <div className="absolute w-32 h-32 rounded-full border border-violet-500/10" />
                </motion.div>

                {/* Floating question marks */}
                {[
                  { x: "15%", y: "20%", delay: 0, size: 28 },
                  { x: "75%", y: "15%", delay: 1, size: 22 },
                  { x: "60%", y: "70%", delay: 2, size: 26 },
                  { x: "25%", y: "75%", delay: 0.5, size: 20 },
                  { x: "85%", y: "50%", delay: 1.5, size: 24 },
                  { x: "45%", y: "40%", delay: 0.8, size: 18 },
                ].map((q, i) => (
                  <motion.div
                    key={i}
                    className="absolute text-indigo-500/30"
                    style={{ left: q.x, top: q.y, fontSize: q.size }}
                    animate={{ y: [-5, 5, -5], opacity: [0.2, 0.5, 0.2] }}
                    transition={{ duration: 3 + i, repeat: Infinity, delay: q.delay }}
                  >
                    <HelpCircle style={{ width: q.size, height: q.size }} />
                  </motion.div>
                ))}

                {/* Floating thought bubbles */}
                {[
                  { label: "What if...?", x: "20%", y: "30%", color: "bg-indigo-500/15 text-indigo-600" },
                  { label: "Counterfactual", x: "65%", y: "25%", color: "bg-blue-500/15 text-blue-600" },
                  { label: "Hypothesis", x: "40%", y: "65%", color: "bg-violet-500/15 text-violet-600" },
                  { label: "Paradox", x: "80%", y: "60%", color: "bg-purple-500/15 text-purple-600" },
                ].map((bubble, i) => (
                  <motion.div
                    key={bubble.label}
                    className={`absolute px-3 py-1.5 rounded-full text-[10px] font-medium ${bubble.color}`}
                    style={{ left: bubble.x, top: bubble.y }}
                    animate={{ y: [-8, 8, -8], x: [-3, 3, -3] }}
                    transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.7 }}
                  >
                    {bubble.label}
                  </motion.div>
                ))}

                {/* Center core */}
                <motion.div
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center z-10"
                  animate={{ scale: [1, 1.1, 1], boxShadow: ["0 0 15px rgba(99,102,241,0.3)", "0 0 30px rgba(99,102,241,0.5)", "0 0 15px rgba(99,102,241,0.3)"] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <Brain className="h-6 w-6 text-white" />
                </motion.div>
              </div>
            </div>

            {/* Paradox Tracker Summary */}
            <div className="bg-surface rounded-xl border border-hairline p-6">
              <h3 className="font-medium text-ink mb-4">Paradox Tracker</h3>
              <div className="space-y-3">
                {paradoxTracker.map((p) => (
                  <div key={p.id} className="bg-canvas rounded-lg p-3 border border-hairline">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-medium text-ink">{p.paradox}</span>
                      <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${
                        p.status === "active" ? "bg-indigo-500/10 text-indigo-600" : "bg-amber-500/10 text-amber-600"
                      }`}>
                        {p.status}
                      </span>
                    </div>
                    <p className="text-[10px] text-ink-muted leading-relaxed mb-2">{p.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-ink-muted">Tension: {p.tension}%</span>
                      <span className="text-[10px] text-ink-muted">Attempts: {p.attempts}</span>
                    </div>
                    <div className="w-full h-1.5 bg-surface rounded-full mt-1.5 overflow-hidden">
                      <motion.div
                        className={`h-full rounded-full ${p.tension > 80 ? "bg-indigo-500" : p.tension > 60 ? "bg-blue-500" : "bg-violet-500"}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${p.tension}%` }}
                        transition={{ duration: 1 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-1 bg-surface rounded-xl border border-hairline p-1 mb-6 w-fit overflow-x-auto">
            {[
              { id: "active", label: "Active Experiments" },
              { id: "gallery", label: "Experiment Gallery" },
              { id: "hypothetical", label: "Hypothetical Scenarios" },
              { id: "philosophical", label: "Philosophical Questions" },
              { id: "counterfactual", label: "Counterfactual Engine" },
              { id: "simulations", label: "Mental Simulations" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                  activeTab === tab.id ? "bg-indigo-600 text-white" : "text-ink-muted hover:text-ink"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Active Experiments */}
          {activeTab === "active" && (
            <div className="space-y-4">
              {activeExperiments.map((exp) => (
                <div key={exp.id} className="bg-surface rounded-xl border border-hairline p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono text-ink-muted">{exp.id}</span>
                          <span className="text-sm font-medium text-ink">{exp.title}</span>
                        </div>
                        <p className="text-xs text-ink-muted mt-0.5">{exp.hypothesis}</p>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-indigo-500/10 text-xs font-medium text-indigo-600 capitalize">
                      {exp.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 mb-3">
                    <div className="flex items-center gap-1 text-xs text-ink-muted">
                      <Clock className="h-3 w-3" />
                      {exp.startTime}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-ink-muted">
                      <RefreshCw className="h-3 w-3" />
                      {exp.iterations.toLocaleString()} iterations
                    </div>
                  </div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-ink-muted">Progress</span>
                    <span className="text-xs font-medium text-indigo-600">{exp.progress}%</span>
                  </div>
                  <div className="w-full h-2.5 bg-canvas rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-indigo-400 to-blue-500 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${exp.progress}%` }}
                      transition={{ duration: 1.2 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Experiment Gallery */}
          {activeTab === "gallery" && (
            <div className="grid md:grid-cols-2 gap-4">
              {completedExperiments.map((exp) => (
                <div key={exp.id} className="bg-surface rounded-xl border border-hairline p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono text-ink-muted">{exp.id}</span>
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                      exp.outcome === "confirmed" ? "bg-green-500/10 text-green-600" :
                      "bg-amber-500/10 text-amber-600"
                    }`}>
                      {exp.outcome}
                    </span>
                  </div>
                  <h3 className="text-sm font-medium text-ink mb-2">{exp.title}</h3>
                  <div className="bg-canvas rounded-lg p-3 mb-3">
                    <div className="text-[10px] text-ink-muted mb-1 font-medium">Conclusion</div>
                    <p className="text-xs text-ink leading-relaxed">{exp.conclusion}</p>
                  </div>
                  <div className="flex items-center justify-between text-xs text-ink-muted">
                    <span>{exp.insights} insights generated</span>
                    <span>{exp.date}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Hypothetical Scenarios */}
          {activeTab === "hypothetical" && (
            <div className="space-y-4">
              {hypotheticalScenarios.map((s) => (
                <div key={s.id} className="bg-surface rounded-xl border border-hairline p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center">
                        <HelpCircle className="h-4 w-4 text-indigo-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-ink">{s.scenario}</p>
                      </div>
                    </div>
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                      s.impact === "transformative" ? "bg-purple-500/10 text-purple-600" :
                      s.impact === "high" ? "bg-indigo-500/10 text-indigo-600" :
                      "bg-blue-500/10 text-blue-600"
                    }`}>
                      {s.impact}
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-ink-muted">Exploration Probability</span>
                        <span className="text-xs font-medium text-indigo-600">{s.probability}%</span>
                      </div>
                      <div className="w-full h-2 bg-canvas rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-indigo-400 to-blue-500 rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${s.probability}%` }}
                          transition={{ duration: 1 }}
                        />
                      </div>
                    </div>
                    {s.explored && (
                      <div className="text-right">
                        <div className="text-xs text-ink-muted">Branches</div>
                        <div className="text-sm font-medium text-indigo-600">{s.branches}</div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Philosophical Questions */}
          {activeTab === "philosophical" && (
            <div className="space-y-4">
              {philosophicalQuestions.map((q) => (
                <div key={q.id} className="bg-surface rounded-xl border border-hairline p-5">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center flex-shrink-0">
                      <Brain className="h-4 w-4 text-indigo-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-ink leading-relaxed">{q.question}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-ink-muted">Philosophical Depth</span>
                        <span className="text-xs font-medium text-indigo-600">{q.depth}/5.0</span>
                      </div>
                      <div className="w-full h-2 bg-canvas rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-indigo-400 to-violet-500 rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${(q.depth / 5) * 100}%` }}
                          transition={{ duration: 1 }}
                        />
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-ink-muted">Connections</div>
                      <div className="text-sm font-medium text-indigo-600">{q.connections}</div>
                    </div>
                    <div className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                      q.explored ? "bg-green-500/10 text-green-600" : "bg-amber-500/10 text-amber-600"
                    }`}>
                      {q.explored ? "Explored" : "Pending"}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Counterfactual Engine */}
          {activeTab === "counterfactual" && (
            <div className="space-y-4">
              {counterfactualEngine.map((c) => (
                <div key={c.id} className="bg-surface rounded-xl border border-hairline p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center">
                        <RotateCcw className="h-4 w-4 text-indigo-600" />
                      </div>
                      <span className="text-xs font-mono text-ink-muted">CFE-{String(c.id).padStart(3, "0")}</span>
                    </div>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                      c.explored ? "bg-green-500/10 text-green-600" : "bg-amber-500/10 text-amber-600"
                    }`}>
                      {c.explored ? "Explored" : "Pending"}
                    </span>
                  </div>
                  <div className="bg-canvas rounded-lg p-3 mb-3">
                    <div className="text-[10px] text-ink-muted mb-1 font-medium">Actual Event</div>
                    <p className="text-xs text-ink">{c.event}</p>
                  </div>
                  <div className="bg-indigo-500/5 rounded-lg p-3 mb-3 border border-indigo-500/10">
                    <div className="text-[10px] text-indigo-600 mb-1 font-medium">Alternative</div>
                    <p className="text-xs text-ink font-medium">{c.alternative}</p>
                  </div>
                  {c.explored && (
                    <div className="bg-canvas rounded-lg p-3">
                      <div className="text-[10px] text-ink-muted mb-1 font-medium">Projected Consequence</div>
                      <p className="text-xs text-ink leading-relaxed">{c.consequence}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Mental Simulations */}
          {activeTab === "simulations" && (
            <div className="grid md:grid-cols-3 gap-4">
              {mentalSimulations.map((sim) => (
                <div key={sim.id} className="bg-surface rounded-xl border border-hairline p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center">
                      <Target className="h-4 w-4 text-indigo-600" />
                    </div>
                    <span className="text-xs font-mono text-ink-muted">SIM-{String(sim.id).padStart(3, "0")}</span>
                  </div>
                  <p className="text-sm font-medium text-ink mb-4 leading-relaxed">{sim.scenario}</p>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-green-600">Positive</span>
                      <span className="text-xs font-medium text-green-600">{sim.outcomes.positive}%</span>
                    </div>
                    <div className="w-full h-2 bg-canvas rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-green-500 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${sim.outcomes.positive}%` }}
                        transition={{ duration: 1 }}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-ink-muted">Neutral</span>
                      <span className="text-xs font-medium text-ink-muted">{sim.outcomes.neutral}%</span>
                    </div>
                    <div className="w-full h-2 bg-canvas rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gray-400 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${sim.outcomes.neutral}%` }}
                        transition={{ duration: 1, delay: 0.1 }}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-red-500">Negative</span>
                      <span className="text-xs font-medium text-red-500">{sim.outcomes.negative}%</span>
                    </div>
                    <div className="w-full h-2 bg-canvas rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-red-400 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${sim.outcomes.negative}%` }}
                        transition={{ duration: 1, delay: 0.2 }}
                      />
                    </div>
                  </div>
                  <div className="pt-3 border-t border-hairline">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-ink-muted">Confidence</span>
                      <span className="text-sm font-medium text-indigo-600">{sim.confidence}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
