"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  DashboardSidebar,
  DashboardHeader,
} from "@/components/layout/DashboardSidebar";
import {
  MessageSquare,
  Brain,
  Shield,
  Zap,
  Target,
  RefreshCw,
  Filter,
  Download,
  Activity,
  TrendingUp,
  Clock,
  GitBranch,
  Heart,
  AlertTriangle,
  CheckCircle,
  XCircle,
  ArrowLeftRight,
  Eye,
} from "lucide-react";

const activeDialogues = [
  {
    id: 1,
    moduleA: "Reasoner",
    moduleB: "Empathy",
    topic: "How to inform parent about declining grades",
    moduleAStance: "Present raw data: grades dropped 23% in 6 weeks. Factual, unembellished.",
    moduleBStance: "Soften the message with encouragement. Acknowledge the family's effort before discussing gaps.",
    status: "active",
    rounds: 7,
    consensus: 62,
    color: "bg-teal-500",
  },
  {
    id: 2,
    moduleA: "Speed",
    moduleB: "Accuracy",
    topic: "Real-time attendance anomaly detection",
    moduleAStance: "Flag immediately with 78% confidence. Delay risks missing intervention window.",
    moduleBStance: "Wait for 3 consecutive data points. Single-day anomalies are noise 40% of the time.",
    status: "active",
    rounds: 4,
    consensus: 45,
    color: "bg-cyan-500",
  },
  {
    id: 3,
    moduleA: "Safety",
    moduleB: "Helpfulness",
    topic: "Sharing sensitive student data with new teacher",
    moduleAStance: "Minimal data transfer. Only what's strictly necessary for classroom management.",
    moduleBStance: "Full context enables better teaching. Withhold nothing that could improve student outcomes.",
    status: "active",
    rounds: 11,
    consensus: 71,
    color: "bg-emerald-500",
  },
  {
    id: 4,
    moduleA: "Precision",
    moduleB: "Recall",
    topic: "At-risk student identification threshold",
    moduleAStance: "Raise threshold to 90% precision. False positives waste counselor time.",
    moduleBStance: "Lower threshold to catch more at-risk students. Missing one student is worse than extra work.",
    status: "active",
    rounds: 6,
    consensus: 58,
    color: "bg-teal-600",
  },
];

const dialogueHistory = [
  {
    id: "D-1042",
    modules: "Reasoner vs Creativity",
    topic: "Generating study plan format",
    resolution: "Hybrid approach: structured template with creative problem sets",
    winner: "compromise",
    rounds: 9,
    qualityGain: "+18%",
    resolvedAt: "2 hrs ago",
  },
  {
    id: "D-1041",
    modules: "Speed vs Thoroughness",
    topic: "Report generation depth",
    resolution: "Speed wins for routine reports; thoroughness for risk assessments",
    winner: "speed",
    rounds: 5,
    qualityGain: "+7%",
    resolvedAt: "4 hrs ago",
  },
  {
    id: "D-1040",
    modules: "Privacy vs Transparency",
    topic: "Sharing AI decision rationale with parents",
    resolution: "Tiered transparency: summary for parents, full reasoning for admin",
    winner: "compromise",
    rounds: 12,
    qualityGain: "+22%",
    resolvedAt: "6 hrs ago",
  },
  {
    id: "D-1039",
    modules: "Consistency vs Adaptability",
    topic: "Grading rubric flexibility",
    resolution: "Adaptive rubric with consistency anchors for cross-section comparison",
    winner: "compromise",
    rounds: 8,
    qualityGain: "+15%",
    resolvedAt: "1 day ago",
  },
  {
    id: "D-1038",
    modules: "Empathy vs Objectivity",
    topic: "Handling student grief-related performance drop",
    resolution: "Empathy-led initial response, objectivity in long-term tracking",
    winner: "empathy",
    rounds: 6,
    qualityGain: "+28%",
    resolvedAt: "1 day ago",
  },
];

const moduleCommunications = [
  { from: "Reasoner", to: "Empathy", message: "Attendance data suggests emotional distress. Need your sentiment analysis.", latency: "12ms", type: "query" },
  { from: "Empathy", to: "Reasoner", message: "Sentiment score: 0.23 (very low). Recommend gentle approach.", latency: "8ms", type: "response" },
  { from: "Safety", to: "All Modules", message: "Data access restricted for new staff member pending verification.", latency: "3ms", type: "broadcast" },
  { from: "Speed", to: "Accuracy", message: "Batch processing request: 847 attendance records. Accept simplified validation?", latency: "5ms", type: "negotiation" },
  { from: "Accuracy", to: "Speed", message: "Rejected. Maintain full validation. Accuracy threshold: 95%.", latency: "4ms", type: "rejection" },
  { from: "Creativity", to: "Reasoner", message: "Proposing alternative assessment format for Grade 11. Requesting logic review.", latency: "15ms", type: "proposal" },
];

const conflictResolutionLog = [
  {
    conflict: "Risk alert threshold disagreement",
    modules: ["Safety", "Helpfulness"],
    method: "Weighted voting with domain authority",
    outcome: "Safety gets 60% weight on risk alerts, Helpfulness 40%",
    timestamp: "15 min ago",
    satisfaction: 87,
  },
  {
    conflict: "Data retention policy dispute",
    modules: ["Privacy", "Memory"],
    method: "Ethics board override",
    outcome: "Privacy wins: sensitive data purged after 90 days regardless of memory value",
    timestamp: "1 hr ago",
    satisfaction: 92,
  },
  {
    conflict: "Response time vs quality",
    modules: ["Speed", "Precision"],
    method: "Context-dependent arbitration",
    outcome: "Speed priority for queries, Precision priority for assessments",
    timestamp: "3 hrs ago",
    satisfaction: 81,
  },
];

const debateQualityMetrics = [
  { metric: "Consensus Accuracy", value: 94.2, trend: "+2.1%", description: "How often resolved debates lead to correct decisions" },
  { metric: "Debate Depth Score", value: 8.7, trend: "+0.4", description: "Average rounds needed for quality resolution" },
  { metric: "Module Learning Rate", value: 73.8, trend: "+5.2%", description: "How much modules improve from debate outcomes" },
  { metric: "False Consensus Rate", value: 3.1, trend: "-0.8%", description: "Agreements that proved wrong in hindsight" },
];

const silentThoughts = [
  { id: 1, process: "Pre-computing attendance risk vectors for Monday morning", complexity: "high", estimatedTime: "4.2s", visible: false },
  { id: 2, process: "Rebalancing model weights based on yesterday's feedback loop", complexity: "medium", estimatedTime: "1.8s", visible: false },
  { id: 3, process: "Detecting subtle pattern: 3 students sharing identical lunch schedule AND grade decline", complexity: "high", estimatedTime: "6.1s", visible: false },
  { id: 4, process: "Calibrating empathy module after parent email tone shift detected", complexity: "low", estimatedTime: "0.3s", visible: false },
  { id: 5, process: "Optimizing query pipeline: batch 847 records in single forward pass", complexity: "medium", estimatedTime: "2.4s", visible: false },
  { id: 6, process: "Running what-if scenario: if attendance intervention deployed 1 week earlier", complexity: "high", estimatedTime: "8.7s", visible: false },
];

const stats = [
  { label: "Active Dialogues", value: "4", icon: MessageSquare, color: "bg-teal-500/10 text-teal-600" },
  { label: "Resolved Today", value: "67", icon: CheckCircle, color: "bg-cyan-500/10 text-cyan-600" },
  { label: "Module Harmony", value: "89.3/100", icon: Heart, color: "bg-emerald-500/10 text-emerald-600" },
  { label: "Conflict Rate", value: "2.1%", icon: AlertTriangle, color: "bg-teal-500/10 text-teal-700" },
  { label: "Decision Quality Gain", value: "+23%", icon: TrendingUp, color: "bg-cyan-500/10 text-cyan-700" },
  { label: "Silent Processes", value: "12,450/day", icon: Eye, color: "bg-emerald-500/10 text-emerald-700" },
];

export default function InnerDialoguePage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("active");

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/inner-dialogue" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Inner Dialogue"
          subtitle="Internal conversations between competing modules and reasoning streams"
          actions={
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-canvas border border-hairline rounded-lg text-xs text-ink-muted">
                <Filter className="h-3.5 w-3.5" />
                Filter
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-teal-600 text-white rounded-lg text-xs font-medium">
                <MessageSquare className="h-3.5 w-3.5" />
                New Dialogue
              </button>
            </div>
          }
        />

        <div className="p-6">
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-surface rounded-xl p-4 border border-hairline relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 via-transparent to-cyan-500/5 pointer-events-none" />
                <div className="relative">
                  <div className="flex items-center gap-2 mb-2">
                    <div className={`w-8 h-8 rounded-lg ${stat.color} flex items-center justify-center`}>
                      <stat.icon className="h-4 w-4" />
                    </div>
                    <span className="text-[10px] text-ink-muted uppercase tracking-wider">{stat.label}</span>
                  </div>
                  <div className="text-xl font-semibold text-ink">{stat.value}</div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-1 bg-surface rounded-xl border border-hairline p-1 mb-6 w-fit">
            {[
              { id: "active", label: "Active Dialogues" },
              { id: "history", label: "Dialogue History" },
              { id: "comms", label: "Module Comms" },
              { id: "conflicts", label: "Conflict Resolution" },
              { id: "quality", label: "Debate Quality" },
              { id: "confidence", label: "Decision Confidence" },
              { id: "harmony", label: "Module Harmony" },
              { id: "silent", label: "Silent Thoughts" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors ${
                  activeTab === tab.id ? "bg-teal-600 text-white" : "text-ink-muted hover:text-ink"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Active Dialogues */}
          {activeTab === "active" && (
            <div className="space-y-4">
              {activeDialogues.map((dialogue) => (
                <motion.div
                  key={dialogue.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-surface rounded-xl border border-hairline p-6 relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-teal-500/3 via-transparent to-cyan-500/3 pointer-events-none" />
                  <div className="relative">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
                        <div>
                          <h3 className="text-sm font-medium text-ink">{dialogue.topic}</h3>
                          <p className="text-[10px] text-ink-muted mt-0.5">Round {dialogue.rounds} &middot; Consensus: {dialogue.consensus}%</p>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-teal-500/10 text-teal-600">Active</span>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-canvas rounded-lg p-4 border-l-3 border-teal-500">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-6 h-6 rounded-full bg-teal-500/20 flex items-center justify-center">
                            <Brain className="h-3 w-3 text-teal-600" />
                          </div>
                          <span className="text-xs font-medium text-teal-600">{dialogue.moduleA}</span>
                        </div>
                        <p className="text-[11px] text-ink leading-relaxed">{dialogue.moduleAStance}</p>
                      </div>
                      <div className="bg-canvas rounded-lg p-4 border-l-3 border-cyan-500">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-6 h-6 rounded-full bg-cyan-500/20 flex items-center justify-center">
                            <Heart className="h-3 w-3 text-cyan-600" />
                          </div>
                          <span className="text-xs font-medium text-cyan-600">{dialogue.moduleB}</span>
                        </div>
                        <p className="text-[11px] text-ink leading-relaxed">{dialogue.moduleBStance}</p>
                      </div>
                    </div>
                    <div className="mt-4">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] text-ink-muted">Consensus Progress</span>
                        <span className="text-[10px] font-medium text-teal-600">{dialogue.consensus}%</span>
                      </div>
                      <div className="w-full h-2 bg-canvas rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${dialogue.consensus}%` }}
                          transition={{ duration: 1 }}
                          className="h-full bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Dialogue History */}
          {activeTab === "history" && (
            <div className="bg-surface rounded-xl border border-hairline">
              <div className="px-5 py-4 border-b border-hairline flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-teal-500" />
                  <h3 className="font-medium text-ink">Resolved Dialogues</h3>
                </div>
                <span className="text-[10px] text-ink-muted">{dialogueHistory.length} recent</span>
              </div>
              <div className="divide-y divide-hairline/50">
                {dialogueHistory.map((d) => (
                  <div key={d.id} className="px-5 py-4 hover:bg-canvas/50 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-medium text-ink">{d.modules}</span>
                        <span className={`px-1.5 py-0.5 rounded text-[9px] font-medium ${
                          d.winner === "compromise" ? "bg-teal-500/10 text-teal-600" :
                          d.winner === "speed" ? "bg-cyan-500/10 text-cyan-600" :
                          "bg-emerald-500/10 text-emerald-600"
                        }`}>
                          {d.winner}
                        </span>
                      </div>
                      <span className="text-[10px] text-ink-muted flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {d.resolvedAt}
                      </span>
                    </div>
                    <p className="text-xs text-ink mb-2">{d.topic}</p>
                    <div className="bg-canvas rounded-lg p-3 mb-2">
                      <p className="text-[10px] text-ink-muted leading-relaxed">{d.resolution}</p>
                    </div>
                    <div className="flex items-center justify-between text-[9px] text-ink-tertiary">
                      <span>{d.rounds} rounds</span>
                      <span className="text-semantic-success font-medium">{d.qualityGain} quality gain</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Module Communication */}
          {activeTab === "comms" && (
            <div className="bg-surface rounded-xl border border-hairline">
              <div className="px-5 py-4 border-b border-hairline flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ArrowLeftRight className="h-4 w-4 text-teal-500" />
                  <h3 className="font-medium text-ink">Module Communication Log</h3>
                </div>
                <div className="flex items-center gap-2 text-[10px] text-ink-muted">
                  <span>6 recent messages</span>
                  <span>&middot;</span>
                  <span>Avg latency: 7.8ms</span>
                </div>
              </div>
              <div className="divide-y divide-hairline/50">
                {moduleCommunications.map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="px-5 py-4 hover:bg-canvas/50 transition-colors"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-medium text-teal-600">{msg.from}</span>
                        <svg className="h-3 w-3 text-ink-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                        <span className="text-xs font-medium text-cyan-600">{msg.to}</span>
                      </div>
                      <span className={`px-1.5 py-0.5 rounded text-[9px] font-medium ${
                        msg.type === "query" ? "bg-teal-500/10 text-teal-600" :
                        msg.type === "response" ? "bg-cyan-500/10 text-cyan-600" :
                        msg.type === "broadcast" ? "bg-emerald-500/10 text-emerald-600" :
                        msg.type === "negotiation" ? "bg-fin-orange/10 text-fin-orange" :
                        "bg-semantic-error/10 text-semantic-error"
                      }`}>
                        {msg.type}
                      </span>
                      <span className="text-[10px] text-ink-tertiary ml-auto">{msg.latency}</span>
                    </div>
                    <p className="text-[11px] text-ink leading-relaxed pl-4 border-l-2 border-teal-500/20">{msg.message}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Conflict Resolution */}
          {activeTab === "conflicts" && (
            <div className="space-y-4">
              {conflictResolutionLog.map((conflict, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-surface rounded-xl border border-hairline p-5"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <AlertTriangle className="h-4 w-4 text-teal-500" />
                      <div>
                        <h3 className="text-sm font-medium text-ink">{conflict.conflict}</h3>
                        <p className="text-[10px] text-ink-muted mt-0.5">{conflict.modules.join(" vs ")}</p>
                      </div>
                    </div>
                    <span className="text-[10px] text-ink-muted flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {conflict.timestamp}
                    </span>
                  </div>
                  <div className="bg-canvas rounded-lg p-3 mb-3">
                    <div className="text-[10px] text-ink-muted mb-1 font-medium">Resolution Method</div>
                    <p className="text-xs text-ink">{conflict.method}</p>
                  </div>
                  <div className="bg-canvas rounded-lg p-3 mb-3">
                    <div className="text-[10px] text-ink-muted mb-1 font-medium">Outcome</div>
                    <p className="text-xs text-ink leading-relaxed">{conflict.outcome}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-ink-muted">Satisfaction Score</span>
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-1.5 bg-canvas rounded-full overflow-hidden">
                        <div className="h-full bg-teal-500 rounded-full" style={{ width: `${conflict.satisfaction}%` }} />
                      </div>
                      <span className="text-[10px] font-medium text-teal-600">{conflict.satisfaction}%</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Debate Quality */}
          {activeTab === "quality" && (
            <div className="bg-surface rounded-xl border border-hairline p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <Target className="h-4 w-4 text-teal-500" />
                  <h3 className="font-medium text-ink">Internal Debate Quality Metrics</h3>
                </div>
                <button className="p-2 rounded-lg hover:bg-canvas text-ink-muted transition-colors">
                  <RefreshCw className="h-4 w-4" />
                </button>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                {debateQualityMetrics.map((metric) => (
                  <div key={metric.metric} className="bg-canvas rounded-xl p-5">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-medium text-ink">{metric.metric}</span>
                      <span className="text-xs font-medium text-semantic-success">{metric.trend}</span>
                    </div>
                    <div className="text-3xl font-semibold text-teal-600 mb-2">{metric.value}{typeof metric.value === "number" && metric.value < 10 ? "" : metric.value > 50 ? "%" : ""}</div>
                    <p className="text-[10px] text-ink-muted leading-relaxed">{metric.description}</p>
                    <div className="mt-3 w-full h-2 bg-surface rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min(metric.value, 100)}%` }}
                        transition={{ duration: 1 }}
                        className="h-full bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Decision Confidence */}
          {activeTab === "confidence" && (
            <div className="bg-surface rounded-xl border border-hairline p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-teal-500" />
                  <h3 className="font-medium text-ink">Decision Confidence Improvement</h3>
                </div>
                <span className="text-[10px] text-ink-muted">Dialogues improve decision accuracy by +23%</span>
              </div>
              <div className="grid md:grid-cols-3 gap-4 mb-6">
                <div className="bg-canvas rounded-xl p-5 text-center">
                  <div className="text-[10px] text-ink-muted mb-1">Without Dialogue</div>
                  <div className="text-3xl font-semibold text-ink">71.2%</div>
                  <div className="text-[10px] text-ink-muted mt-1">Base confidence</div>
                </div>
                <div className="bg-canvas rounded-xl p-5 text-center">
                  <div className="text-[10px] text-ink-muted mb-1">After Dialogue</div>
                  <div className="text-3xl font-semibold text-teal-600">87.6%</div>
                  <div className="text-[10px] text-ink-muted mt-1">Post-debate confidence</div>
                </div>
                <div className="bg-canvas rounded-xl p-5 text-center">
                  <div className="text-[10px] text-ink-muted mb-1">Quality Gain</div>
                  <div className="text-3xl font-semibold text-semantic-success">+23%</div>
                  <div className="text-[10px] text-ink-muted mt-1">Average improvement</div>
                </div>
              </div>
              <div className="bg-canvas rounded-xl p-5">
                <h4 className="text-sm font-medium text-ink mb-4">Confidence Distribution</h4>
                <div className="space-y-3">
                  {[
                    { range: "90-100%", count: 342, color: "bg-teal-500" },
                    { range: "80-89%", count: 218, color: "bg-cyan-500" },
                    { range: "70-79%", count: 89, color: "bg-emerald-500" },
                    { range: "60-69%", count: 31, color: "bg-teal-300" },
                    { range: "<60%", count: 12, color: "bg-cyan-300" },
                  ].map((band) => (
                    <div key={band.range} className="flex items-center gap-3">
                      <span className="text-[10px] text-ink-muted w-16 text-right">{band.range}</span>
                      <div className="flex-1 h-4 bg-surface rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${(band.count / 342) * 100}%` }}
                          transition={{ duration: 1 }}
                          className={`h-full ${band.color} rounded-full`}
                        />
                      </div>
                      <span className="text-[10px] text-ink-muted w-12">{band.count}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Module Harmony */}
          {activeTab === "harmony" && (
            <div className="bg-surface rounded-xl border border-hairline p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <Heart className="h-4 w-4 text-teal-500" />
                  <h3 className="font-medium text-ink">Module Harmony Score</h3>
                </div>
                <span className="text-[10px] text-ink-muted">89.3/100 overall harmony</span>
              </div>
              <div className="relative h-64 bg-canvas rounded-xl overflow-hidden mb-6">
                {/* Yin-Yang inspired visualization */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative w-48 h-48">
                    <motion.div
                      className="absolute inset-0 rounded-full bg-gradient-to-br from-teal-500/40 to-teal-500/10"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      style={{ clipPath: "polygon(50% 0%, 100% 0%, 100% 50%, 50% 50%)" }}
                    />
                    <motion.div
                      className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-500/40 to-cyan-500/10"
                      animate={{ rotate: 180 }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      style={{ clipPath: "polygon(0% 50%, 50% 50%, 50% 100%, 0% 100%)" }}
                    />
                    <motion.div
                      className="absolute inset-0 rounded-full border-2 border-teal-500/30"
                      animate={{ rotate: -360 }}
                      transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                    />
                    <div className="absolute inset-8 rounded-full border border-cyan-500/20" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-2xl font-semibold text-teal-600">89.3</div>
                        <div className="text-[10px] text-ink-muted">Harmony</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  { pair: "Reasoner ↔ Empathy", score: 87, trend: "+3" },
                  { pair: "Speed ↔ Accuracy", score: 82, trend: "+1" },
                  { pair: "Safety ↔ Helpfulness", score: 91, trend: "+5" },
                  { pair: "Privacy ↔ Transparency", score: 78, trend: "-2" },
                  { pair: "Consistency ↔ Adaptability", score: 85, trend: "+4" },
                  { pair: "Creativity ↔ Precision", score: 80, trend: "+2" },
                ].map((pair) => (
                  <div key={pair.pair} className="bg-canvas rounded-lg p-3 flex items-center justify-between">
                    <span className="text-xs font-medium text-ink">{pair.pair}</span>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-surface rounded-full overflow-hidden">
                        <div className="h-full bg-teal-500 rounded-full" style={{ width: `${pair.score}%` }} />
                      </div>
                      <span className="text-[10px] font-medium text-teal-600 w-8 text-right">{pair.score}</span>
                      <span className={`text-[9px] font-medium ${pair.trend.startsWith("+") ? "text-semantic-success" : "text-semantic-error"}`}>
                        {pair.trend}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Silent Thoughts */}
          {activeTab === "silent" && (
            <div className="bg-surface rounded-xl border border-hairline">
              <div className="px-5 py-4 border-b border-hairline flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Eye className="h-4 w-4 text-teal-500" />
                  <h3 className="font-medium text-ink">Silent Internal Processes</h3>
                </div>
                <div className="flex items-center gap-2 text-[10px] text-ink-muted">
                  <div className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
                  <span>12,450/day hidden processes</span>
                </div>
              </div>
              <div className="divide-y divide-hairline/50">
                {silentThoughts.map((thought) => (
                  <motion.div
                    key={thought.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="px-5 py-4 hover:bg-canvas/50 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-teal-500/10 flex items-center justify-center">
                          <Eye className="h-3 w-3 text-teal-600" />
                        </div>
                        <span className="text-[10px] text-ink-muted font-medium uppercase tracking-wider">Hidden Process</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`px-1.5 py-0.5 rounded text-[9px] font-medium ${
                          thought.complexity === "high" ? "bg-teal-500/10 text-teal-600" :
                          thought.complexity === "medium" ? "bg-cyan-500/10 text-cyan-600" :
                          "bg-emerald-500/10 text-emerald-600"
                        }`}>
                          {thought.complexity}
                        </span>
                        <span className="text-[10px] text-ink-tertiary">{thought.estimatedTime}</span>
                      </div>
                    </div>
                    <p className="text-xs text-ink leading-relaxed pl-8">{thought.process}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
