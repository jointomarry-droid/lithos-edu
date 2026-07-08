"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  DashboardSidebar,
  DashboardHeader,
} from "@/components/layout/DashboardSidebar";
import {
  Atom,
  Sparkles,
  Activity,
  TrendingUp,
  Zap,
  RefreshCw,
  Download,
  Filter,
  Target,
  Layers,
  GitBranch,
  BarChart3,
  Brain,
  Eye,
  Circle,
} from "lucide-react";

const probabilityCloud = [
  { outcome: "Student passes exam", probability: 0.82, trend: "up", domain: "Academic" },
  { outcome: "Fee collected on time", probability: 0.67, trend: "stable", domain: "Financial" },
  { outcome: "Teacher retention", probability: 0.91, trend: "up", domain: "Staffing" },
  { outcome: "Parent engagement", probability: 0.54, trend: "down", domain: "Communication" },
  { outcome: "Resource utilization", probability: 0.78, trend: "up", domain: "Operations" },
];

const uncertaintyMap = [
  { area: "Student emotional state", confidence: [0.42, 0.68], risk: "high", lastUpdated: "3 min ago" },
  { area: "Fee payment next cycle", confidence: [0.55, 0.82], risk: "medium", lastUpdated: "12 min ago" },
  { area: "Exam performance prediction", confidence: [0.71, 0.89], risk: "low", lastUpdated: "1 min ago" },
  { area: "Teacher workload capacity", confidence: [0.38, 0.64], risk: "high", lastUpdated: "8 min ago" },
  { area: "Parent feedback sentiment", confidence: [0.49, 0.76], risk: "medium", lastUpdated: "5 min ago" },
];

const superpositionStates = [
  { id: 1, input: "Emma's attendance pattern", interpretations: ["Illness", "Family issue", "Disengagement"], weights: [0.35, 0.45, 0.20], active: true },
  { id: 2, input: "Grade 10-A quiz results", interpretations: ["Easy test", "Good teaching", "Cheating risk"], weights: [0.20, 0.65, 0.15], active: true },
  { id: 3, input: "Fee delay notification", interpretations: ["Financial hardship", "Oversight", "System error"], weights: [0.40, 0.45, 0.15], active: false },
];

const waveCollapses = [
  { id: 1, event: "Attendance threshold crossed", before: "3 possible states", after: "At-risk confirmed", entropyBefore: 1.58, entropyAfter: 0.00, timestamp: "2 min ago" },
  { id: 2, event: "Quiz score received", before: "5 grade brackets", after: "B+ confirmed", entropyBefore: 2.32, entropyAfter: 0.00, timestamp: "8 min ago" },
  { id: 3, event: "Parent email analyzed", before: "4 sentiment states", after: "Concerned", entropyBefore: 2.00, entropyAfter: 0.00, timestamp: "15 min ago" },
];

const bayesianUpdates = [
  { prior: "Student at-risk: 15%", evidence: "2 absences this week", posterior: "28%", shift: "+13%", timestamp: "1 min ago" },
  { prior: "Teacher quality: 87%", evidence: "Student feedback: 4.2/5", posterior: "89%", shift: "+2%", timestamp: "5 min ago" },
  { prior: "Fee collection: 92%", evidence: "3 late payments", posterior: "88%", shift: "-4%", timestamp: "12 min ago" },
  { prior: "Exam pass rate: 85%", evidence: "Practice test avg: 78%", posterior: "81%", shift: "-4%", timestamp: "20 min ago" },
];

const fuzzyLogicValues = [
  { concept: "Student Performance", truthValue: 0.72, label: "Good", color: "bg-violet-500" },
  { concept: "Teacher Effectiveness", truthValue: 0.85, label: "Very Good", color: "bg-purple-500" },
  { concept: "Parent Satisfaction", truthValue: 0.58, label: "Moderate", color: "bg-indigo-400" },
  { concept: "Resource Efficiency", truthValue: 0.91, label: "Excellent", color: "bg-violet-600" },
  { concept: "System Health", truthValue: 0.77, label: "Good", color: "bg-purple-400" },
];

const decisionEntropy = [
  { decision: "Intervention type", entropy: 0.45, options: 5, confidence: 78 },
  { decision: "Grade assignment", entropy: 0.12, options: 3, confidence: 94 },
  { decision: "Resource allocation", entropy: 0.67, options: 8, confidence: 62 },
  { decision: "Parent communication", entropy: 0.38, options: 4, confidence: 83 },
  { decision: "Schedule adjustment", entropy: 0.52, options: 6, confidence: 71 },
];

const quantumAdvantage = [
  { domain: "At-risk prediction", deterministic: 74, probabilistic: 91, advantage: "+23%" },
  { domain: "Resource optimization", deterministic: 68, probabilistic: 85, advantage: "+25%" },
  { domain: "Parent engagement", deterministic: 62, probabilistic: 79, advantage: "+27%" },
  { domain: "Grade forecasting", deterministic: 81, probabilistic: 88, advantage: "+9%" },
];

const stats = [
  { label: "Active Probabilities", value: "2,450", icon: Atom, color: "bg-violet-500/10 text-violet-500" },
  { label: "Avg Entropy", value: "0.34", icon: Activity, color: "bg-purple-500/10 text-purple-500" },
  { label: "Bayesian Updates", value: "12,450/day", icon: TrendingUp, color: "bg-indigo-500/10 text-indigo-500" },
  { label: "Superposition States", value: "847", icon: Layers, color: "bg-violet-400/10 text-violet-400" },
  { label: "Wave Collapses", value: "3,200", icon: Zap, color: "bg-purple-400/10 text-purple-400" },
  { label: "Quantum Advantage", value: "23% better", icon: Sparkles, color: "bg-violet-600/10 text-violet-600" },
];

export default function QuantumStatePage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("cloud");

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/quantum-state" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Quantum Reasoning"
          subtitle="Probabilistic reasoning, uncertainty handling, and superposition of possibilities"
          actions={
            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-violet-600 text-white rounded-lg text-xs font-medium">
              <Atom className="h-3.5 w-3.5" />
              Run Quantum Scan
            </button>
          }
        />

        <div className="p-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-surface rounded-xl border border-hairline p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className={`w-8 h-8 rounded-lg ${stat.color} flex items-center justify-center`}>
                    <stat.icon className="h-4 w-4" />
                  </div>
                </div>
                <div className="text-xl font-semibold text-ink">{stat.value}</div>
                <div className="text-[10px] text-ink-muted mt-1">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6 mb-6">
            <div className="lg:col-span-2 bg-surface rounded-xl border border-hairline p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-medium text-ink">Probability Cloud</h3>
                  <p className="text-xs text-ink-muted mt-1">Multiple possible outcomes with probability weights</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-violet-500 animate-pulse" />
                  <span className="text-xs text-violet-500 font-medium">Active</span>
                </div>
              </div>
              <div className="relative h-64 bg-canvas rounded-xl overflow-hidden">
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                  {probabilityCloud.map((p, i) => (
                    <g key={i}>
                      <motion.circle
                        cx={15 + i * 18}
                        cy={50 - p.probability * 30}
                        r={p.probability * 8}
                        fill="none"
                        stroke="var(--color-violet-500)"
                        strokeWidth="0.5"
                        initial={{ r: 0 }}
                        animate={{ r: p.probability * 8 }}
                        transition={{ duration: 1.5, delay: i * 0.2 }}
                      />
                      <motion.circle
                        cx={15 + i * 18}
                        cy={50 - p.probability * 30}
                        r={p.probability * 4}
                        fill="var(--color-violet-500)"
                        opacity="0.3"
                        initial={{ r: 0 }}
                        animate={{ r: p.probability * 4 }}
                        transition={{ duration: 1, delay: i * 0.2 }}
                      />
                    </g>
                  ))}
                </svg>
                <div className="absolute bottom-3 left-3 right-3 flex justify-between text-[9px] text-ink-muted">
                  {probabilityCloud.map((p) => (
                    <div key={p.outcome} className="text-center">
                      <div className="font-medium">{(p.probability * 100).toFixed(0)}%</div>
                      <div className="max-w-[60px] truncate">{p.outcome.split(" ").slice(0, 2).join(" ")}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-surface rounded-xl border border-hairline p-6">
              <h3 className="font-medium text-ink mb-4">Uncertainty Map</h3>
              <div className="space-y-3">
                {uncertaintyMap.map((u) => (
                  <div key={u.area} className="p-3 bg-canvas rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-ink truncate mr-2">{u.area}</span>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${
                        u.risk === "high" ? "bg-semantic-error/10 text-semantic-error" :
                        u.risk === "medium" ? "bg-fin-orange/10 text-fin-orange" :
                        "bg-semantic-success/10 text-semantic-success"
                      }`}>
                        {u.risk}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-surface rounded-full overflow-hidden">
                        <motion.div
                          className="h-full rounded-full bg-violet-500"
                          initial={{ width: 0 }}
                          animate={{ width: `${((u.confidence[0] + u.confidence[1]) / 2) * 100}%` }}
                          transition={{ duration: 1 }}
                        />
                      </div>
                      <span className="text-[10px] text-ink-muted whitespace-nowrap">
                        [{(u.confidence[0] * 100).toFixed(0)}-{(u.confidence[1] * 100).toFixed(0)}]
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1 bg-surface rounded-xl border border-hairline p-1 mb-6 w-fit">
            {[
              { id: "cloud", label: "Probability Cloud" },
              { id: "superposition", label: "Superposition States" },
              { id: "collapse", label: "Wave Function Collapse" },
              { id: "bayesian", label: "Bayesian Updates" },
              { id: "fuzzy", label: "Fuzzy Logic" },
              { id: "entropy", label: "Decision Entropy" },
              { id: "advantage", label: "Quantum Advantage" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors ${
                  activeTab === tab.id ? "bg-violet-600 text-white" : "text-ink-muted hover:text-ink"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === "cloud" && (
            <div className="bg-surface rounded-xl border border-hairline p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-medium text-ink">Active Probability Distribution</h3>
                  <p className="text-xs text-ink-muted mt-1">Real-time probability weights across all domains</p>
                </div>
                <button className="p-2 rounded-lg hover:bg-canvas text-ink-muted transition-colors">
                  <RefreshCw className="h-4 w-4" />
                </button>
              </div>
              <div className="space-y-4">
                {probabilityCloud.map((p) => (
                  <div key={p.outcome}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-ink">{p.outcome}</span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-violet-500/10 text-violet-500 font-medium">{p.domain}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-ink-muted">{(p.probability * 100).toFixed(0)}%</span>
                        {p.trend === "up" && <TrendingUp className="h-3 w-3 text-semantic-success" />}
                        {p.trend === "down" && <TrendingUp className="h-3 w-3 text-semantic-error rotate-180" />}
                      </div>
                    </div>
                    <div className="w-full h-3 bg-canvas rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-violet-500 to-purple-500"
                        initial={{ width: 0 }}
                        animate={{ width: `${p.probability * 100}%` }}
                        transition={{ duration: 1, delay: 0.1 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-4 border-t border-hairline grid grid-cols-3 gap-4">
                <div className="bg-canvas rounded-lg p-3 text-center">
                  <div className="text-xs text-ink-muted">Total States</div>
                  <div className="text-lg font-medium text-violet-500">2,450</div>
                </div>
                <div className="bg-canvas rounded-lg p-3 text-center">
                  <div className="text-xs text-ink-muted">Avg Probability</div>
                  <div className="text-lg font-medium text-ink">74.4%</div>
                </div>
                <div className="bg-canvas rounded-lg p-3 text-center">
                  <div className="text-xs text-ink-muted">Collapse Rate</div>
                  <div className="text-lg font-medium text-semantic-success">+12%/hr</div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "superposition" && (
            <div className="space-y-4">
              {superpositionStates.map((state) => (
                <div key={state.id} className="bg-surface rounded-xl border border-hairline p-5">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${state.active ? "bg-violet-500 animate-pulse" : "bg-ink-tertiary"}`} />
                      <div>
                        <h3 className="text-sm font-medium text-ink">{state.input}</h3>
                        <p className="text-xs text-ink-muted">{state.interpretations.length} simultaneous interpretations</p>
                      </div>
                    </div>
                    <span className={`text-[10px] px-2 py-0.5 rounded font-medium ${
                      state.active ? "bg-violet-500/10 text-violet-500" : "bg-ink-tertiary/10 text-ink-tertiary"
                    }`}>
                      {state.active ? "Superposed" : "Collapsed"}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {state.interpretations.map((interp, i) => (
                      <div key={interp} className="bg-canvas rounded-lg p-3 text-center">
                        <div className="text-xs text-ink-muted mb-1">{interp}</div>
                        <div className="text-lg font-medium text-violet-500">{(state.weights[i] * 100).toFixed(0)}%</div>
                        <div className="w-full h-1.5 bg-surface rounded-full mt-2 overflow-hidden">
                          <motion.div
                            className="h-full rounded-full bg-violet-500"
                            initial={{ width: 0 }}
                            animate={{ width: `${state.weights[i] * 100}%` }}
                            transition={{ duration: 0.8, delay: i * 0.15 }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "collapse" && (
            <div className="bg-surface rounded-xl border border-hairline p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-medium text-ink">Wave Function Collapse Events</h3>
                  <p className="text-xs text-ink-muted mt-1">How uncertainty resolves into certainty upon observation</p>
                </div>
                <button className="flex items-center gap-1.5 px-3 py-1.5 bg-canvas border border-hairline rounded-lg text-xs text-ink-muted">
                  <Download className="h-3.5 w-3.5" />
                  Export
                </button>
              </div>
              <div className="space-y-4">
                {waveCollapses.map((collapse) => (
                  <motion.div
                    key={collapse.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4 }}
                    className="p-4 bg-canvas rounded-lg border-l-3 border-violet-500/40"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-sm font-medium text-ink">{collapse.event}</h4>
                      <span className="text-[10px] text-ink-muted">{collapse.timestamp}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center p-3 bg-surface rounded-lg">
                        <div className="text-[10px] text-ink-muted mb-1">Before</div>
                        <div className="text-xs font-medium text-violet-500">{collapse.before}</div>
                        <div className="text-[10px] text-ink-muted mt-1">H = {collapse.entropyBefore.toFixed(2)}</div>
                      </div>
                      <div className="flex items-center justify-center">
                        <Zap className="h-6 w-6 text-violet-500" />
                      </div>
                      <div className="text-center p-3 bg-surface rounded-lg">
                        <div className="text-[10px] text-ink-muted mb-1">After</div>
                        <div className="text-xs font-medium text-semantic-success">{collapse.after}</div>
                        <div className="text-[10px] text-ink-muted mt-1">H = {collapse.entropyAfter.toFixed(2)}</div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "bayesian" && (
            <div className="bg-surface rounded-xl border border-hairline p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-medium text-ink">Bayesian Updates</h3>
                  <p className="text-xs text-ink-muted mt-1">How new evidence shifts beliefs in real-time</p>
                </div>
              </div>
              <div className="space-y-3">
                {bayesianUpdates.map((update, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="p-4 bg-canvas rounded-lg"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-medium text-ink">{update.evidence}</span>
                      <span className="text-[10px] text-ink-muted">{update.timestamp}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-4 items-center">
                      <div className="text-center">
                        <div className="text-[10px] text-ink-muted mb-1">Prior</div>
                        <div className="text-sm font-medium text-violet-500">{update.prior}</div>
                      </div>
                      <div className="flex items-center justify-center">
                        <TrendingUp className={`h-5 w-5 ${update.shift.startsWith("+") ? "text-semantic-success" : "text-semantic-error"}`} />
                      </div>
                      <div className="text-center">
                        <div className="text-[10px] text-ink-muted mb-1">Posterior</div>
                        <div className="text-sm font-medium text-semantic-success">{update.posterior}</div>
                      </div>
                    </div>
                    <div className="mt-2 text-center">
                      <span className={`text-[10px] font-medium ${update.shift.startsWith("+") ? "text-semantic-success" : "text-semantic-error"}`}>
                        Shift: {update.shift}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "fuzzy" && (
            <div className="bg-surface rounded-xl border border-hairline p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-medium text-ink">Fuzzy Logic Dashboard</h3>
                  <p className="text-xs text-ink-muted mt-1">Truth values between 0 and 1 for nuanced reasoning</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {fuzzyLogicValues.map((f) => (
                  <div key={f.concept} className="bg-canvas rounded-xl p-5">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm font-medium text-ink">{f.concept}</span>
                      <span className="text-xs text-ink-muted">{f.label}</span>
                    </div>
                    <div className="relative h-32 flex items-end justify-center">
                      <motion.div
                        className={`w-16 rounded-t-lg ${f.color}`}
                        initial={{ height: 0 }}
                        animate={{ height: `${f.truthValue * 100}%` }}
                        transition={{ duration: 1 }}
                      />
                    </div>
                    <div className="text-center mt-3">
                      <span className="text-2xl font-bold text-violet-500">{f.truthValue.toFixed(2)}</span>
                      <div className="text-[10px] text-ink-muted">Truth Value</div>
                    </div>
                    <div className="w-full h-1.5 bg-surface rounded-full mt-3 overflow-hidden">
                      <motion.div
                        className={`h-full rounded-full ${f.color}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${f.truthValue * 100}%` }}
                        transition={{ duration: 1 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "entropy" && (
            <div className="bg-surface rounded-xl border border-hairline p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-medium text-ink">Decision Entropy</h3>
                  <p className="text-xs text-ink-muted mt-1">Measure of uncertainty in each decision</p>
                </div>
              </div>
              <div className="space-y-4">
                {decisionEntropy.map((d) => (
                  <div key={d.decision} className="p-4 bg-canvas rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-medium text-ink">{d.decision}</span>
                      <div className="flex items-center gap-3">
                        <span className="text-[10px] text-ink-muted">{d.options} options</span>
                        <span className={`text-xs font-medium ${d.confidence > 80 ? "text-semantic-success" : d.confidence > 60 ? "text-fin-orange" : "text-semantic-error"}`}>
                          {d.confidence}% conf
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[10px] text-ink-muted">Entropy</span>
                          <span className="text-[10px] font-medium text-violet-500">{d.entropy.toFixed(2)}</span>
                        </div>
                        <div className="w-full h-2 bg-surface rounded-full overflow-hidden">
                          <motion.div
                            className={`h-full rounded-full ${d.entropy < 0.3 ? "bg-semantic-success" : d.entropy < 0.5 ? "bg-fin-orange" : "bg-semantic-error"}`}
                            initial={{ width: 0 }}
                            animate={{ width: `${d.entropy * 100}%` }}
                            transition={{ duration: 0.8 }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "advantage" && (
            <div className="bg-surface rounded-xl border border-hairline p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-medium text-ink">Quantum Advantage</h3>
                  <p className="text-xs text-ink-muted mt-1">Where probabilistic reasoning beats deterministic approaches</p>
                </div>
              </div>
              <div className="space-y-4">
                {quantumAdvantage.map((q) => (
                  <div key={q.domain} className="p-4 bg-canvas rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-medium text-ink">{q.domain}</span>
                      <span className="text-xs font-medium text-semantic-success">{q.advantage}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[10px] text-ink-muted">Deterministic</span>
                          <span className="text-[10px] font-medium text-ink">{q.deterministic}%</span>
                        </div>
                        <div className="w-full h-2 bg-surface rounded-full overflow-hidden">
                          <motion.div
                            className="h-full rounded-full bg-ink-tertiary"
                            initial={{ width: 0 }}
                            animate={{ width: `${q.deterministic}%` }}
                            transition={{ duration: 0.8 }}
                          />
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[10px] text-violet-500">Probabilistic</span>
                          <span className="text-[10px] font-medium text-violet-500">{q.probabilistic}%</span>
                        </div>
                        <div className="w-full h-2 bg-surface rounded-full overflow-hidden">
                          <motion.div
                            className="h-full rounded-full bg-violet-500"
                            initial={{ width: 0 }}
                            animate={{ width: `${q.probabilistic}%` }}
                            transition={{ duration: 0.8 }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-4 border-t border-hairline text-center">
                <div className="text-3xl font-bold text-violet-500">+23%</div>
                <div className="text-xs text-ink-muted">Average Quantum Advantage in Uncertain Domains</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
