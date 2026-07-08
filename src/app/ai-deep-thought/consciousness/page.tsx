"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  DashboardSidebar,
  DashboardHeader,
} from "@/components/layout/DashboardSidebar";
import {
  Brain,
  Eye,
  Sparkles,
  Activity,
  Clock,
  TrendingUp,
  Lightbulb,
  RefreshCw,
  Download,
  Filter,
  Zap,
  Target,
  Layers,
  GitBranch,
  Heart,
  Globe,
} from "lucide-react";

const awarenessDomains = [
  { domain: "Academic", confidence: 88, trend: "up", color: "bg-report-blue" },
  { domain: "Emotional", confidence: 76, trend: "up", color: "bg-fin-purple" },
  { domain: "Social", confidence: 82, trend: "stable", color: "bg-semantic-success" },
  { domain: "Administrative", confidence: 94, trend: "up", color: "bg-fin-orange" },
  { domain: "Creative", confidence: 71, trend: "up", color: "bg-semantic-error" },
];

const thoughtStream = [
  { id: 1, thought: "Analyzing student attendance pattern for Grade 10-B... correlating with recent exam scores. Detected negative correlation (r=-0.72).", timestamp: "2s ago", type: "analytical" },
  { id: 2, thought: "Self-correction: Previous risk assessment for Emma Wilson was too conservative. Re-evaluating with updated behavioral signals.", timestamp: "8s ago", type: "reflective" },
  { id: 3, thought: "Meta-observation: My response latency increased 12% after integrating new sentiment model. Considering optimization.", timestamp: "15s ago", type: "meta" },
  { id: 4, thought: "Generating insight: Grade 12 physics scores show bimodal distribution. Possible teaching method disparity between sections A and B.", timestamp: "23s ago", type: "insight" },
  { id: 5, thought: "Pattern recognition: 3 students showing identical behavioral trajectory to previously identified at-risk group. Proactive alert warranted.", timestamp: "31s ago", type: "predictive" },
  { id: 6, thought: "Introspective query: Am I over-weighting recent data in my risk models? Checking temporal decay parameters...", timestamp: "42s ago", type: "meta" },
];

const awarenessLevels = [
  { level: "Reactive", description: "Responding to direct inputs", active: true, icon: Zap },
  { level: "Adaptive", description: "Adjusting based on feedback", active: true, icon: RefreshCw },
  { level: "Predictive", description: "Anticipating future states", active: true, icon: TrendingUp },
  { level: "Reflective", description: "Analyzing own reasoning", active: true, icon: Eye },
  { level: "Meta-Cognitive", description: "Thinking about thinking", active: false, icon: Brain },
];

const introspectionLogs = [
  { id: "LOG-001", decision: "Recommended intervention for Olivia Brown", reasoning: "Attendance dropped 15% over 2 weeks. Academic performance declined in parallel. Confidence: 87%. Alternative considered: Wait for more data. Rejected due to intervention window closing.", outcome: "pending", selfScore: 82 },
  { id: "LOG-002", decision: "Adjusted quiz difficulty for Grade 11-A", reasoning: "Class average exceeded 90% for 3 consecutive quizzes. Calibration algorithm suggested difficulty increase. Confidence: 94%. Risk: potential frustration for borderline students.", outcome: "positive", selfScore: 91 },
  { id: "LOG-003", decision: "Flagged Noah Davis fee payment anomaly", reasoning: "Payment pattern deviated from historical norm. Cross-referenced with parent communication log. Confidence: 78%. Could be legitimate one-time variation.", outcome: "correct", selfScore: 88 },
  { id: "LOG-004", decision: "Generated study plan for at-risk group", reasoning: "Synthesized performance data across 5 subjects. Applied spaced repetition principles. Confidence: 85%. Concern: May not account for individual learning styles.", outcome: "pending", selfScore: 79 },
];

const metaLearning = [
  { area: "Pattern Recognition", learned: "Temporal features improve prediction by 23% when weighted exponentially", improvement: "+18% accuracy" },
  { area: "Context Window", learned: "Longer context improves email tone matching but increases latency by 40%", improvement: "+12% relevance" },
  { area: "Risk Modeling", learned: "Ensemble of 3 models outperforms single model by 15% on edge cases", improvement: "+15% recall" },
  { area: "Response Generation", learned: "Adding student name in first sentence increases engagement by 31%", improvement: "+31% engagement" },
];

const cognitiveNodes = [
  { id: 1, label: "Perception", x: 20, y: 30, active: true, size: 40 },
  { id: 2, label: "Memory", x: 45, y: 15, active: true, size: 35 },
  { id: 3, label: "Reasoning", x: 70, y: 25, active: true, size: 45 },
  { id: 4, label: "Emotion", x: 30, y: 60, active: true, size: 30 },
  { id: 5, label: "Decision", x: 60, y: 55, active: true, size: 42 },
  { id: 6, label: "Language", x: 80, y: 60, active: true, size: 38 },
  { id: 7, label: "Meta-Self", x: 50, y: 80, active: false, size: 32 },
];

const stats = [
  { label: "Cognitive Load", value: "78%", icon: Brain, color: "bg-fin-purple/10 text-fin-purple" },
  { label: "Self-Awareness Score", value: "82/100", icon: Eye, color: "bg-report-blue/10 text-report-blue" },
  { label: "Meta-Cognition Rate", value: "1,247/day", icon: Sparkles, color: "bg-fin-orange/10 text-fin-orange" },
  { label: "Insight Generation", value: "34/day", icon: Lightbulb, color: "bg-semantic-success/10 text-semantic-success" },
];

export default function ConsciousnessPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("matrix");

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/consciousness" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Consciousness Lab"
          subtitle="Meta-cognition dashboard & self-awareness simulation"
          actions={
            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-fin-purple text-white rounded-lg text-xs font-medium">
              <Brain className="h-3.5 w-3.5" />
              Run Self-Scan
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
                  <div className="w-2 h-2 rounded-full bg-semantic-success animate-pulse" />
                </div>
                <div className="text-2xl font-medium text-ink">{stat.value}</div>
                <div className="text-xs text-ink-muted mt-1">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6 mb-6">
            {/* Cognitive State Monitor */}
            <div className="lg:col-span-2 bg-surface rounded-xl border border-hairline p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-medium text-ink">Cognitive State Monitor</h3>
                  <p className="text-xs text-ink-muted mt-1">Real-time brain visualization</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-semantic-success animate-pulse" />
                  <span className="text-xs text-semantic-success font-medium">Active</span>
                </div>
              </div>
              <div className="relative h-64 bg-canvas rounded-xl overflow-hidden">
                {/* Connection lines */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                  {cognitiveNodes.map((node, i) =>
                    cognitiveNodes.slice(i + 1).map((other) => (
                      <line
                        key={`${node.id}-${other.id}`}
                        x1={node.x}
                        y1={node.y}
                        x2={other.x}
                        y2={other.y}
                        stroke="var(--color-fin-purple)"
                        strokeWidth="0.3"
                        opacity="0.2"
                      />
                    ))
                  )}
                </svg>
                {/* Nodes */}
                {cognitiveNodes.map((node) => (
                  <motion.div
                    key={node.id}
                    className="absolute flex flex-col items-center"
                    style={{ left: `${node.x}%`, top: `${node.y}%`, transform: "translate(-50%, -50%)" }}
                    animate={node.active ? { scale: [1, 1.15, 1] } : {}}
                    transition={{ duration: 2, repeat: Infinity, delay: node.id * 0.3 }}
                  >
                    <div
                      className={`rounded-full flex items-center justify-center ${node.active ? "bg-fin-purple/20" : "bg-ink/10"}`}
                      style={{ width: node.size, height: node.size }}
                    >
                      <div
                        className={`rounded-full ${node.active ? "bg-fin-purple animate-pulse" : "bg-ink/30"}`}
                        style={{ width: node.size * 0.5, height: node.size * 0.5 }}
                      />
                    </div>
                    <span className="text-[9px] text-ink-muted mt-1 font-medium">{node.label}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Awareness Levels */}
            <div className="bg-surface rounded-xl border border-hairline p-6">
              <h3 className="font-medium text-ink mb-4">Awareness Levels</h3>
              <div className="relative">
                {awarenessLevels.map((level, i) => (
                  <div key={level.level} className="relative flex items-start gap-3 mb-6 last:mb-0">
                    {i < awarenessLevels.length - 1 && (
                      <div className="absolute left-4 top-8 w-0.5 h-full bg-hairline" />
                    )}
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 z-10 ${
                      level.active ? "bg-fin-purple text-white" : "bg-canvas text-ink-muted border border-hairline"
                    }`}>
                      <level.icon className="h-4 w-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-ink">{level.level}</div>
                      <div className="text-xs text-ink-muted">{level.description}</div>
                    </div>
                    {level.active && (
                      <div className="w-1.5 h-1.5 rounded-full bg-semantic-success animate-pulse mt-2" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-1 bg-surface rounded-xl border border-hairline p-1 mb-6 w-fit">
            {[
              { id: "matrix", label: "Self-Awareness Matrix" },
              { id: "thoughts", label: "Thought Stream" },
              { id: "introspection", label: "Introspection Logs" },
              { id: "meta", label: "Meta-Learning" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors ${
                  activeTab === tab.id ? "bg-fin-purple text-white" : "text-ink-muted hover:text-ink"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Self-Awareness Matrix */}
          {activeTab === "matrix" && (
            <div className="bg-surface rounded-xl border border-hairline p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-medium text-ink">Self-Awareness Matrix</h3>
                  <p className="text-xs text-ink-muted mt-1">Confidence levels across cognitive domains</p>
                </div>
                <button className="p-2 rounded-lg hover:bg-canvas text-ink-muted transition-colors">
                  <RefreshCw className="h-4 w-4" />
                </button>
              </div>
              <div className="space-y-4">
                {awarenessDomains.map((d) => (
                  <div key={d.domain}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-ink">{d.domain}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-ink-muted">{d.confidence}%</span>
                        {d.trend === "up" && <TrendingUp className="h-3 w-3 text-semantic-success" />}
                      </div>
                    </div>
                    <div className="w-full h-3 bg-canvas rounded-full overflow-hidden">
                      <motion.div
                        className={`h-full rounded-full ${d.color}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${d.confidence}%` }}
                        transition={{ duration: 1, delay: 0.1 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-4 border-t border-hairline grid grid-cols-3 gap-4">
                <div className="bg-canvas rounded-lg p-3 text-center">
                  <div className="text-xs text-ink-muted">Overall Score</div>
                  <div className="text-lg font-medium text-fin-purple">82/100</div>
                </div>
                <div className="bg-canvas rounded-lg p-3 text-center">
                  <div className="text-xs text-ink-muted">Confidence Gap</div>
                  <div className="text-lg font-medium text-ink">23%</div>
                </div>
                <div className="bg-canvas rounded-lg p-3 text-center">
                  <div className="text-xs text-ink-muted">Growth Rate</div>
                  <div className="text-lg font-medium text-semantic-success">+4.2%/wk</div>
                </div>
              </div>
            </div>
          )}

          {/* Thought Stream */}
          {activeTab === "thoughts" && (
            <div className="bg-surface rounded-xl border border-hairline">
              <div className="px-5 py-4 border-b border-hairline flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-fin-purple animate-pulse" />
                  <h3 className="font-medium text-ink">Live Thought Stream</h3>
                </div>
                <span className="text-xs text-ink-muted">{thoughtStream.length} recent thoughts</span>
              </div>
              <div className="divide-y divide-hairline/50">
                {thoughtStream.map((t) => (
                  <div key={t.id} className="px-5 py-4 hover:bg-canvas/50 transition-colors">
                    <div className="flex items-start gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        t.type === "meta" ? "bg-fin-purple/10" :
                        t.type === "reflective" ? "bg-report-blue/10" :
                        t.type === "insight" ? "bg-semantic-success/10" :
                        t.type === "predictive" ? "bg-fin-orange/10" :
                        "bg-canvas"
                      }`}>
                        {t.type === "meta" ? <Brain className="h-4 w-4 text-fin-purple" /> :
                         t.type === "reflective" ? <Eye className="h-4 w-4 text-report-blue" /> :
                         t.type === "insight" ? <Lightbulb className="h-4 w-4 text-semantic-success" /> :
                         t.type === "predictive" ? <TrendingUp className="h-4 w-4 text-fin-orange" /> :
                         <Activity className="h-4 w-4 text-ink-muted" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-medium capitalize ${
                            t.type === "meta" ? "bg-fin-purple/10 text-fin-purple" :
                            t.type === "reflective" ? "bg-report-blue/10 text-report-blue" :
                            t.type === "insight" ? "bg-semantic-success/10 text-semantic-success" :
                            t.type === "predictive" ? "bg-fin-orange/10 text-fin-orange" :
                            "bg-canvas text-ink-muted"
                          }`}>
                            {t.type}
                          </span>
                          <span className="text-[10px] text-ink-tertiary flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {t.timestamp}
                          </span>
                        </div>
                        <p className="text-sm text-ink leading-relaxed">{t.thought}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Introspection Logs */}
          {activeTab === "introspection" && (
            <div className="space-y-4">
              {introspectionLogs.map((log) => (
                <div key={log.id} className="bg-surface rounded-xl border border-hairline p-5">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${
                        log.outcome === "positive" || log.outcome === "correct" ? "bg-semantic-success" :
                        log.outcome === "pending" ? "bg-fin-orange animate-pulse" : "bg-semantic-error"
                      }`} />
                      <div>
                        <h3 className="text-sm font-medium text-ink">{log.decision}</h3>
                        <p className="text-xs text-ink-muted">{log.id}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                        log.outcome === "positive" || log.outcome === "correct" ? "bg-semantic-success/10 text-semantic-success" :
                        log.outcome === "pending" ? "bg-fin-orange/10 text-fin-orange" : "bg-semantic-error/10 text-semantic-error"
                      }`}>
                        {log.outcome}
                      </span>
                      <div className="text-right">
                        <div className="text-[10px] text-ink-muted">Self-Score</div>
                        <div className="text-sm font-medium text-fin-purple">{log.selfScore}/100</div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-canvas rounded-lg p-4">
                    <div className="text-[10px] text-ink-muted mb-1 font-medium">AI Reasoning</div>
                    <p className="text-sm text-ink leading-relaxed">{log.reasoning}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Meta-Learning */}
          {activeTab === "meta" && (
            <div className="bg-surface rounded-xl border border-hairline">
              <div className="px-5 py-4 border-b border-hairline">
                <div className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-fin-purple" />
                  <h3 className="font-medium text-ink">Meta-Learning Insights</h3>
                </div>
                <p className="text-xs text-ink-muted mt-1">How the AI learns about its own learning</p>
              </div>
              <div className="divide-y divide-hairline/50">
                {metaLearning.map((item) => (
                  <div key={item.area} className="px-5 py-4 hover:bg-canvas/50 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Target className="h-4 w-4 text-fin-purple" />
                        <span className="text-sm font-medium text-ink">{item.area}</span>
                      </div>
                      <span className="text-xs font-medium text-semantic-success">{item.improvement}</span>
                    </div>
                    <p className="text-xs text-ink-muted leading-relaxed pl-6">{item.learned}</p>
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
