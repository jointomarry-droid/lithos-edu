"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  DashboardSidebar,
  DashboardHeader,
} from "@/components/layout/DashboardSidebar";
import {
  Moon,
  Play,
  Pause,
  CheckCircle,
  Clock,
  Sparkles,
  Brain,
  Eye,
  TrendingUp,
  AlertTriangle,
  RefreshCw,
  Zap,
  Activity,
  BarChart3,
  Filter,
  Download,
  Star,
  ArrowRight,
  Circle,
  GitBranch,
  Lightbulb,
  Target,
  Shield,
} from "lucide-react";

const activeDreams = [
  { id: 1, name: "Q4 Performance Pattern Synthesis", type: "Pattern Synthesis", progress: 72, nodesProcessed: 18420, totalNodes: 25000, started: "14 min ago", eta: "5 min", priority: "high" },
  { id: 2, name: "Cross-Grade Learning Anomaly Detection", type: "Anomaly Detection", progress: 45, nodesProcessed: 6800, totalNodes: 15000, started: "8 min ago", eta: "11 min", priority: "medium" },
  { id: 3, name: "Parent-Student Communication Bridging", type: "Knowledge Bridging", progress: 91, nodesProcessed: 4550, totalNodes: 5000, started: "22 min ago", eta: "2 min", priority: "low" },
];

const dreamOutputs = [
  { id: 1, title: "Attendance-Performance Correlation Discovery", type: "Pattern Discovery", quality: 94, description: "Identified that students with >15% Friday absence rate score 23% lower on Monday assessments", impact: "high", generatedAt: "12 min ago" },
  { id: 2, title: "Fee Payment Behavioral Cluster", type: "Pattern Discovery", quality: 87, description: "3 distinct parent payment behavior patterns identified, enabling targeted communication strategies", impact: "medium", generatedAt: "45 min ago" },
  { id: 3, title: "Grading Anomaly: Science Department", type: "Anomaly Suggestion", quality: 91, description: "Unusual grade distribution detected in Grade 11 Science — potential rubric inconsistency flagged", impact: "high", generatedAt: "1 hour ago" },
  { id: 4, title: "Teacher Workload Optimization Path", type: "Optimization Idea", quality: 82, description: "Suggested schedule redistribution could reduce Mr. Chen's overload by 34% without student impact", impact: "medium", generatedAt: "2 hours ago" },
  { id: 5, title: "Predictive At-Risk Student Model v2", type: "Predictive Insight", quality: 96, description: "New model identifies at-risk students 3 weeks earlier than previous version using attendance + grade velocity", impact: "high", generatedAt: "3 hours ago" },
];

const dreamTypes = [
  { type: "Pattern Synthesis", icon: GitBranch, description: "Discover hidden correlations across data domains", count: 487, avgQuality: 89, color: "bg-purple-500/10 text-purple-500" },
  { type: "Anomaly Detection", icon: AlertTriangle, description: "Flag unusual patterns and outliers in real-time", count: 312, avgQuality: 91, color: "bg-indigo-500/10 text-indigo-500" },
  { type: "Knowledge Bridging", icon: Lightbulb, description: "Connect disparate knowledge fragments into insights", count: 256, avgQuality: 85, color: "bg-violet-500/10 text-violet-500" },
  { type: "Predictive Modeling", icon: Target, description: "Generate forward-looking predictions and forecasts", count: 134, avgQuality: 93, color: "bg-indigo-400/10 text-indigo-400" },
  { type: "Creative Synthesis", icon: Sparkles, description: "Generate novel solutions and creative approaches", count: 58, avgQuality: 78, color: "bg-purple-400/10 text-purple-400" },
];

const dreamHistory = [
  { id: 1, name: "Morning Consolidation Batch", type: "Pattern Synthesis", duration: "12 min", insights: 8, quality: 92, completedAt: "6:00 AM", status: "completed" },
  { id: 2, name: "Anomaly Sweep: Financial Data", type: "Anomaly Detection", duration: "8 min", insights: 3, quality: 88, completedAt: "3:30 AM", status: "completed" },
  { id: 3, name: "Knowledge Graph Enrichment", type: "Knowledge Bridging", duration: "15 min", insights: 5, quality: 94, completedAt: "12:00 AM", status: "completed" },
  { id: 4, name: "Student Risk Recalibration", type: "Predictive Modeling", duration: "18 min", insights: 4, quality: 91, completedAt: "Yesterday 9 PM", status: "completed" },
  { id: 5, name: "Creative Problem Solving Session", type: "Creative Synthesis", duration: "22 min", insights: 6, quality: 85, completedAt: "Yesterday 6 PM", status: "completed" },
  { id: 6, name: "Overnight Full Sync", type: "Pattern Synthesis", duration: "45 min", insights: 12, quality: 93, completedAt: "Yesterday 12 AM", status: "completed" },
];

const dreamSchedule = [
  { time: "12:00 AM", type: "Full Sync", status: "active", frequency: "Daily" },
  { time: "3:00 AM", type: "Anomaly Sweep", status: "active", frequency: "Daily" },
  { time: "6:00 AM", type: "Pattern Synthesis", status: "active", frequency: "Daily" },
  { time: "12:00 PM", type: "Quick Consolidation", status: "paused", frequency: "Every 6h" },
  { time: "6:00 PM", type: "Knowledge Bridging", status: "active", frequency: "Daily" },
  { time: "9:00 PM", type: "Risk Recalibration", status: "active", frequency: "Weekly" },
];

const stats = [
  { label: "Dreams Completed", value: "1,247", icon: Moon, color: "text-purple-500" },
  { label: "Insights Generated", value: "3,891", icon: Lightbulb, color: "text-indigo-500" },
  { label: "High-Value Insights", value: "342", icon: Star, color: "text-semantic-success" },
  { label: "Avg Dream Duration", value: "12 min", icon: Clock, color: "text-violet-500" },
  { label: "Dream Uptime", value: "94.2%", icon: Activity, color: "text-semantic-success" },
];

const insightQualityBreakdown = [
  { range: "90-100 (Excellent)", count: 342, percent: 38, color: "bg-purple-500" },
  { range: "80-89 (Good)", count: 412, percent: 34, color: "bg-indigo-500" },
  { range: "70-79 (Moderate)", count: 189, percent: 18, color: "bg-violet-400" },
  { range: "Below 70 (Low)", count: 59, percent: 10, color: "bg-ink-tertiary" },
];

export default function DreamEnginePage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/dream-engine" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Dream Engine"
          subtitle="Offline/background processing for insight generation and memory consolidation"
          actions={
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-canvas border border-hairline rounded-lg text-xs text-ink-muted">
                <Moon className="h-3.5 w-3.5" />
                Sleep Mode
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-purple-600 text-white rounded-lg text-xs font-medium">
                <Play className="h-3.5 w-3.5" />
                Start Dream Session
              </button>
            </div>
          }
        />

        <div className="p-6">
          {/* Stats row */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-6">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-surface rounded-xl border border-hairline p-4">
                <div className="flex items-center gap-2 mb-2">
                  <stat.icon className={`h-4 w-4 ${stat.color}`} />
                  <span className="text-[10px] text-ink-muted uppercase tracking-wider">{stat.label}</span>
                </div>
                <div className="text-xl font-semibold text-ink">{stat.value}</div>
              </div>
            ))}
          </div>

          {/* Active Dreams */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-medium text-ink">Active Dreams</h3>
              <div className="flex items-center gap-2 text-[10px] text-ink-muted">
                <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
                <span>{activeDreams.length} dreams in progress</span>
              </div>
            </div>
            <div className="grid lg:grid-cols-3 gap-4">
              {activeDreams.map((dream) => (
                <motion.div
                  key={dream.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="bg-surface rounded-xl border border-hairline p-5 relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 via-indigo-500 to-violet-500 opacity-60" />
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-medium text-purple-600">{dream.type}</span>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${
                      dream.priority === "high" ? "bg-semantic-error/10 text-semantic-error" :
                      dream.priority === "medium" ? "bg-fin-orange/10 text-fin-orange" :
                      "bg-ink-tertiary/10 text-ink-tertiary"
                    }`}>
                      {dream.priority}
                    </span>
                  </div>
                  <h4 className="text-sm font-medium text-ink mb-3">{dream.name}</h4>
                  <div className="mb-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-ink-muted">Progress</span>
                      <span className="text-xs font-medium text-ink">{dream.progress}%</span>
                    </div>
                    <div className="w-full h-2 bg-canvas rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${dream.progress}%` }}
                        transition={{ duration: 1.5 }}
                        className="h-full rounded-full bg-gradient-to-r from-purple-500 to-indigo-500"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-[10px] text-ink-muted">
                    <span>Nodes: {dream.nodesProcessed.toLocaleString()}/{dream.totalNodes.toLocaleString()}</span>
                    <span>ETA: {dream.eta}</span>
                    <span>Started: {dream.started}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6 mb-6">
            {/* Dream Outputs */}
            <div className="lg:col-span-2 bg-surface rounded-xl border border-hairline p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium text-ink">Dream Outputs</h3>
                <button className="text-xs text-purple-600 hover:underline">View All</button>
              </div>
              <div className="space-y-3">
                {dreamOutputs.map((output) => (
                  <motion.div
                    key={output.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4 }}
                    className="p-4 bg-canvas rounded-lg border-l-3 border-purple-500/40 hover:bg-surface transition-colors"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${
                          output.type === "Pattern Discovery" ? "bg-purple-500/10 text-purple-500" :
                          output.type === "Anomaly Suggestion" ? "bg-indigo-500/10 text-indigo-500" :
                          output.type === "Optimization Idea" ? "bg-violet-500/10 text-violet-500" :
                          "bg-purple-400/10 text-purple-400"
                        }`}>
                          {output.type}
                        </span>
                        <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${
                          output.impact === "high" ? "bg-semantic-success/10 text-semantic-success" :
                          "bg-fin-orange/10 text-fin-orange"
                        }`}>
                          {output.impact} impact
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 text-purple-500" />
                        <span className="text-xs font-medium text-ink">{output.quality}</span>
                      </div>
                    </div>
                    <h4 className="text-sm font-medium text-ink mb-1">{output.title}</h4>
                    <p className="text-xs text-ink-muted leading-relaxed mb-2">{output.description}</p>
                    <div className="text-[10px] text-ink-tertiary">{output.generatedAt}</div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Dream Types & Quality */}
            <div className="space-y-6">
              {/* Dream Types */}
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4">Dream Types</h3>
                <div className="space-y-2.5">
                  {dreamTypes.map((dt) => (
                    <div key={dt.type} className="flex items-center gap-3 p-2.5 bg-canvas rounded-lg">
                      <div className={`w-8 h-8 rounded-lg ${dt.color} flex items-center justify-center flex-shrink-0`}>
                        <dt.icon className="h-4 w-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-medium text-ink">{dt.type}</span>
                          <span className="text-[10px] text-ink-muted">{dt.count}</span>
                        </div>
                        <div className="text-[10px] text-ink-muted mt-0.5">{dt.description}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Insight Quality */}
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4">Insight Quality Scores</h3>
                <div className="space-y-3">
                  {insightQualityBreakdown.map((item) => (
                    <div key={item.range}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] text-ink-muted">{item.range}</span>
                        <span className="text-[10px] font-medium text-ink">{item.count}</span>
                      </div>
                      <div className="w-full h-2 bg-canvas rounded-full">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${item.percent}%` }}
                          transition={{ duration: 0.8 }}
                          className={`h-full rounded-full ${item.color}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-3 border-t border-hairline text-center">
                  <div className="text-2xl font-bold text-ink">88.4</div>
                  <div className="text-[10px] text-ink-muted">Average Quality Score</div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Dream Scheduler */}
            <div className="bg-surface rounded-xl border border-hairline p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium text-ink">Dream Scheduler</h3>
                <button className="text-xs text-purple-600 hover:underline">Edit Schedule</button>
              </div>
              <div className="space-y-2">
                {dreamSchedule.map((sched, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-canvas rounded-lg">
                    <div className={`w-2 h-2 rounded-full ${
                      sched.status === "active" ? "bg-semantic-success" : "bg-ink-tertiary"
                    }`} />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-ink">{sched.type}</span>
                        <span className="text-[10px] text-ink-muted">{sched.frequency}</span>
                      </div>
                      <div className="text-[10px] text-ink-muted mt-0.5">Runs at {sched.time}</div>
                    </div>
                    <button className={`px-2 py-1 rounded text-[10px] font-medium ${
                      sched.status === "active"
                        ? "bg-semantic-success/10 text-semantic-success"
                        : "bg-ink-tertiary/10 text-ink-tertiary"
                    }`}>
                      {sched.status}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Dream History */}
            <div className="bg-surface rounded-xl border border-hairline p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium text-ink">Dream History</h3>
                <button className="flex items-center gap-1.5 px-3 py-1.5 bg-canvas border border-hairline rounded-lg text-xs text-ink-muted">
                  <Download className="h-3.5 w-3.5" />
                  Export
                </button>
              </div>
              <div className="space-y-2.5">
                {dreamHistory.map((dream) => (
                  <div key={dream.id} className="flex items-center gap-3 p-3 bg-canvas rounded-lg hover:bg-surface transition-colors">
                    <CheckCircle className="h-4 w-4 text-semantic-success flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-ink truncate mr-2">{dream.name}</span>
                        <span className="text-xs font-medium text-purple-500">{dream.quality}</span>
                      </div>
                      <div className="flex items-center gap-2 text-[10px] text-ink-muted mt-0.5">
                        <span>{dream.type}</span>
                        <span>&middot;</span>
                        <span>{dream.duration}</span>
                        <span>&middot;</span>
                        <span>{dream.insights} insights</span>
                        <span>&middot;</span>
                        <span>{dream.completedAt}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
