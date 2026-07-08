"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  DashboardSidebar,
  DashboardHeader,
} from "@/components/layout/DashboardSidebar";
import {
  Clock,
  History,
  GitBranch,
  Layers,
  BarChart3,
  Zap,
  TrendingUp,
  CheckCircle,
  AlertTriangle,
  ChevronDown,
  ChevronRight,
  RefreshCw,
  Download,
  Calendar,
  Eye,
  ArrowRight,
  Sparkles,
  Target,
  Lightbulb,
} from "lucide-react";

const decisionTimeline = [
  {
    id: 1,
    decision: "Recommended peer tutoring for Grade 10 Math",
    date: "Today, 10:15 AM",
    outcome: "Positive — scores improved 12%",
    confidence: 0.94,
    wasCorrect: true,
    impact: "high",
    category: "Academic",
  },
  {
    id: 2,
    decision: "Flagged student attendance anomaly",
    date: "Today, 9:30 AM",
    outcome: "Positive — early intervention prevented dropout",
    confidence: 0.87,
    wasCorrect: true,
    impact: "high",
    category: "Attendance",
  },
  {
    id: 3,
    decision: "Adjusted report card comment tone",
    date: "Yesterday, 4:00 PM",
    outcome: "Positive — parent engagement +23%",
    confidence: 0.91,
    wasCorrect: true,
    impact: "medium",
    category: "Communication",
  },
  {
    id: 4,
    decision: "Prioritized science lab budget allocation",
    date: "Yesterday, 2:15 PM",
    outcome: "Mixed — equipment purchased but underutilized",
    confidence: 0.82,
    wasCorrect: false,
    impact: "medium",
    category: "Finance",
  },
  {
    id: 5,
    decision: "Triggered early warning for dropout risk",
    date: "2 days ago",
    outcome: "Positive — student retained with intervention",
    confidence: 0.76,
    wasCorrect: true,
    impact: "high",
    category: "Student Welfare",
  },
  {
    id: 6,
    decision: "Suggested schedule optimization for Grade 8",
    date: "3 days ago",
    outcome: "Negative — caused teacher scheduling conflicts",
    confidence: 0.68,
    wasCorrect: false,
    impact: "high",
    category: "Administrative",
  },
];

const whatIfScenarios = [
  {
    id: 1,
    original: "Prioritized science lab budget allocation",
    alternative: "Split budget between lab and teacher training",
    wouldHaveHappened: "Higher utilization rate (78% vs 45%)",
    lesson: "Balanced investment outperforms single-focus allocation",
    probability: 72,
    status: "explored",
  },
  {
    id: 2,
    original: "Suggested schedule optimization for Grade 8",
    alternative: "Proposed staggered schedule with teacher input",
    wouldHaveHappened: "Zero conflicts, 15% efficiency gain",
    lesson: "Stakeholder consultation prevents implementation failures",
    probability: 85,
    status: "explored",
  },
  {
    id: 3,
    original: "Recommended full remote learning for snow days",
    alternative: "Hybrid model with recorded sessions",
    wouldHaveHappened: "92% participation vs 64% actual",
    lesson: "Flexibility and accessibility must be designed in, not assumed",
    probability: 78,
    status: "queued",
  },
];

const temporalPatterns = [
  { pattern: "Morning Decisions", frequency: "Daily", accuracy: 89, description: "Decisions made 8-10 AM show highest accuracy", insight: "Cognitive performance peaks in morning hours" },
  { pattern: "Friday Afternoon Slump", frequency: "Weekly", accuracy: 71, description: "Decisions after 3 PM on Fridays have 18% lower accuracy", insight: "Schedule complex decisions for earlier in the week" },
  { pattern: "End-of-Month Rush", frequency: "Monthly", accuracy: 74, description: "Budget decisions near deadlines are more error-prone", insight: "Spread financial decisions across the month" },
  { pattern: "Semester Transition", frequency: "Seasonal", accuracy: 68, description: "Cross-semester predictions are least reliable", insight: "Gather more data before semester transitions" },
];

const versionComparisons = [
  {
    situation: "Low-performing student recommendation",
    version2024: "Generic tutoring recommendation",
    version2025: "Personalized learning path with peer matching",
    versionCurrent: "Adaptive multi-modal intervention with real-time adjustment",
    improvement: "+34% effectiveness",
  },
  {
    situation: "Budget allocation suggestion",
    version2024: "Historical spending pattern replication",
    version2025: "Data-informed priority ranking",
    versionCurrent: "Predictive ROI modeling with scenario analysis",
    improvement: "+28% ROI accuracy",
  },
  {
    situation: "Parent communication",
    version2024: "Standard template responses",
    version2025: "Context-aware tone adjustment",
    versionCurrent: "Emotionally intelligent, culturally sensitive communication",
    improvement: "+41% engagement",
  },
];

const causalChains = [
  { cause: "Attendance drop in Grade 8", effect1: "GPA decline observed", effect2: "Teacher flagged for review", effect3: "Intervention deployed", outcome: "Student retained", duration: "3 weeks" },
  { cause: "Budget reallocation to STEM", effect1: "Lab equipment upgraded", effect2: "Science Olympiad participation +34%", effect3: "School ranking improved", outcome: "Positive ROI in 6 months", duration: "6 months" },
  { cause: "New grading policy implemented", effect1: "Student stress indicators +12%", effect2: "Parent complaints +8%", effect3: "Policy adjusted", outcome: "Balanced approach adopted", duration: "2 months" },
];

const historicalAccuracy = [
  { metric: "Academic Predictions", accuracy: 84, trend: "+3%", sample: "2,341 predictions" },
  { metric: "Attendance Forecasts", accuracy: 89, trend: "+5%", sample: "1,876 predictions" },
  { metric: "Budget Outcomes", accuracy: 76, trend: "+8%", sample: "432 predictions" },
  { metric: "Retention Risk", accuracy: 82, trend: "+2%", sample: "1,247 predictions" },
  { metric: "Performance Trends", accuracy: 81, trend: "+4%", sample: "1,567 predictions" },
];

const timeTravelInsights = [
  { insight: "Teacher consultation before policy changes increases adoption by 3x", source: "6 failed implementations analyzed", applicable: true },
  { insight: "Student performance predictions are most accurate within a 30-day window", source: "1,200+ prediction accuracy analysis", applicable: true },
  { insight: "Budget decisions made during enrollment periods have 22% higher error rates", source: "3 years of financial decision data", applicable: true },
  { insight: "Early morning interventions show 18% better student engagement", source: "Temporal pattern analysis across 500+ decisions", applicable: true },
];

export default function TimeTravelPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedDecision, setSelectedDecision] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<"timeline" | "whatif" | "retro" | "patterns" | "versions" | "causal" | "insights" | "accuracy">("timeline");

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/time-travel" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Time Travel Lab"
          subtitle="Retrospective analysis, learning from past decisions, and temporal reasoning"
          actions={
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-canvas border border-hairline rounded-lg text-xs text-ink-muted">
                <RefreshCw className="h-3.5 w-3.5" />
                Refresh
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-medium">
                <Clock className="h-3.5 w-3.5" />
                New Analysis
              </button>
            </div>
          }
        />

        <div className="p-6">
          {/* Time travel visual header */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl border border-blue-200 dark:border-blue-800 p-6 mb-6">
            <div className="flex items-center gap-6">
              <div className="relative">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center shadow-lg">
                  <Clock className="h-10 w-10 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <CheckCircle className="h-3.5 w-3.5 text-white" />
                </div>
              </div>
              <div className="flex-1">
                <h2 className="text-lg font-semibold text-ink mb-1">Temporal Reasoning Active</h2>
                <p className="text-sm text-ink-muted mb-3">Analyzing past decisions with current knowledge to extract actionable lessons for the future.</p>
                <div className="flex items-center gap-4 text-xs text-ink-muted">
                  <span className="flex items-center gap-1"><span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" /> 4,521 Decisions Reviewed</span>
                  <span>Last analysis: 12 minutes ago</span>
                  <span>82.3% historical accuracy</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-blue-600">567</div>
                <div className="text-xs text-semantic-success">Insights Generated</div>
              </div>
            </div>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 lg:grid-cols-6 gap-4 mb-6">
            {[
              { label: "Decisions Reviewed", value: "4,521", icon: History, color: "bg-blue-500/10 text-blue-600", change: "+127 today" },
              { label: "What-Ifs Generated", value: "1,247", icon: GitBranch, color: "bg-indigo-500/10 text-indigo-600", change: "34 this week" },
              { label: "Temporal Patterns", value: "89", icon: BarChart3, color: "bg-purple-500/10 text-purple-600", change: "12 new" },
              { label: "Causal Chains", value: "234", icon: Layers, color: "bg-green-500/10 text-green-600", change: "8 discovered" },
              { label: "Historical Accuracy", value: "82.3%", icon: Target, color: "bg-amber-500/10 text-amber-600", change: "+2.1% this month" },
              { label: "Insights Generated", value: "567", icon: Sparkles, color: "bg-cyan-500/10 text-cyan-600", change: "+23 today" },
            ].map((stat) => (
              <div key={stat.label} className="bg-surface rounded-xl p-4 border border-hairline">
                <div className="flex items-center gap-2 mb-2">
                  <div className={`w-8 h-8 rounded-lg ${stat.color} flex items-center justify-center`}>
                    <stat.icon className="h-4 w-4" />
                  </div>
                  <span className="text-xs text-ink-muted">{stat.label}</span>
                </div>
                <div className="text-xl font-semibold text-ink">{stat.value}</div>
                <div className="text-[10px] text-ink-muted mt-1">{stat.change}</div>
              </div>
            ))}
          </div>

          {/* Tab navigation */}
          <div className="flex gap-1 mb-6 bg-surface rounded-lg border border-hairline p-1 w-fit">
            {[
              { key: "timeline" as const, label: "Decision Timeline" },
              { key: "whatif" as const, label: "What-If Scenarios" },
              { key: "retro" as const, label: "Retrospective" },
              { key: "patterns" as const, label: "Temporal Patterns" },
              { key: "versions" as const, label: "Version Comparisons" },
              { key: "causal" as const, label: "Causal Chains" },
              { key: "insights" as const, label: "Time-Travel Insights" },
              { key: "accuracy" as const, label: "Historical Accuracy" },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-4 py-2 rounded-md text-xs font-medium transition-colors ${
                  activeTab === tab.key
                    ? "bg-blue-600 text-white"
                    : "text-ink-muted hover:text-ink hover:bg-canvas"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              {activeTab === "timeline" && (
                <div className="bg-surface rounded-xl border border-hairline">
                  <div className="px-5 py-4 border-b border-hairline">
                    <h3 className="font-medium text-ink">Decision Timeline</h3>
                    <p className="text-xs text-ink-muted mt-1">Visual timeline of past AI decisions with outcomes</p>
                  </div>
                  <div className="p-5">
                    <div className="relative">
                      {/* Timeline line */}
                      <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-400 to-indigo-600" />

                      <div className="space-y-4">
                        {decisionTimeline.map((decision) => (
                          <div key={decision.id} className="relative pl-10">
                            <div className={`absolute left-2.5 w-3 h-3 rounded-full border-2 border-white ${
                              decision.wasCorrect ? "bg-green-500" : "bg-red-500"
                            }`} />
                            <div
                              className={`p-4 rounded-lg border cursor-pointer transition-colors ${
                                selectedDecision === decision.id
                                  ? "bg-blue-50 dark:bg-blue-900/10 border-blue-300 dark:border-blue-700"
                                  : "bg-canvas border-hairline hover:border-blue-300 dark:hover:border-blue-700"
                              }`}
                              onClick={() => setSelectedDecision(selectedDecision === decision.id ? null : decision.id)}
                            >
                              <div className="flex items-start justify-between mb-2">
                                <div>
                                  <div className="flex items-center gap-2 mb-1">
                                    <span className="text-xs font-medium text-ink">{decision.decision}</span>
                                    <span className="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-[10px] font-medium rounded">
                                      {decision.category}
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-3 text-[10px] text-ink-muted">
                                    <span>{decision.date}</span>
                                    <span className={`font-medium ${decision.wasCorrect ? "text-green-600" : "text-red-600"}`}>
                                      {decision.wasCorrect ? "Correct" : "Incorrect"}
                                    </span>
                                    <span>Confidence: {(decision.confidence * 100).toFixed(0)}%</span>
                                  </div>
                                </div>
                                {selectedDecision === decision.id ? (
                                  <ChevronDown className="h-4 w-4 text-ink-muted" />
                                ) : (
                                  <ChevronRight className="h-4 w-4 text-ink-muted" />
                                )}
                              </div>
                              {selectedDecision === decision.id && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: "auto" }}
                                  className="mt-2"
                                >
                                  <div className="p-3 bg-surface rounded-lg">
                                    <div className="text-[10px] font-semibold text-blue-600 mb-1">OUTCOME</div>
                                    <p className="text-xs text-ink-muted">{decision.outcome}</p>
                                  </div>
                                  <div className="flex items-center gap-2 mt-2">
                                    <div className="w-full h-1.5 bg-canvas rounded-full">
                                      <div
                                        className={`h-full rounded-full ${decision.wasCorrect ? "bg-green-500" : "bg-red-500"}`}
                                        style={{ width: `${decision.confidence * 100}%` }}
                                      />
                                    </div>
                                    <span className="text-[10px] text-ink-muted font-medium">{(decision.confidence * 100).toFixed(0)}%</span>
                                  </div>
                                </motion.div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "whatif" && (
                <div className="bg-surface rounded-xl border border-hairline">
                  <div className="px-5 py-4 border-b border-hairline">
                    <h3 className="font-medium text-ink">What-If Scenarios</h3>
                    <p className="text-xs text-ink-muted mt-1">Alternative paths not taken and their projected outcomes</p>
                  </div>
                  <div className="divide-y divide-hairline/50">
                    {whatIfScenarios.map((scenario) => (
                      <div key={scenario.id} className="px-5 py-4">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <div className="text-xs font-medium text-ink mb-1">{scenario.original}</div>
                            <div className="flex items-center gap-1.5 text-[10px] text-ink-muted mb-2">
                              <span className="font-medium text-red-500">Actual:</span>
                              <span>{scenario.original}</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-[10px] text-ink-muted mb-2">
                              <span className="font-medium text-green-500">Alternative:</span>
                              <span>{scenario.alternative}</span>
                            </div>
                          </div>
                          <span className="px-1.5 py-0.5 bg-blue-100 text-blue-700 text-[10px] font-medium rounded">
                            {scenario.probability}% likely
                          </span>
                        </div>
                        <div className="p-2 bg-green-50 dark:bg-green-900/10 rounded text-xs text-green-700 dark:text-green-400 mb-2">
                          Would have happened: {scenario.wouldHaveHappened}
                        </div>
                        <div className="flex items-center gap-1.5 text-[10px] text-blue-600">
                          <Sparkles className="h-3 w-3" />
                          <span className="font-medium">Lesson:</span>
                          <span>{scenario.lesson}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "retro" && (
                <div className="bg-surface rounded-xl border border-hairline">
                  <div className="px-5 py-4 border-b border-hairline">
                    <h3 className="font-medium text-ink">Retrospective Analysis</h3>
                    <p className="text-xs text-ink-muted mt-1">Reviewing past decisions with current knowledge</p>
                  </div>
                  <div className="p-5">
                    <div className="space-y-4">
                      {decisionTimeline.filter(d => !d.wasCorrect).map((decision) => (
                        <div key={decision.id} className="p-4 bg-canvas rounded-lg border border-red-200 dark:border-red-800">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <div className="text-xs font-medium text-ink mb-1">{decision.decision}</div>
                              <div className="text-[10px] text-ink-muted">{decision.date}</div>
                            </div>
                            <span className="px-1.5 py-0.5 bg-red-100 text-red-700 text-[10px] font-medium rounded">
                              Incorrect
                            </span>
                          </div>
                          <div className="p-2 bg-red-50 dark:bg-red-900/10 rounded text-xs text-red-700 dark:text-red-400 mb-2">
                            Actual outcome: {decision.outcome}
                          </div>
                          <div className="p-2 bg-green-50 dark:bg-green-900/10 rounded text-xs text-green-700 dark:text-green-400">
                            With current knowledge: Could have been improved by consulting teacher feedback before implementation
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "patterns" && (
                <div className="bg-surface rounded-xl border border-hairline">
                  <div className="px-5 py-4 border-b border-hairline">
                    <h3 className="font-medium text-ink">Temporal Patterns</h3>
                    <p className="text-xs text-ink-muted mt-1">Patterns across time: daily, weekly, seasonal</p>
                  </div>
                  <div className="p-5 space-y-4">
                    {temporalPatterns.map((pattern) => (
                      <div key={pattern.pattern} className="p-4 bg-canvas rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-blue-500" />
                            <span className="text-sm font-medium text-ink">{pattern.pattern}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold text-blue-600">{pattern.accuracy}%</span>
                            <span className="px-1.5 py-0.5 bg-blue-100 text-blue-700 text-[10px] font-medium rounded">
                              {pattern.frequency}
                            </span>
                          </div>
                        </div>
                        <div className="w-full h-2 bg-surface rounded-full mb-2">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-blue-400 to-indigo-500"
                            style={{ width: `${pattern.accuracy}%` }}
                          />
                        </div>
                        <p className="text-xs text-ink-muted mb-1">{pattern.description}</p>
                        <div className="flex items-center gap-1.5 text-[10px] text-blue-600">
                          <Lightbulb className="h-3 w-3" />
                          <span className="font-medium">Insight:</span>
                          <span>{pattern.insight}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "versions" && (
                <div className="bg-surface rounded-xl border border-hairline">
                  <div className="px-5 py-4 border-b border-hairline">
                    <h3 className="font-medium text-ink">Version Comparisons</h3>
                    <p className="text-xs text-ink-muted mt-1">Comparing how the AI handles the same situation across versions</p>
                  </div>
                  <div className="divide-y divide-hairline/50">
                    {versionComparisons.map((comparison, i) => (
                      <div key={i} className="px-5 py-4">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-sm font-medium text-ink">{comparison.situation}</span>
                          <span className="px-1.5 py-0.5 bg-green-100 text-green-700 text-[10px] font-medium rounded">
                            {comparison.improvement}
                          </span>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 p-2 bg-gray-50 dark:bg-gray-900/20 rounded text-xs">
                            <span className="font-medium text-gray-500 w-20">2024:</span>
                            <span className="text-ink-muted">{comparison.version2024}</span>
                          </div>
                          <div className="flex items-center gap-2 p-2 bg-blue-50 dark:bg-blue-900/10 rounded text-xs">
                            <span className="font-medium text-blue-500 w-20">2025:</span>
                            <span className="text-ink-muted">{comparison.version2025}</span>
                          </div>
                          <div className="flex items-center gap-2 p-2 bg-indigo-50 dark:bg-indigo-900/10 rounded text-xs">
                            <span className="font-medium text-indigo-500 w-20">Current:</span>
                            <span className="text-ink">{comparison.versionCurrent}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "causal" && (
                <div className="bg-surface rounded-xl border border-hairline">
                  <div className="px-5 py-4 border-b border-hairline">
                    <h3 className="font-medium text-ink">Causal Chains</h3>
                    <p className="text-xs text-ink-muted mt-1">Tracking cause-effect relationships over time</p>
                  </div>
                  <div className="p-5 space-y-4">
                    {causalChains.map((chain, i) => (
                      <div key={i} className="p-4 bg-canvas rounded-lg">
                        <div className="text-xs font-medium text-blue-600 mb-2">CAUSE: {chain.cause}</div>
                        <div className="flex items-center gap-1 mb-2 overflow-x-auto">
                          {[chain.effect1, chain.effect2, chain.effect3].map((effect, j) => (
                            <div key={j} className="flex items-center gap-1 flex-shrink-0">
                              <div className="px-2 py-1 bg-surface rounded text-[10px] text-ink-muted whitespace-nowrap">
                                {effect}
                              </div>
                              <ArrowRight className="h-3 w-3 text-ink-tertiary flex-shrink-0" />
                            </div>
                          ))}
                          <div className="px-2 py-1 bg-green-100 dark:bg-green-900/20 rounded text-[10px] text-green-700 dark:text-green-400 font-medium whitespace-nowrap">
                            {chain.outcome}
                          </div>
                        </div>
                        <div className="text-[10px] text-ink-muted">Duration: {chain.duration}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "insights" && (
                <div className="bg-surface rounded-xl border border-hairline">
                  <div className="px-5 py-4 border-b border-hairline">
                    <h3 className="font-medium text-ink">Time-Travel Insights</h3>
                    <p className="text-xs text-ink-muted mt-1">Lessons from the past that apply to the future</p>
                  </div>
                  <div className="divide-y divide-hairline/50">
                    {timeTravelInsights.map((insight, i) => (
                      <div key={i} className="px-5 py-4">
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center flex-shrink-0">
                            <Sparkles className="h-4 w-4 text-blue-600" />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm text-ink mb-2">{insight.insight}</p>
                            <div className="flex items-center gap-3 text-[10px] text-ink-muted">
                              <span>Source: {insight.source}</span>
                              {insight.applicable && (
                                <span className="px-1.5 py-0.5 bg-green-100 text-green-700 rounded font-medium">
                                  Applicable
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "accuracy" && (
                <div className="bg-surface rounded-xl border border-hairline">
                  <div className="px-5 py-4 border-b border-hairline">
                    <h3 className="font-medium text-ink">Historical Accuracy</h3>
                    <p className="text-xs text-ink-muted mt-1">How accurate were past predictions across categories</p>
                  </div>
                  <div className="p-5 space-y-4">
                    {historicalAccuracy.map((metric) => (
                      <div key={metric.metric} className="p-4 bg-canvas rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-ink">{metric.metric}</span>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold text-blue-600">{metric.accuracy}%</span>
                            <span className="text-[10px] text-green-600">{metric.trend}</span>
                          </div>
                        </div>
                        <div className="w-full h-2 bg-surface rounded-full mb-2">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-blue-400 to-indigo-500"
                            style={{ width: `${metric.accuracy}%` }}
                          />
                        </div>
                        <div className="text-[10px] text-ink-muted">Sample size: {metric.sample}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right sidebar - Temporal Patterns + Confidence */}
            <div className="space-y-6">
              {/* Temporal Pattern Visualizer */}
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Calendar className="h-4 w-4 text-blue-600" />
                  <h3 className="font-medium text-ink">Temporal Heatmap</h3>
                </div>
                <div className="grid grid-cols-7 gap-1">
                  {Array.from({ length: 28 }).map((_, i) => {
                    const intensity = Math.random();
                    return (
                      <div
                        key={i}
                        className={`w-full aspect-square rounded-sm ${
                          intensity > 0.7 ? "bg-blue-600" :
                          intensity > 0.4 ? "bg-blue-400" :
                          intensity > 0.2 ? "bg-blue-200" :
                          "bg-blue-50 dark:bg-blue-900/10"
                        }`}
                        title={`Day ${i + 1}: ${(intensity * 100).toFixed(0)}% activity`}
                      />
                    );
                  })}
                </div>
                <div className="flex items-center justify-between mt-3 text-[10px] text-ink-muted">
                  <span>Less activity</span>
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 bg-blue-50 dark:bg-blue-900/10 rounded-sm" />
                    <div className="w-3 h-3 bg-blue-200 rounded-sm" />
                    <div className="w-3 h-3 bg-blue-400 rounded-sm" />
                    <div className="w-3 h-3 bg-blue-600 rounded-sm" />
                  </div>
                  <span>More activity</span>
                </div>
              </div>

              {/* Decision Accuracy Over Time */}
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="h-4 w-4 text-blue-600" />
                  <h3 className="font-medium text-ink">Accuracy Over Time</h3>
                </div>
                <div className="space-y-3">
                  {[
                    { period: "Last 7 days", accuracy: 84, trend: "+2%" },
                    { period: "Last 30 days", accuracy: 81, trend: "+5%" },
                    { period: "Last 90 days", accuracy: 78, trend: "+8%" },
                    { period: "Last year", accuracy: 72, trend: "+12%" },
                  ].map((item) => (
                    <div key={item.period} className="p-3 bg-canvas rounded-lg">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-ink-muted">{item.period}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-medium text-ink">{item.accuracy}%</span>
                          <span className="text-[10px] text-green-600">{item.trend}</span>
                        </div>
                      </div>
                      <div className="w-full h-1.5 bg-surface rounded-full">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-blue-400 to-indigo-500"
                          style={{ width: `${item.accuracy}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Learning Curve */}
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Zap className="h-4 w-4 text-blue-600" />
                  <h3 className="font-medium text-ink">Learning Curve</h3>
                </div>
                <div className="space-y-3">
                  <div className="p-3 bg-canvas rounded-lg">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-ink-muted">Decisions Reviewed</span>
                      <span className="text-xs font-medium text-blue-600">4,521</span>
                    </div>
                  </div>
                  <div className="p-3 bg-canvas rounded-lg">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-ink-muted">Patterns Discovered</span>
                      <span className="text-xs font-medium text-blue-600">89</span>
                    </div>
                  </div>
                  <div className="p-3 bg-canvas rounded-lg">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-ink-muted">Lessons Applied</span>
                      <span className="text-xs font-medium text-blue-600">234</span>
                    </div>
                  </div>
                  <div className="p-3 bg-canvas rounded-lg">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-ink-muted">Future Accuracy Gain</span>
                      <span className="text-xs font-medium text-green-600">+18%</span>
                    </div>
                  </div>
                </div>
                <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/10 rounded-lg border border-blue-200 dark:border-blue-800">
                  <div className="flex items-center gap-1.5 text-xs text-blue-700 dark:text-blue-400">
                    <Sparkles className="h-3 w-3" />
                    <span className="font-medium">Each 100 decisions reviewed improves future accuracy by ~2%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
