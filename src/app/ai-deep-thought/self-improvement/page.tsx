"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  DashboardSidebar,
  DashboardHeader,
} from "@/components/layout/DashboardSidebar";
import {
  TrendingUp,
  TrendingDown,
  Target,
  Zap,
  Clock,
  CheckCircle,
  BarChart3,
  GitBranch,
  Award,
  RefreshCw,
  Download,
  Eye,
  ArrowUpRight,
  ArrowDownRight,
  Brain,
  Gauge,
  Layers,
  Star,
} from "lucide-react";

const optimizationTargets = [
  { id: 1, name: "Response Accuracy", current: 94.2, target: 97, status: "active", strategy: "Fine-tuning on corrected outputs", progress: 72, delta: "+3.8%" },
  { id: 2, name: "Context Understanding", current: 88.5, target: 95, status: "active", strategy: "Extended context window + retrieval augmentation", progress: 45, delta: "+6.2%" },
  { id: 3, name: "Prediction Quality", current: 91.8, target: 95, status: "active", strategy: "Ensemble model with temporal weighting", progress: 58, delta: "+4.1%" },
  { id: 4, name: "Response Speed", current: 280, target: 200, status: "active", strategy: "Model distillation + caching optimization", progress: 35, delta: "-28%" },
  { id: 5, name: "Memory Efficiency", current: 85.3, target: 92, status: "idle", strategy: "Quantization and pruning experiment", progress: 18, delta: "+2.1%" },
  { id: 6, name: "Sentiment Accuracy", current: 82.1, target: 90, status: "active", strategy: "Multi-label classification with domain adaptation", progress: 63, delta: "+7.4%" },
];

const improvementLog = [
  { version: "v3.14.2", date: "2 days ago", changes: "Optimized report generation prompt chain. Reduced token usage by 18% while maintaining quality.", metrics: { before: "1,240 tokens avg", after: "1,017 tokens avg" }, impact: "high" },
  { version: "v3.14.1", date: "5 days ago", changes: "Added temporal decay weighting to risk prediction model. Recent events now have 2.3x more influence.", metrics: { before: "F1: 0.87", after: "F1: 0.91" }, impact: "high" },
  { version: "v3.14.0", date: "1 week ago", changes: "Implemented multi-turn context retention. AI now remembers previous interactions within same session.", metrics: { before: "Context: 0 turns", after: "Context: 5 turns" }, impact: "medium" },
  { version: "v3.13.9", date: "2 weeks ago", changes: "Fine-tuned parent email generator on 500 additional examples. Improved tone consistency by 23%.", metrics: { before: "Tone score: 71%", after: "Tone score: 94%" }, impact: "high" },
  { version: "v3.13.8", date: "3 weeks ago", changes: "Added confidence calibration to all predictions. AI now provides reliable uncertainty estimates.", metrics: { before: "Calibration: 62%", after: "Calibration: 89%" }, impact: "medium" },
];

const abTests = [
  { id: "AB-001", name: "Prompt Engineering Strategy", variantA: { label: "Chain-of-Thought", score: 89, latency: 340 }, variantB: { label: "Few-Shot Examples", score: 93, latency: 280 }, winner: "B", confidence: 96, status: "completed" },
  { id: "AB-002", name: "Model Selection Approach", variantA: { label: "Single Large Model", score: 91, latency: 310 }, variantB: { label: "Ensemble of Small", score: 88, latency: 190 }, winner: "A", confidence: 92, status: "completed" },
  { id: "AB-003", name: "Caching Strategy", variantA: { label: "Semantic Cache", score: 87, latency: 95 }, variantB: { label: "Exact Match Cache", score: 82, latency: 45 }, winner: "A", confidence: 98, status: "completed" },
  { id: "AB-004", name: "Feedback Loop Design", variantA: { label: "Immediate Retrain", score: 85, latency: 0 }, variantB: { label: "Batched Weekly", score: 90, latency: 0 }, winner: "B", confidence: 89, status: "running" },
];

const learningCurveData = [
  { week: "W1", accuracy: 78, speed: 65, memory: 80 },
  { week: "W2", accuracy: 81, speed: 68, memory: 81 },
  { week: "W3", accuracy: 83, speed: 72, memory: 82 },
  { week: "W4", accuracy: 85, speed: 75, memory: 83 },
  { week: "W5", accuracy: 87, speed: 78, memory: 84 },
  { week: "W6", accuracy: 89, speed: 81, memory: 85 },
  { week: "W7", accuracy: 90, speed: 83, memory: 85 },
  { week: "W8", accuracy: 91, speed: 85, memory: 86 },
  { week: "W9", accuracy: 92, speed: 87, memory: 87 },
  { week: "W10", accuracy: 93, speed: 88, memory: 87 },
  { week: "W11", accuracy: 94, speed: 89, memory: 88 },
  { week: "W12", accuracy: 94, speed: 90, memory: 88 },
];

const capabilityMatrix = [
  { capability: "Accuracy", current: 94, previous: 88 },
  { capability: "Speed", current: 90, previous: 72 },
  { capability: "Context", current: 88, previous: 75 },
  { capability: "Creativity", current: 82, previous: 78 },
  { capability: "Reliability", current: 96, previous: 91 },
  { capability: "Efficiency", current: 85, previous: 79 },
];

const selfEvaluation = [
  { category: "Task Completion", score: 92, trend: "up", note: "Consistently meeting deadlines with high quality" },
  { category: "Error Handling", score: 88, trend: "up", note: "Improved edge case detection by 34% this month" },
  { category: "User Satisfaction", score: 90, trend: "stable", note: "Feedback scores plateaued - investigating new approaches" },
  { category: "Learning Speed", score: 85, trend: "up", note: "New fine-tuning pipeline reduced adaptation time by 40%" },
  { category: "Resource Usage", score: 87, trend: "down", note: "Token usage increased due to new context retention feature" },
];

const versionChangelog = [
  { version: "v3.14.2", date: "Jul 5, 2026", tag: "patch", highlights: ["18% token reduction", "Faster report generation", "Bug fix: date formatting"] },
  { version: "v3.14.0", date: "Jul 1, 2026", tag: "minor", highlights: ["Multi-turn context retention", "New confidence calibration", "Enhanced sentiment analysis"] },
  { version: "v3.13.0", date: "Jun 20, 2026", tag: "minor", highlights: ["Parent email fine-tuning", "Risk model ensemble", "Dashboard performance boost"] },
  { version: "v3.12.0", date: "Jun 8, 2026", tag: "minor", highlights: ["New OCR pipeline", "Automated data validation", "API rate limit optimization"] },
  { version: "v3.0.0", date: "May 15, 2026", tag: "major", highlights: ["Complete architecture overhaul", "Multi-model support", "Real-time streaming responses"] },
];

const stats = [
  { label: "Total Improvements", value: "847", icon: TrendingUp, color: "bg-semantic-success/10 text-semantic-success" },
  { label: "Avg Accuracy Gain", value: "+12.3%", icon: Target, color: "bg-report-blue/10 text-report-blue" },
  { label: "Active Optimizations", value: "7", icon: Zap, color: "bg-fin-orange/10 text-fin-orange" },
  { label: "Uptime", value: "99.97%", icon: Clock, color: "bg-fin-purple/10 text-fin-purple" },
];

export default function SelfImprovementPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("targets");

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/self-improvement" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Self-Improvement Engine"
          subtitle="Self-optimization and capability growth tracking"
          actions={
            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-semantic-success text-white rounded-lg text-xs font-medium">
              <Zap className="h-3.5 w-3.5" />
              Run Optimization
            </button>
          }
        />

        <div className="p-6">
          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-surface rounded-xl p-5 border border-hairline">
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-10 h-10 rounded-lg ${stat.color} flex items-center justify-center`}>
                    <stat.icon className="h-5 w-5" />
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-semantic-success" />
                </div>
                <div className="text-2xl font-medium text-ink">{stat.value}</div>
                <div className="text-xs text-ink-muted mt-1">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-1 bg-surface rounded-xl border border-hairline p-1 mb-6 w-fit flex-wrap">
            {[
              { id: "targets", label: "Optimization Targets" },
              { id: "log", label: "Improvement Log" },
              { id: "ab", label: "A/B Tests" },
              { id: "curves", label: "Learning Curves" },
              { id: "capability", label: "Capability Matrix" },
              { id: "evaluation", label: "Self-Evaluation" },
              { id: "versions", label: "Version Changelog" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors ${
                  activeTab === tab.id ? "bg-semantic-success text-white" : "text-ink-muted hover:text-ink"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Optimization Targets */}
          {activeTab === "targets" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {optimizationTargets.map((t) => (
                <div key={t.id} className="bg-surface rounded-xl border border-hairline p-5">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-sm font-medium text-ink">{t.name}</h3>
                      <p className="text-xs text-ink-muted">{t.strategy}</p>
                    </div>
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                      t.status === "active" ? "bg-semantic-success/10 text-semantic-success" : "bg-canvas text-ink-muted"
                    }`}>
                      {t.status}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    <div className="bg-canvas rounded-lg p-2.5">
                      <div className="text-[10px] text-ink-muted">Current</div>
                      <div className="text-sm font-medium text-ink">{t.name === "Response Speed" ? `${t.current}ms` : `${t.current}%`}</div>
                    </div>
                    <div className="bg-canvas rounded-lg p-2.5">
                      <div className="text-[10px] text-ink-muted">Target</div>
                      <div className="text-sm font-medium text-ink">{t.name === "Response Speed" ? `${t.target}ms` : `${t.target}%`}</div>
                    </div>
                    <div className="bg-canvas rounded-lg p-2.5">
                      <div className="text-[10px] text-ink-muted">Change</div>
                      <div className="text-sm font-medium text-semantic-success">{t.delta}</div>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-ink-muted">Progress</span>
                      <span className="text-xs font-medium text-ink">{t.progress}%</span>
                    </div>
                    <div className="w-full h-2 bg-canvas rounded-full">
                      <motion.div
                        className="h-full rounded-full bg-semantic-success"
                        initial={{ width: 0 }}
                        animate={{ width: `${t.progress}%` }}
                        transition={{ duration: 1 }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Improvement Log */}
          {activeTab === "log" && (
            <div className="space-y-4">
              {improvementLog.map((log) => (
                <div key={log.version} className="bg-surface rounded-xl border border-hairline p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${
                        log.impact === "high" ? "bg-semantic-success" : "bg-fin-orange"
                      }`} />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-ink">{log.version}</span>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                            log.impact === "high" ? "bg-semantic-success/10 text-semantic-success" : "bg-fin-orange/10 text-fin-orange"
                          }`}>
                            {log.impact} impact
                          </span>
                        </div>
                        <span className="text-xs text-ink-muted">{log.date}</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-ink leading-relaxed mb-3">{log.changes}</p>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-ink-muted">Before:</span>
                      <span className="text-xs text-ink font-mono bg-canvas px-2 py-0.5 rounded">{log.metrics.before}</span>
                    </div>
                    <ArrowUpRight className="h-3 w-3 text-semantic-success" />
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-ink-muted">After:</span>
                      <span className="text-xs text-semantic-success font-mono bg-semantic-success/10 px-2 py-0.5 rounded">{log.metrics.after}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* A/B Tests */}
          {activeTab === "ab" && (
            <div className="space-y-4">
              {abTests.map((test) => (
                <div key={test.id} className="bg-surface rounded-xl border border-hairline p-5">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-sm font-medium text-ink">{test.name}</h3>
                      <p className="text-xs text-ink-muted">{test.id} &middot; {test.confidence}% confidence</p>
                    </div>
                    <span className={`px-2 py-0.5 rounded text-xs font-medium capitalize ${
                      test.status === "completed" ? "bg-semantic-success/10 text-semantic-success" : "bg-fin-orange/10 text-fin-orange"
                    }`}>
                      {test.status}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className={`rounded-xl p-4 border ${test.winner === "A" ? "border-semantic-success bg-semantic-success/5" : "border-hairline"}`}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-medium text-ink">A: {test.variantA.label}</span>
                        {test.winner === "A" && <Award className="h-4 w-4 text-semantic-success" />}
                      </div>
                      <div className="text-3xl font-medium text-ink">{test.variantA.score}%</div>
                      <div className="text-xs text-ink-muted mt-1">Latency: {test.variantA.latency}ms</div>
                      <div className="w-full h-2 bg-canvas rounded-full mt-2">
                        <div className="h-full bg-ink/20 rounded-full" style={{ width: `${test.variantA.score}%` }} />
                      </div>
                    </div>
                    <div className={`rounded-xl p-4 border ${test.winner === "B" ? "border-semantic-success bg-semantic-success/5" : "border-hairline"}`}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-medium text-ink">B: {test.variantB.label}</span>
                        {test.winner === "B" && <Award className="h-4 w-4 text-semantic-success" />}
                      </div>
                      <div className="text-3xl font-medium text-semantic-success">{test.variantB.score}%</div>
                      <div className="text-xs text-ink-muted mt-1">Latency: {test.variantB.latency}ms</div>
                      <div className="w-full h-2 bg-canvas rounded-full mt-2">
                        <div className="h-full bg-semantic-success rounded-full" style={{ width: `${test.variantB.score}%` }} />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Learning Curves */}
          {activeTab === "curves" && (
            <div className="bg-surface rounded-xl border border-hairline p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-medium text-ink">Learning Curves</h3>
                  <p className="text-xs text-ink-muted mt-1">Performance improvement over 12 weeks</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-sm bg-semantic-success" />
                    <span className="text-xs text-ink-muted">Accuracy</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-sm bg-report-blue" />
                    <span className="text-xs text-ink-muted">Speed</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-sm bg-fin-orange" />
                    <span className="text-xs text-ink-muted">Memory</span>
                  </div>
                </div>
              </div>
              <div className="relative h-64">
                <div className="absolute inset-0 flex items-end gap-1">
                  {learningCurveData.map((d, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-0.5" style={{ height: "100%" }}>
                      <div className="w-full flex flex-col items-center" style={{ height: "100%" }}>
                        <div className="absolute bottom-0 w-full flex justify-center" style={{ height: `${d.accuracy}%` }}>
                          <div className="w-full rounded-t-sm bg-semantic-success opacity-20" />
                        </div>
                        <div className="absolute bottom-0 w-full flex justify-center" style={{ height: `${d.speed}%` }}>
                          <div className="w-full rounded-t-sm bg-report-blue opacity-20" />
                        </div>
                        <div className="absolute bottom-0 w-full flex justify-center" style={{ height: `${d.memory}%` }}>
                          <div className="w-full rounded-t-sm bg-fin-orange opacity-20" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex justify-between mt-3">
                {learningCurveData.map((d) => (
                  <span key={d.week} className="text-[10px] text-ink-tertiary">{d.week}</span>
                ))}
              </div>
            </div>
          )}

          {/* Capability Matrix */}
          {activeTab === "capability" && (
            <div className="bg-surface rounded-xl border border-hairline p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-medium text-ink">Capability Matrix</h3>
                  <p className="text-xs text-ink-muted mt-1">Current vs previous capability scores</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-sm bg-semantic-success" />
                    <span className="text-xs text-ink-muted">Current</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-sm bg-ink/20" />
                    <span className="text-xs text-ink-muted">Previous</span>
                  </div>
                </div>
              </div>
              <div className="relative h-64 flex items-center justify-center">
                <svg viewBox="0 0 200 200" className="w-64 h-64">
                  {/* Radar grid */}
                  {[100, 80, 60, 40, 20].map((r) => (
                    <polygon
                      key={r}
                      points={capabilityMatrix.map((_, i) => {
                        const angle = (Math.PI * 2 * i) / capabilityMatrix.length - Math.PI / 2;
                        return `${100 + r * Math.cos(angle)},${100 + r * Math.sin(angle)}`;
                      }).join(" ")}
                      fill="none"
                      stroke="var(--color-hairline)"
                      strokeWidth="0.5"
                    />
                  ))}
                  {/* Axis lines */}
                  {capabilityMatrix.map((_, i) => {
                    const angle = (Math.PI * 2 * i) / capabilityMatrix.length - Math.PI / 2;
                    return (
                      <line
                        key={i}
                        x1="100"
                        y1="100"
                        x2={100 + 100 * Math.cos(angle)}
                        y2={100 + 100 * Math.sin(angle)}
                        stroke="var(--color-hairline)"
                        strokeWidth="0.5"
                      />
                    );
                  })}
                  {/* Previous data */}
                  <polygon
                    points={capabilityMatrix.map((c, i) => {
                      const angle = (Math.PI * 2 * i) / capabilityMatrix.length - Math.PI / 2;
                      const r = c.previous;
                      return `${100 + r * Math.cos(angle)},${100 + r * Math.sin(angle)}`;
                    }).join(" ")}
                    fill="var(--color-ink)"
                    fillOpacity="0.1"
                    stroke="var(--color-ink)"
                    strokeWidth="1"
                    strokeOpacity="0.3"
                  />
                  {/* Current data */}
                  <polygon
                    points={capabilityMatrix.map((c, i) => {
                      const angle = (Math.PI * 2 * i) / capabilityMatrix.length - Math.PI / 2;
                      const r = c.current;
                      return `${100 + r * Math.cos(angle)},${100 + r * Math.sin(angle)}`;
                    }).join(" ")}
                    fill="var(--color-semantic-success)"
                    fillOpacity="0.15"
                    stroke="var(--color-semantic-success)"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>
              <div className="grid grid-cols-3 gap-3 mt-4">
                {capabilityMatrix.map((c) => (
                  <div key={c.capability} className="bg-canvas rounded-lg p-3 text-center">
                    <div className="text-xs text-ink-muted">{c.capability}</div>
                    <div className="text-sm font-medium text-ink">{c.current}%</div>
                    <div className="text-[10px] text-semantic-success">+{c.current - c.previous}%</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Self-Evaluation */}
          {activeTab === "evaluation" && (
            <div className="bg-surface rounded-xl border border-hairline">
              <div className="px-5 py-4 border-b border-hairline flex items-center gap-2">
                <Brain className="h-5 w-5 text-semantic-success" />
                <h3 className="font-medium text-ink">AI Self-Evaluation</h3>
              </div>
              <div className="divide-y divide-hairline/50">
                {selfEvaluation.map((item) => (
                  <div key={item.category} className="px-5 py-4 hover:bg-canvas/50 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Star className="h-4 w-4 text-semantic-success" />
                        <span className="text-sm font-medium text-ink">{item.category}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        {item.trend === "up" && <TrendingUp className="h-3 w-3 text-semantic-success" />}
                        {item.trend === "down" && <TrendingDown className="h-3 w-3 text-semantic-error" />}
                        <span className="text-sm font-medium text-ink">{item.score}/100</span>
                      </div>
                    </div>
                    <div className="w-full h-2 bg-canvas rounded-full mb-2">
                      <motion.div
                        className="h-full rounded-full bg-semantic-success"
                        initial={{ width: 0 }}
                        animate={{ width: `${item.score}%` }}
                        transition={{ duration: 1 }}
                      />
                    </div>
                    <p className="text-xs text-ink-muted pl-6">{item.note}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Version Changelog */}
          {activeTab === "versions" && (
            <div className="bg-surface rounded-xl border border-hairline">
              <div className="px-5 py-4 border-b border-hairline">
                <div className="flex items-center gap-2">
                  <GitBranch className="h-5 w-5 text-semantic-success" />
                  <h3 className="font-medium text-ink">Version Changelog</h3>
                </div>
              </div>
              <div className="divide-y divide-hairline/50">
                {versionChangelog.map((v) => (
                  <div key={v.version} className="px-5 py-4 hover:bg-canvas/50 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-ink">{v.version}</span>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                          v.tag === "major" ? "bg-fin-orange/10 text-fin-orange" :
                          v.tag === "minor" ? "bg-report-blue/10 text-report-blue" :
                          "bg-canvas text-ink-muted"
                        }`}>
                          {v.tag}
                        </span>
                      </div>
                      <span className="text-xs text-ink-muted">{v.date}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {v.highlights.map((h) => (
                        <span key={h} className="px-2 py-0.5 bg-canvas rounded text-[10px] text-ink-muted">{h}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
