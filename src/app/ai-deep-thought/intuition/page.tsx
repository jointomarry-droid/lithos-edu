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
  Zap,
  Target,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  XCircle,
  GitMerge,
  Network,
  Search,
  Shield,
  Users,
  BookOpen,
  GraduationCap,
  BarChart3,
  Filter,
  RefreshCw,
  ChevronRight,
  Activity,
  Layers,
} from "lucide-react";

const stats = [
  { label: "Patterns Recognized", value: "1,847", icon: Network, color: "text-fin-orange" },
  { label: "Intuition Accuracy", value: "87.3%", icon: Target, color: "text-semantic-success" },
  { label: "Active Patterns", value: "423", icon: Layers, color: "text-report-blue" },
  { label: "Predictions Made", value: "12,450", icon: TrendingUp, color: "text-fin-purple" },
  { label: "False Positive Rate", value: "4.2%", icon: AlertTriangle, color: "text-report-yellow" },
  { label: "New Patterns", value: "12 this week", icon: Zap, color: "text-semantic-success" },
];

const intuitionPatterns = [
  {
    id: "PAT-001",
    name: "Student At-Risk Detection",
    category: "Academic",
    confidence: 94,
    triggers: 287,
    accuracy: 91.2,
    lastFired: "12 min ago",
    status: "active",
    connections: ["Attendance", "Grades", "Behavior"],
  },
  {
    id: "PAT-002",
    name: "Parent Concern Escalation",
    category: "Social",
    confidence: 88,
    triggers: 156,
    accuracy: 85.7,
    lastFired: "45 min ago",
    status: "active",
    connections: ["Communication", "Sentiment", "History"],
  },
  {
    id: "PAT-003",
    name: "Teacher Burnout Warning",
    category: "Behavioral",
    confidence: 82,
    triggers: 89,
    accuracy: 79.3,
    lastFired: "2 hrs ago",
    status: "active",
    connections: ["Workload", "Grades", "Schedule"],
  },
  {
    id: "PAT-004",
    name: "Enrollment Trend Shift",
    category: "Administrative",
    confidence: 76,
    triggers: 34,
    accuracy: 72.1,
    lastFired: "1 day ago",
    status: "monitoring",
    connections: ["Applications", "Demographics", "Finance"],
  },
  {
    id: "PAT-005",
    name: "Peer Influence Network",
    category: "Social",
    confidence: 91,
    triggers: 203,
    accuracy: 88.4,
    lastFired: "30 min ago",
    status: "active",
    connections: ["Social", "Grades", "Behavior"],
  },
  {
    id: "PAT-006",
    name: "Curriculum Gap Identification",
    category: "Academic",
    confidence: 85,
    triggers: 112,
    accuracy: 82.6,
    lastFired: "3 hrs ago",
    status: "active",
    connections: ["Grades", "Standards", "Feedback"],
  },
];

const patternLibrary = [
  { category: "Academic", count: 156, icon: BookOpen, color: "bg-report-blue/10 text-report-blue" },
  { category: "Behavioral", count: 98, icon: Users, color: "bg-fin-purple/10 text-fin-purple" },
  { category: "Administrative", count: 72, icon: GraduationCap, color: "bg-semantic-success/10 text-semantic-success" },
  { category: "Social", count: 97, icon: Network, color: "bg-fin-orange/10 text-fin-orange" },
];

const predictiveInsights = [
  {
    prediction: "Grade 10B attendance will drop below 85% next week",
    confidence: 87,
    patternSource: "Student At-Risk Detection",
    timeHorizon: "7 days",
    impact: "High",
  },
  {
    prediction: "3 parents likely to escalate concerns about science fair",
    confidence: 73,
    patternSource: "Parent Concern Escalation",
    timeHorizon: "3 days",
    impact: "Medium",
  },
  {
    prediction: "2 teachers showing early burnout indicators",
    confidence: 68,
    patternSource: "Teacher Burnout Warning",
    timeHorizon: "14 days",
    impact: "High",
  },
  {
    prediction: "Enrollment applications may increase 8% next quarter",
    confidence: 61,
    patternSource: "Enrollment Trend Shift",
    timeHorizon: "30 days",
    impact: "Low",
  },
];

const falsePositives = [
  {
    pattern: "Student At-Risk Detection",
    trigger: "Marked student as at-risk due to missed homework",
    actualCause: "Student was on approved leave",
    timestamp: "Yesterday 3:42 PM",
    severity: "low",
  },
  {
    pattern: "Parent Concern Escalation",
    trigger: "Flagged parent email as escalating concern",
    actualCause: "Parent was asking about schedule change",
    timestamp: "Yesterday 11:15 AM",
    severity: "medium",
  },
  {
    pattern: "Teacher Burnout Warning",
    trigger: "Detected unusual grading pattern as burnout signal",
    actualCause: "Teacher was batch-grading after vacation",
    timestamp: "2 days ago",
    severity: "low",
  },
];

const patternLearning = [
  {
    newPattern: "Late Assignment Cascading",
    discoveredFrom: "Grade 9 math classes",
    confidence: 72,
    date: "2 days ago",
    status: "Validating",
  },
  {
    newPattern: "Sibling Performance Correlation",
    discoveredFrom: "Cross-grade analysis",
    confidence: 65,
    date: "5 days ago",
    status: "Validating",
  },
  {
    newPattern: "Seasonal Attendance Dip",
    discoveredFrom: "3-year historical data",
    confidence: 81,
    date: "1 week ago",
    status: "Confirmed",
  },
];

export default function IntuitionPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("patterns");

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/intuition" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Intuition Engine"
          subtitle="Pattern recognition beyond explicit rules — the AI's gut feeling capabilities"
          actions={
            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-fin-orange/10 text-fin-orange rounded-lg text-xs font-medium hover:bg-fin-orange/20 transition-colors">
              <RefreshCw className="h-3.5 w-3.5" />
              Retrain Patterns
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

          {/* Network Visualization */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-surface rounded-xl border border-hairline p-6 mb-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-medium text-ink flex items-center gap-2">
                <Network className="h-4 w-4 text-fin-orange" />
                Pattern Network Visualization
              </h3>
              <div className="flex items-center gap-2 text-[10px] text-ink-muted">
                <span className="w-2 h-2 rounded-full bg-semantic-success" /> Active
                <span className="w-2 h-2 rounded-full bg-report-yellow ml-2" /> Monitoring
                <span className="w-2 h-2 rounded-full bg-ink-tertiary ml-2" /> Inactive
              </div>
            </div>
            <div className="relative h-64 bg-canvas rounded-lg overflow-hidden">
              {/* Central node */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-fin-orange/20 border-2 border-fin-orange flex items-center justify-center">
                <Brain className="h-8 w-8 text-fin-orange" />
              </div>
              {/* Surrounding nodes */}
              {[
                { label: "Academic", x: "20%", y: "20%", color: "bg-report-blue" },
                { label: "Behavioral", x: "75%", y: "15%", color: "bg-fin-purple" },
                { label: "Social", x: "85%", y: "55%", color: "bg-fin-orange" },
                { label: "Administrative", x: "70%", y: "85%", color: "bg-semantic-success" },
                { label: "Attendance", x: "15%", y: "80%", color: "bg-report-yellow" },
                { label: "Grades", x: "10%", y: "50%", color: "bg-semantic-danger" },
              ].map((node, i) => (
                <motion.div
                  key={node.label}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: node.x, top: node.y }}
                >
                  <div className={`w-14 h-14 rounded-full ${node.color}/20 border ${node.color.replace("bg-", "border-")} flex items-center justify-center`}>
                    <span className="text-[10px] font-medium text-ink">{node.label}</span>
                  </div>
                  <svg className="absolute top-1/2 left-1/2 w-40 h-40 -translate-x-1/2 -translate-y-1/2 pointer-events-none" style={{ zIndex: -1 }}>
                    <line x1="50%" y1="50%" x2={node.x === "20%" ? "80%" : node.x === "75%" ? "20%" : node.x === "85%" ? "20%" : node.x === "70%" ? "20%" : node.x === "15%" ? "80%" : "80%"} y2={node.y === "20%" ? "80%" : node.y === "15%" ? "80%" : node.y === "55%" ? "20%" : node.y === "85%" ? "20%" : node.y === "80%" ? "20%" : "20%"} stroke="currentColor" strokeOpacity="0.1" strokeWidth="1" />
                  </svg>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Left column - Pattern Library & Confidence */}
            <div className="space-y-6">
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4 flex items-center gap-2">
                  <Layers className="h-4 w-4 text-fin-orange" />
                  Pattern Library
                </h3>
                <div className="space-y-3">
                  {patternLibrary.map((cat) => (
                    <div key={cat.category} className="flex items-center justify-between p-3 bg-canvas rounded-lg">
                      <div className="flex items-center gap-2">
                        <div className={`w-8 h-8 rounded-lg ${cat.color} flex items-center justify-center`}>
                          <cat.icon className="h-4 w-4" />
                        </div>
                        <div>
                          <span className="text-xs font-medium text-ink">{cat.category}</span>
                          <div className="text-[10px] text-ink-muted">{cat.count} patterns</div>
                        </div>
                      </div>
                      <ChevronRight className="h-4 w-4 text-ink-muted" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4 flex items-center gap-2">
                  <Target className="h-4 w-4 text-fin-orange" />
                  Pattern Confidence Gauges
                </h3>
                <div className="space-y-4">
                  {intuitionPatterns.slice(0, 4).map((pattern) => (
                    <div key={pattern.id}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[11px] font-medium text-ink truncate">{pattern.name}</span>
                        <span className={`text-[11px] font-semibold ${pattern.confidence >= 90 ? "text-semantic-success" : pattern.confidence >= 80 ? "text-fin-orange" : "text-report-yellow"}`}>
                          {pattern.confidence}%
                        </span>
                      </div>
                      <div className="w-full h-2 bg-canvas rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${pattern.confidence}%` }}
                          transition={{ duration: 1, delay: 0.3 }}
                          className={`h-full rounded-full ${pattern.confidence >= 90 ? "bg-semantic-success" : pattern.confidence >= 80 ? "bg-fin-orange" : "bg-report-yellow"}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right column - Intuition Patterns & Insights */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-medium text-ink flex items-center gap-2">
                    <Eye className="h-4 w-4 text-fin-orange" />
                    Recognized Intuition Patterns
                  </h3>
                  <button className="text-xs text-fin-orange hover:underline">View All</button>
                </div>
                <div className="space-y-3">
                  {intuitionPatterns.map((pattern, i) => (
                    <motion.div
                      key={pattern.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="p-4 bg-canvas rounded-lg border border-hairline hover:border-fin-orange/30 transition-colors"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-[10px] font-mono text-ink-muted">{pattern.id}</span>
                            <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${
                              pattern.category === "Academic" ? "bg-report-blue/10 text-report-blue" :
                              pattern.category === "Behavioral" ? "bg-fin-purple/10 text-fin-purple" :
                              pattern.category === "Social" ? "bg-fin-orange/10 text-fin-orange" :
                              "bg-semantic-success/10 text-semantic-success"
                            }`}>
                              {pattern.category}
                            </span>
                            <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${
                              pattern.status === "active" ? "bg-semantic-success/10 text-semantic-success" : "bg-report-yellow/10 text-report-yellow"
                            }`}>
                              {pattern.status}
                            </span>
                          </div>
                          <h4 className="text-sm font-medium text-ink">{pattern.name}</h4>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-semibold text-ink">{pattern.confidence}%</div>
                          <div className="text-[10px] text-ink-muted">confidence</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 text-[10px] text-ink-muted mb-2">
                        <span>{pattern.triggers} triggers</span>
                        <span>{pattern.accuracy}% accuracy</span>
                        <span>{pattern.lastFired}</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {pattern.connections.map((conn) => (
                          <span key={conn} className="px-2 py-0.5 bg-surface rounded-full text-[10px] text-ink-muted border border-hairline">
                            {conn}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Predictive Insights */}
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4 flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-fin-orange" />
                  Predictive Insights
                </h3>
                <div className="grid md:grid-cols-2 gap-3">
                  {predictiveInsights.map((insight, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="p-4 bg-canvas rounded-lg border border-hairline"
                    >
                      <p className="text-xs text-ink font-medium mb-3 leading-relaxed">{insight.prediction}</p>
                      <div className="flex items-center justify-between text-[10px] text-ink-muted">
                        <div className="flex items-center gap-2">
                          <span className={`px-1.5 py-0.5 rounded font-medium ${
                            insight.impact === "High" ? "bg-semantic-danger/10 text-semantic-danger" :
                            insight.impact === "Medium" ? "bg-report-yellow/10 text-report-yellow" :
                            "bg-semantic-success/10 text-semantic-success"
                          }`}>
                            {insight.impact}
                          </span>
                          <span>{insight.timeHorizon}</span>
                        </div>
                        <span className="font-medium text-fin-orange">{insight.confidence}%</span>
                      </div>
                      <div className="mt-2 text-[10px] text-ink-tertiary">Source: {insight.patternSource}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom row - Pattern Learning & False Positives */}
          <div className="grid lg:grid-cols-2 gap-6 mt-6">
            <div className="bg-surface rounded-xl border border-hairline p-5">
              <h3 className="font-medium text-ink mb-4 flex items-center gap-2">
                <Zap className="h-4 w-4 text-fin-orange" />
                Pattern Learning
              </h3>
              <div className="space-y-3">
                {patternLearning.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="p-3 bg-canvas rounded-lg"
                  >
                    <div className="flex items-start justify-between mb-1">
                      <span className="text-xs font-medium text-ink">{item.newPattern}</span>
                      <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${
                        item.status === "Confirmed" ? "bg-semantic-success/10 text-semantic-success" : "bg-report-yellow/10 text-report-yellow"
                      }`}>
                        {item.status}
                      </span>
                    </div>
                    <p className="text-[10px] text-ink-muted mb-1">Discovered from: {item.discoveredFrom}</p>
                    <div className="flex items-center gap-3 text-[10px] text-ink-muted">
                      <span>{item.confidence}% confidence</span>
                      <span>{item.date}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="bg-surface rounded-xl border border-hairline p-5">
              <h3 className="font-medium text-ink mb-4 flex items-center gap-2">
                <XCircle className="h-4 w-4 text-semantic-danger" />
                False Positive Log
              </h3>
              <div className="space-y-3">
                {falsePositives.map((fp, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="p-3 bg-canvas rounded-lg border-l-2 border-semantic-danger"
                  >
                    <div className="flex items-start justify-between mb-1">
                      <span className="text-xs font-medium text-ink">{fp.pattern}</span>
                      <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${
                        fp.severity === "high" ? "bg-semantic-danger/10 text-semantic-danger" :
                        fp.severity === "medium" ? "bg-report-yellow/10 text-report-yellow" :
                        "bg-ink-muted/10 text-ink-muted"
                      }`}>
                        {fp.severity}
                      </span>
                    </div>
                    <p className="text-[10px] text-ink-muted mb-1">
                      <span className="text-semantic-danger">Triggered:</span> {fp.trigger}
                    </p>
                    <p className="text-[10px] text-ink-muted mb-1">
                      <span className="text-semantic-success">Actual:</span> {fp.actualCause}
                    </p>
                    <span className="text-[10px] text-ink-tertiary">{fp.timestamp}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
