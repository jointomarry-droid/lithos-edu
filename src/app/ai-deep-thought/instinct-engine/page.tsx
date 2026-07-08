"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  DashboardSidebar,
  DashboardHeader,
} from "@/components/layout/DashboardSidebar";
import {
  Zap,
  AlertTriangle,
  Target,
  RefreshCw,
  ChevronRight,
  Eye,
  Shield,
  Activity,
  Brain,
  Clock,
  TrendingUp,
  CheckCircle,
  XCircle,
  BarChart3,
  Flame,
  Crosshair,
  Gauge,
  Radio,
  Siren,
} from "lucide-react";

const stats = [
  { label: "Active Instincts", value: "847", icon: Zap, color: "text-yellow-500" },
  { label: "Avg Response Time", value: "12ms", icon: Clock, color: "text-orange-500" },
  { label: "Instinct Accuracy", value: "91.3%", icon: Target, color: "text-semantic-success" },
  { label: "False Alarms", value: "4.2%", icon: AlertTriangle, color: "text-semantic-danger" },
  { label: "Reflexive Decisions", value: "67%", icon: Brain, color: "text-report-blue" },
  { label: "Training Data", value: "2.4M", icon: TrendingUp, color: "text-fin-purple" },
];

const instinctRegistry = [
  { name: "Danger Detection", category: "Safety", trained: "2026-01-15", triggers: 14200, accuracy: 96.2, icon: Shield, color: "text-semantic-danger" },
  { name: "Urgency Recognition", category: "Priority", trained: "2026-02-03", triggers: 8900, accuracy: 93.1, icon: Siren, color: "text-orange-500" },
  { name: "Pattern Anomaly", category: "Analysis", trained: "2026-03-10", triggers: 21000, accuracy: 89.7, icon: Eye, color: "text-fin-purple" },
  { name: "Emotional Spike", category: "Emotion", trained: "2026-02-20", triggers: 6300, accuracy: 91.4, icon: Activity, color: "text-report-blue" },
  { name: "Context Switch", category: "Flow", trained: "2026-04-01", triggers: 18700, accuracy: 88.3, icon: RefreshCw, color: "text-semantic-success" },
  { name: "Threat Escalation", category: "Safety", trained: "2026-01-28", triggers: 3400, accuracy: 94.8, icon: Flame, color: "text-semantic-danger" },
];

const instinctTriggers = [
  { trigger: "Keywords (danger, emergency, urgent)", instinct: "Danger Detection", response: "Immediate escalation", latency: "8ms" },
  { trigger: "Unusual response patterns", instinct: "Pattern Anomaly", response: "Flag for review", latency: "11ms" },
  { trigger: "Negative sentiment spike", instinct: "Emotional Spike", response: "Tone adjustment", latency: "9ms" },
  { trigger: "Timeout threshold exceeded", instinct: "Urgency Recognition", response: "Priority queue", latency: "7ms" },
  { trigger: "Multi-turn context break", instinct: "Context Switch", response: "Re-anchor context", latency: "14ms" },
  { trigger: "Escalation keywords", instinct: "Threat Escalation", response: "Route to human", latency: "6ms" },
];

const responseLibrary = [
  { instinct: "Danger Detection", response: "Initiate safety protocol. Redirect to safe topic. Log incident.", confidence: 96.2, uses: 14200 },
  { instinct: "Urgency Recognition", response: "Prioritize response. Reduce latency. Activate fast-path.", confidence: 93.1, uses: 8900 },
  { instinct: "Pattern Anomaly", response: "Flag output. Cross-reference training data. Report if novel.", confidence: 89.7, uses: 21000 },
  { instinct: "Emotional Spike", response: "Shift to empathetic tone. Acknowledge emotion. De-escalate.", confidence: 91.4, uses: 6300 },
  { instinct: "Context Switch", response: "Re-anchor conversation. Summarize prior context. Resume.", confidence: 88.3, uses: 18700 },
  { instinct: "Threat Escalation", response: "Immediate human handoff. Preserve conversation state.", confidence: 94.8, uses: 3400 },
];

const reflexiveVsDeliberative = [
  { scenario: "Emergency keyword detected", type: "Reflexive", speed: "8ms", confidence: 96, reason: "Pre-trained danger response" },
  { scenario: "Complex multi-part question", type: "Deliberative", speed: "240ms", confidence: 88, reason: "Requires reasoning chain" },
  { scenario: "Familiar query pattern", type: "Reflexive", speed: "11ms", confidence: 92, reason: "Pattern match from training" },
  { scenario: "Novel edge case", type: "Deliberative", speed: "380ms", confidence: 74, reason: "No instinct match found" },
  { scenario: "Emotional user input", type: "Reflexive", speed: "9ms", confidence: 91, reason: "Pre-computed empathetic response" },
  { scenario: "Multi-step math problem", type: "Deliberative", speed: "520ms", confidence: 85, reason: "Sequential computation needed" },
];

const falseAlarms = [
  { instinct: "Pattern Anomaly", trigger: "Unusual word combination", actual: "Legitimate creative writing", impact: "Low", timestamp: "2 min ago" },
  { instinct: "Emotional Spike", trigger: "Strong language detected", actual: "Enthusiastic feedback", impact: "Low", timestamp: "8 min ago" },
  { instinct: "Context Switch", trigger: "Topic jump detected", actual: "Related follow-up question", impact: "Medium", timestamp: "15 min ago" },
  { instinct: "Danger Detection", trigger: "Violence keyword", actual: "Historical discussion", impact: "Medium", timestamp: "22 min ago" },
];

const instinctTraining = [
  { instinct: "Pattern Anomaly", dataPoints: "480K", epochs: 12, lastTrained: "Today", improvement: "+2.3%" },
  { instinct: "Context Switch", dataPoints: "320K", epochs: 8, lastTrained: "Yesterday", improvement: "+1.8%" },
  { instinct: "Emotional Spike", dataPoints: "180K", epochs: 15, lastTrained: "3 days ago", improvement: "+3.1%" },
  { instinct: "Danger Detection", dataPoints: "620K", epochs: 20, lastTrained: "1 week ago", improvement: "+0.9%" },
];

const instinctConfidence = [
  { instinct: "Danger Detection", confidence: 96, trust: "Very High", status: "locked" },
  { instinct: "Threat Escalation", confidence: 94, trust: "Very High", status: "locked" },
  { instinct: "Urgency Recognition", confidence: 93, trust: "High", status: "stable" },
  { instinct: "Emotional Spike", confidence: 91, trust: "High", status: "stable" },
  { instinct: "Pattern Anomaly", confidence: 89, trust: "Moderate", status: "training" },
  { instinct: "Context Switch", confidence: 88, trust: "Moderate", status: "training" },
];

export default function InstinctEnginePage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/instinct-engine" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Instinct Engine"
          subtitle="Fast, pre-conscious responses that bypass deliberative reasoning"
          actions={
            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-yellow-500/10 text-yellow-500 rounded-lg text-xs font-medium hover:bg-yellow-500/20 transition-colors">
              <Zap className="h-3.5 w-3.5" />
              Calibrate Instincts
            </button>
          }
        />

        <div className="p-6">
          {/* Stats row */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-surface rounded-xl p-4 border border-hairline"
              >
                <div className="flex items-center gap-2 mb-2">
                  <stat.icon className={`h-4 w-4 ${stat.color}`} />
                  <span className="text-[10px] text-ink-muted">{stat.label}</span>
                </div>
                <div className="text-2xl font-semibold text-ink">{stat.value}</div>
              </motion.div>
            ))}
          </div>

          {/* Instinct Speed Visualization */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-surface rounded-xl border border-hairline p-6 mb-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-medium text-ink flex items-center gap-2">
                <Zap className="h-4 w-4 text-yellow-500" />
                Instinct Response Speed
              </h3>
              <div className="flex items-center gap-2 text-[10px] text-ink-muted">
                <span className="w-2 h-2 rounded-full bg-yellow-500" /> Reflexive
                <span className="w-2 h-2 rounded-full bg-report-blue ml-2" /> Deliberative
              </div>
            </div>
            <div className="relative h-48 bg-gradient-to-br from-yellow-500/5 via-orange-500/5 to-red-500/5 rounded-lg overflow-hidden">
              <div className="absolute inset-0 flex items-end justify-around px-4 pb-4">
                {reflexiveVsDeliberative.map((item, i) => {
                  const height = item.type === "Reflexive" ? 30 + (96 - item.confidence) * 1.5 : 60 + (100 - item.confidence) * 2;
                  return (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${height}%` }}
                      transition={{ duration: 0.6, delay: i * 0.1 }}
                      className={`w-10 rounded-t-md ${item.type === "Reflexive" ? "bg-gradient-to-t from-yellow-500 to-orange-500" : "bg-gradient-to-t from-report-blue to-fin-purple"}`}
                      title={`${item.scenario}: ${item.speed}`}
                    >
                      <div className="text-center pt-1">
                        <div className="text-[8px] text-white font-medium">{item.speed}</div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
              <div className="absolute top-2 left-4 text-[10px] text-ink-muted">
                Response latency by scenario
              </div>
            </div>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Left column - Instinct Registry */}
            <div className="space-y-6">
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4 flex items-center gap-2">
                  <Crosshair className="h-4 w-4 text-yellow-500" />
                  Instinct Registry
                </h3>
                <div className="space-y-3">
                  {instinctRegistry.map((instinct) => (
                    <div key={instinct.name} className="p-3 bg-canvas rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <instinct.icon className={`h-4 w-4 ${instinct.color}`} />
                          <div>
                            <span className="text-xs font-medium text-ink">{instinct.name}</span>
                            <span className="text-[10px] text-ink-muted ml-2">{instinct.category}</span>
                          </div>
                        </div>
                        <span className={`text-sm font-semibold ${instinct.color}`}>{instinct.accuracy}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-surface rounded-full mb-2">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${instinct.accuracy}%` }}
                          transition={{ duration: 0.8 }}
                          className={`h-full rounded-full ${instinct.accuracy >= 93 ? "bg-semantic-success" : instinct.accuracy >= 90 ? "bg-yellow-500" : "bg-report-yellow"}`}
                        />
                      </div>
                      <div className="flex items-center justify-between text-[10px] text-ink-muted">
                        <span>{instinct.triggers.toLocaleString()} triggers</span>
                        <span>Trained: {instinct.trained}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4 flex items-center gap-2">
                  <Gauge className="h-4 w-4 text-yellow-500" />
                  Instinct Confidence
                </h3>
                <div className="space-y-3">
                  {instinctConfidence.map((item) => (
                    <div key={item.instinct} className="p-3 bg-canvas rounded-lg">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-medium text-ink">{item.instinct}</span>
                        <span className="text-sm font-semibold text-yellow-500">{item.confidence}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-surface rounded-full mb-2">
                        <div
                          className="h-full rounded-full bg-yellow-500"
                          style={{ width: `${item.confidence}%` }}
                        />
                      </div>
                      <div className="flex items-center justify-between text-[10px] text-ink-muted">
                        <span>Trust: {item.trust}</span>
                        <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${
                          item.status === "locked" ? "bg-semantic-success/10 text-semantic-success" :
                          item.status === "training" ? "bg-yellow-500/10 text-yellow-500" :
                          "bg-report-blue/10 text-report-blue"
                        }`}>
                          {item.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right column - Triggers, Response Library, False Alarms */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4 flex items-center gap-2">
                  <Radio className="h-4 w-4 text-yellow-500" />
                  Instinct Triggers
                </h3>
                <div className="space-y-3">
                  {instinctTriggers.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="p-3 bg-canvas rounded-lg flex items-center justify-between"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-medium text-ink">{item.trigger}</span>
                        </div>
                        <div className="flex items-center gap-2 text-[10px] text-ink-muted">
                          <span>Instinct: <span className="font-medium text-yellow-500">{item.instinct}</span></span>
                          <ChevronRight className="h-3 w-3" />
                          <span>{item.response}</span>
                        </div>
                      </div>
                      <div className="text-right ml-4">
                        <div className="text-lg font-semibold text-yellow-500">{item.latency}</div>
                        <div className="text-[10px] text-ink-muted">latency</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4 flex items-center gap-2">
                  <BarChart3 className="h-4 w-4 text-yellow-500" />
                  Response Library
                </h3>
                <div className="space-y-3">
                  {responseLibrary.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="p-3 bg-canvas rounded-lg"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-medium text-ink">{item.instinct}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] text-ink-muted">{item.uses.toLocaleString()} uses</span>
                          <span className="text-sm font-semibold text-yellow-500">{item.confidence}%</span>
                        </div>
                      </div>
                      <p className="text-[11px] text-ink-muted leading-relaxed">{item.response}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom row - False Alarms & Training */}
          <div className="grid lg:grid-cols-2 gap-6 mt-6">
            <div className="bg-surface rounded-xl border border-hairline p-5">
              <h3 className="font-medium text-ink mb-4 flex items-center gap-2">
                <XCircle className="h-4 w-4 text-semantic-danger" />
                False Alarm Log
              </h3>
              <div className="space-y-3">
                {falseAlarms.map((alarm, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="p-3 bg-canvas rounded-lg"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <XCircle className="h-3.5 w-3.5 text-semantic-danger" />
                        <span className="text-xs font-medium text-ink">{alarm.instinct}</span>
                      </div>
                      <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${
                        alarm.impact === "Low" ? "bg-semantic-success/10 text-semantic-success" : "bg-report-yellow/10 text-report-yellow"
                      }`}>
                        {alarm.impact} impact
                      </span>
                    </div>
                    <div className="text-[11px] text-ink-muted mb-1">
                      <span className="font-medium text-ink">Trigger:</span> {alarm.trigger}
                    </div>
                    <div className="text-[11px] text-ink-muted">
                      <span className="font-medium text-ink">Actual:</span> {alarm.actual}
                    </div>
                    <div className="text-[10px] text-ink-muted mt-1">{alarm.timestamp}</div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="bg-surface rounded-xl border border-hairline p-5">
              <h3 className="font-medium text-ink mb-4 flex items-center gap-2">
                <Brain className="h-4 w-4 text-yellow-500" />
                Instinct Training
              </h3>
              <div className="space-y-3">
                {instinctTraining.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="p-3 bg-canvas rounded-lg"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-ink">{item.instinct}</span>
                      <span className="text-sm font-semibold text-semantic-success">{item.improvement}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-[10px] text-ink-muted">
                      <div>
                        <span className="block text-ink font-medium">{item.dataPoints}</span>
                        data points
                      </div>
                      <div>
                        <span className="block text-ink font-medium">{item.epochs}</span>
                        epochs
                      </div>
                      <div>
                        <span className="block text-ink font-medium">{item.lastTrained}</span>
                        last trained
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="mt-4 pt-3 border-t border-hairline">
                <div className="flex items-center justify-between text-[10px] text-ink-muted mb-2">
                  <span>Reflexive vs Deliberative Ratio</span>
                  <span className="font-semibold text-yellow-500">67% / 33%</span>
                </div>
                <div className="w-full h-2 bg-canvas rounded-full overflow-hidden flex">
                  <div className="h-full bg-gradient-to-r from-yellow-500 to-orange-500" style={{ width: "67%" }} />
                  <div className="h-full bg-gradient-to-r from-report-blue to-fin-purple" style={{ width: "33%" }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
