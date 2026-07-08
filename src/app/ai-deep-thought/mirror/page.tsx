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
  Search,
  AlertTriangle,
  TrendingUp,
  BookOpen,
  GitBranch,
  Lightbulb,
  Shield,
  RefreshCw,
  ChevronDown,
  ChevronRight,
  CheckCircle,
  XCircle,
  MinusCircle,
  ArrowUpRight,
  Sparkles,
  Zap,
  Target,
  BarChart3,
} from "lucide-react";

const decisionStats = [
  { label: "Decisions Analyzed", value: "45,892", change: "+1,247 today", icon: Brain, color: "bg-silver-500/10 text-gray-500" },
  { label: "Biases Detected", value: "23", change: "Mostly low", icon: Shield, color: "bg-red-500/10 text-red-500" },
  { label: "Patterns Identified", value: "156", change: "+8 this week", icon: Target, color: "bg-blue-500/10 text-blue-500" },
  { label: "Blind Spots Found", value: "12", change: "3 critical", icon: Eye, color: "bg-amber-500/10 text-amber-500" },
  { label: "Reasoning Depth", value: "4.2 avg", change: "steps/decision", icon: GitBranch, color: "bg-purple-500/10 text-purple-500" },
];

const recentDecisions = [
  { id: 1, decision: "Recommended peer tutoring for Grade 10 Math", confidence: 0.94, reasoning: "Analysis of 3 months of grade data showed consistent underperformance in Algebra II. Peer tutoring historically improves scores by 12-18%.", timestamp: "2 min ago", category: "Academic" },
  { id: 2, decision: "Flagged student attendance anomaly", confidence: 0.87, reasoning: "Three consecutive absences detected for student #4521, deviating from their 98% attendance pattern. Cross-referenced with nurse visits.", timestamp: "15 min ago", category: "Attendance" },
  { id: 3, decision: "Adjusted report card comment tone", confidence: 0.91, reasoning: "Switched from formal to encouraging language based on parent feedback analysis. Positive sentiment correlates with 23% higher engagement.", timestamp: "1 hour ago", category: "Communication" },
  { id: 4, decision: "Prioritized science lab budget allocation", confidence: 0.82, reasoning: "Science Olympiad team growth (+34%) and equipment utilization rates (91%) suggest high ROI for lab investment over admin software.", timestamp: "3 hours ago", category: "Finance" },
  { id: 5, decision: "Triggered early warning for dropout risk", confidence: 0.76, reasoning: "Combined signals: GPA decline (-0.4), attendance drop (78% → 65%), zero extracurricular activity. Model confidence moderate due to sparse data.", timestamp: "5 hours ago", category: "Student Welfare" },
];

const biases = [
  { type: "Demographic Bias", severity: "low", instances: 8, description: "Slight weighting toward urban-background student data patterns", status: "monitoring", lastDetected: "3 hours ago" },
  { type: "Temporal Bias", severity: "low", instances: 7, description: "Recent data weighted 1.2x in predictions, may underrepresent long-term trends", status: "monitoring", lastDetected: "1 hour ago" },
  { type: "Contextual Bias", severity: "medium", instances: 5, description: "Higher confidence in STEM recommendations vs humanities", status: "addressing", lastDetected: "30 min ago" },
  { type: "Selection Bias", severity: "low", instances: 3, description: "Overrepresentation of active students in engagement metrics", status: "monitoring", lastDetected: "6 hours ago" },
];

const behaviorPatterns = [
  { pattern: "Helpfulness", score: 92, trend: "+3%", description: "Consistently provides actionable recommendations" },
  { pattern: "Caution", score: 78, trend: "-2%", description: "Sometimes overly cautious with low-confidence predictions" },
  { pattern: "Creativity", score: 65, trend: "+8%", description: "Generating novel solutions in 65% of complex queries" },
  { pattern: "Directness", score: 84, trend: "+1%", description: "Balances detail with conciseness effectively" },
  { pattern: "Empathy", score: 88, trend: "+5%", description: "Adapts tone based on emotional context of queries" },
  { pattern: "Precision", score: 91, trend: "+2%", description: "High accuracy in factual and numerical responses" },
];

const blindSpots = [
  { area: "Cross-cultural context", impact: "high", description: "May miss cultural nuances in parent communication preferences", suggestion: "Integrate cultural sensitivity training data" },
  { area: "Long-term trends", impact: "medium", description: "Recency bias in academic predictions beyond 6 months", suggestion: "Weight historical data more heavily for long-range forecasts" },
  { area: "Subjective assessment", impact: "medium", description: "Struggles with essay quality and creative work evaluation", suggestion: "Partner with human reviewers for subjective grading" },
  { area: "Inter-department correlations", impact: "low", description: "Limited analysis of cross-department impact patterns", suggestion: "Expand data pipeline to include staff scheduling and facilities" },
];

const reasoningSteps = [
  { step: 1, title: "Data Collection", detail: "Gathered 847 data points across 12 categories", duration: "0.3s" },
  { step: 2, title: "Pattern Recognition", detail: "Identified 23 significant correlations", duration: "0.8s" },
  { step: 3, title: "Hypothesis Generation", detail: "Generated 5 candidate explanations", duration: "0.5s" },
  { step: 4, title: "Confidence Scoring", detail: "Applied Bayesian inference to each hypothesis", duration: "0.2s" },
  { step: 5, title: "Recommendation", detail: "Selected top hypothesis with 94% confidence", duration: "0.1s" },
];

const reflectionEntries = [
  { date: "Today", title: "Improved prediction accuracy", content: "After integrating attendance + grade correlation, prediction accuracy improved from 82% to 91%. Need to verify this holds across all demographics." },
  { date: "Yesterday", title: "Bias mitigation progress", content: "Implemented temporal weighting adjustment. Reduced recency bias by 15%. Still monitoring contextual bias in STEM vs humanities recommendations." },
  { date: "3 days ago", title: "Blind spot discovery", content: "Detected gap in cross-cultural communication analysis. Parent response patterns differ significantly across cultural backgrounds. Flagged for training data augmentation." },
];

export default function MirrorPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [expandedDecision, setExpandedDecision] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<"decisions" | "biases" | "patterns" | "blindspots" | "reasoning" | "journal">("decisions");

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/mirror" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Mirror — Introspection Lab"
          subtitle="Analyzing AI behavior, biases, and decision patterns"
          actions={
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-canvas border border-hairline rounded-lg text-xs text-ink-muted">
                <RefreshCw className="h-3.5 w-3.5" />
                Refresh Analysis
              </button>
            </div>
          }
        />

        <div className="p-6">
          {/* Mirror visual header */}
          <div className="bg-gradient-to-r from-gray-50 to-slate-50 dark:from-gray-900/50 dark:to-slate-900/50 rounded-xl border border-gray-200 dark:border-gray-800 p-6 mb-6">
            <div className="flex items-center gap-6">
              <div className="relative">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-gray-200 to-gray-400 dark:from-gray-700 dark:to-gray-500 flex items-center justify-center shadow-lg">
                  <Eye className="h-10 w-10 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <CheckCircle className="h-3.5 w-3.5 text-white" />
                </div>
              </div>
              <div className="flex-1">
                <h2 className="text-lg font-semibold text-ink mb-1">Self-Reflection Active</h2>
                <p className="text-sm text-ink-muted mb-3">Continuously monitoring decision patterns, biases, and reasoning quality across all interactions.</p>
                <div className="flex items-center gap-4 text-xs text-ink-muted">
                  <span className="flex items-center gap-1"><span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" /> Live Monitoring</span>
                  <span>Last scan: 2 minutes ago</span>
                  <span>Next scan: 58 minutes</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-ink">97.3%</div>
                <div className="text-xs text-semantic-success">Self-awareness score</div>
              </div>
            </div>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
            {decisionStats.map((stat) => (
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
              { key: "decisions" as const, label: "Decision Mirror" },
              { key: "biases" as const, label: "Bias Detector" },
              { key: "patterns" as const, label: "Behavior Patterns" },
              { key: "blindspots" as const, label: "Blind Spots" },
              { key: "reasoning" as const, label: "Reasoning Traces" },
              { key: "journal" as const, label: "Reflection Journal" },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-4 py-2 rounded-md text-xs font-medium transition-colors ${
                  activeTab === tab.key
                    ? "bg-ink text-white"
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
              {activeTab === "decisions" && (
                <div className="bg-surface rounded-xl border border-hairline">
                  <div className="px-5 py-4 border-b border-hairline">
                    <h3 className="font-medium text-ink">Recent AI Decisions</h3>
                    <p className="text-xs text-ink-muted mt-1">Last 10 decisions with confidence scores and reasoning traces</p>
                  </div>
                  <div className="divide-y divide-hairline/50">
                    {recentDecisions.map((decision) => (
                      <div key={decision.id} className="px-5 py-4 hover:bg-canvas/50 transition-colors">
                        <div
                          className="flex items-start justify-between cursor-pointer"
                          onClick={() => setExpandedDecision(expandedDecision === decision.id ? null : decision.id)}
                        >
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-xs font-medium text-ink">{decision.decision}</span>
                              <span className="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-[10px] font-medium rounded">
                                {decision.category}
                              </span>
                            </div>
                            <div className="flex items-center gap-3 text-[10px] text-ink-muted">
                              <span>{decision.timestamp}</span>
                              <span className="flex items-center gap-1">
                                Confidence:
                                <span className={`font-medium ${decision.confidence >= 0.9 ? "text-green-600" : decision.confidence >= 0.8 ? "text-amber-600" : "text-red-600"}`}>
                                  {(decision.confidence * 100).toFixed(0)}%
                                </span>
                              </span>
                            </div>
                          </div>
                          {expandedDecision === decision.id ? (
                            <ChevronDown className="h-4 w-4 text-ink-muted" />
                          ) : (
                            <ChevronRight className="h-4 w-4 text-ink-muted" />
                          )}
                        </div>
                        {expandedDecision === decision.id && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            className="mt-3 p-3 bg-canvas rounded-lg"
                          >
                            <div className="text-xs font-medium text-ink mb-1">Reasoning Trace:</div>
                            <p className="text-xs text-ink-muted leading-relaxed">{decision.reasoning}</p>
                            <div className="flex items-center gap-2 mt-2">
                              <div className="w-full h-1.5 bg-surface rounded-full">
                                <div
                                  className="h-full rounded-full bg-gray-500"
                                  style={{ width: `${decision.confidence * 100}%` }}
                                />
                              </div>
                              <span className="text-[10px] text-ink-muted font-medium">{(decision.confidence * 100).toFixed(0)}%</span>
                            </div>
                          </motion.div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "biases" && (
                <div className="bg-surface rounded-xl border border-hairline">
                  <div className="px-5 py-4 border-b border-hairline">
                    <h3 className="font-medium text-ink">Bias Detection Scanner</h3>
                    <p className="text-xs text-ink-muted mt-1">Active monitoring across demographic, contextual, and temporal dimensions</p>
                  </div>
                  <div className="divide-y divide-hairline/50">
                    {biases.map((bias, i) => (
                      <div key={i} className="px-5 py-4">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-medium text-ink">{bias.type}</span>
                              <span className={`px-1.5 py-0.5 text-[10px] font-medium rounded ${
                                bias.severity === "high" ? "bg-red-100 text-red-700" :
                                bias.severity === "medium" ? "bg-amber-100 text-amber-700" :
                                "bg-gray-100 text-gray-600"
                              }`}>
                                {bias.severity}
                              </span>
                              <span className={`px-1.5 py-0.5 text-[10px] font-medium rounded ${
                                bias.status === "addressing" ? "bg-blue-100 text-blue-700" : "bg-green-100 text-green-700"
                              }`}>
                                {bias.status}
                              </span>
                            </div>
                            <p className="text-xs text-ink-muted mt-1">{bias.description}</p>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-medium text-ink">{bias.instances}</div>
                            <div className="text-[10px] text-ink-muted">instances</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-[10px] text-ink-muted">
                          <span>Last detected: {bias.lastDetected}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "patterns" && (
                <div className="bg-surface rounded-xl border border-hairline">
                  <div className="px-5 py-4 border-b border-hairline">
                    <h3 className="font-medium text-ink">Behavior Patterns Analysis</h3>
                    <p className="text-xs text-ink-muted mt-1">Identified patterns in AI response characteristics</p>
                  </div>
                  <div className="p-5 space-y-4">
                    {behaviorPatterns.map((bp) => (
                      <div key={bp.pattern} className="p-4 bg-canvas rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-ink">{bp.pattern}</span>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold text-ink">{bp.score}/100</span>
                            <span className="text-[10px] text-semantic-success">{bp.trend}</span>
                          </div>
                        </div>
                        <div className="w-full h-2 bg-surface rounded-full mb-2">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-gray-400 to-gray-600"
                            style={{ width: `${bp.score}%` }}
                          />
                        </div>
                        <p className="text-xs text-ink-muted">{bp.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "blindspots" && (
                <div className="bg-surface rounded-xl border border-hairline">
                  <div className="px-5 py-4 border-b border-hairline">
                    <h3 className="font-medium text-ink">Blind Spots & Improvement Areas</h3>
                    <p className="text-xs text-ink-muted mt-1">Areas where AI struggles with suggested improvements</p>
                  </div>
                  <div className="divide-y divide-hairline/50">
                    {blindSpots.map((spot, i) => (
                      <div key={i} className="px-5 py-4">
                        <div className="flex items-start gap-3">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                            spot.impact === "high" ? "bg-red-100 text-red-600" :
                            spot.impact === "medium" ? "bg-amber-100 text-amber-600" :
                            "bg-blue-100 text-blue-600"
                          }`}>
                            <AlertTriangle className="h-4 w-4" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-sm font-medium text-ink">{spot.area}</span>
                              <span className={`px-1.5 py-0.5 text-[10px] font-medium rounded ${
                                spot.impact === "high" ? "bg-red-100 text-red-700" :
                                spot.impact === "medium" ? "bg-amber-100 text-amber-700" :
                                "bg-blue-100 text-blue-700"
                              }`}>
                                {spot.impact} impact
                              </span>
                            </div>
                            <p className="text-xs text-ink-muted mb-2">{spot.description}</p>
                            <div className="flex items-center gap-1.5 text-[10px] text-green-600">
                              <Lightbulb className="h-3 w-3" />
                              <span className="font-medium">Suggestion:</span>
                              <span>{spot.suggestion}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "reasoning" && (
                <div className="bg-surface rounded-xl border border-hairline">
                  <div className="px-5 py-4 border-b border-hairline">
                    <h3 className="font-medium text-ink">Reasoning Trace Breakdown</h3>
                    <p className="text-xs text-ink-muted mt-1">Step-by-step decision process for a complex recommendation</p>
                  </div>
                  <div className="p-5">
                    <div className="relative">
                      <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-700" />
                      <div className="space-y-6">
                        {reasoningSteps.map((step) => (
                          <div key={step.step} className="flex gap-4 relative">
                            <div className="w-8 h-8 rounded-full bg-gray-500 text-white flex items-center justify-center text-xs font-medium flex-shrink-0 z-10">
                              {step.step}
                            </div>
                            <div className="flex-1 pb-2">
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-sm font-medium text-ink">{step.title}</span>
                                <span className="text-[10px] text-ink-muted">{step.duration}</span>
                              </div>
                              <p className="text-xs text-ink-muted">{step.detail}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="mt-6 p-3 bg-canvas rounded-lg">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-ink">Total Reasoning Time</span>
                        <span className="text-xs font-semibold text-ink">1.9s</span>
                      </div>
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-xs text-ink-muted">Steps completed</span>
                        <span className="text-xs text-ink-muted">5 of 5</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "journal" && (
                <div className="bg-surface rounded-xl border border-hairline">
                  <div className="px-5 py-4 border-b border-hairline">
                    <h3 className="font-medium text-ink">Reflection Journal</h3>
                    <p className="text-xs text-ink-muted mt-1">AI self-analysis and introspection entries</p>
                  </div>
                  <div className="divide-y divide-hairline/50">
                    {reflectionEntries.map((entry, i) => (
                      <div key={i} className="px-5 py-4">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-[10px] text-ink-muted">{entry.date}</span>
                          <span className="text-xs font-medium text-ink">{entry.title}</span>
                        </div>
                        <p className="text-xs text-ink-muted leading-relaxed">{entry.content}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right sidebar */}
            <div className="space-y-6">
              {/* Decision tree visual */}
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4">Decision Tree Overview</h3>
                <div className="space-y-3">
                  <div className="p-3 bg-canvas rounded-lg text-center">
                    <div className="text-xs font-medium text-ink mb-1">Root Decision</div>
                    <div className="text-[10px] text-ink-muted">Analyze Input</div>
                  </div>
                  <div className="flex justify-center"><div className="w-px h-3 bg-gray-300" /></div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="p-2 bg-canvas rounded-lg text-center">
                      <div className="text-[10px] font-medium text-ink">Data Path</div>
                      <div className="text-[10px] text-ink-muted">72% weight</div>
                    </div>
                    <div className="p-2 bg-canvas rounded-lg text-center">
                      <div className="text-[10px] font-medium text-ink">Context Path</div>
                      <div className="text-[10px] text-ink-muted">28% weight</div>
                    </div>
                  </div>
                  <div className="flex justify-center"><div className="w-px h-3 bg-gray-300" /></div>
                  <div className="grid grid-cols-3 gap-1">
                    <div className="p-2 bg-green-50 dark:bg-green-900/20 rounded-lg text-center">
                      <div className="text-[10px] font-medium text-green-700 dark:text-green-400">Confident</div>
                      <div className="text-[10px] text-green-600">68%</div>
                    </div>
                    <div className="p-2 bg-amber-50 dark:bg-amber-900/20 rounded-lg text-center">
                      <div className="text-[10px] font-medium text-amber-700 dark:text-amber-400">Moderate</div>
                      <div className="text-[10px] text-amber-600">24%</div>
                    </div>
                    <div className="p-2 bg-red-50 dark:bg-red-900/20 rounded-lg text-center">
                      <div className="text-[10px] font-medium text-red-700 dark:text-red-400">Uncertain</div>
                      <div className="text-[10px] text-red-600">8%</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bias severity breakdown */}
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4">Bias Severity Distribution</h3>
                <div className="space-y-3">
                  {[
                    { level: "Critical", count: 0, color: "bg-red-500" },
                    { level: "High", count: 0, color: "bg-orange-500" },
                    { level: "Medium", count: 5, color: "bg-amber-500" },
                    { level: "Low", count: 18, color: "bg-gray-400" },
                  ].map((item) => (
                    <div key={item.level} className="flex items-center gap-3">
                      <span className="text-xs text-ink-muted w-16">{item.level}</span>
                      <div className="flex-1 h-2 bg-canvas rounded-full">
                        <div
                          className={`h-full rounded-full ${item.color}`}
                          style={{ width: `${Math.min(item.count * 5, 100)}%` }}
                        />
                      </div>
                      <span className="text-xs font-medium text-ink w-8 text-right">{item.count}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Self-improvement goals */}
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4">Self-Improvement Goals</h3>
                <div className="space-y-3">
                  {[
                    { goal: "Reduce medium biases to 3", progress: 40, status: "In Progress" },
                    { goal: "Improve creativity score to 75", progress: 87, status: "Near Complete" },
                    { goal: "Add cross-cultural training data", progress: 15, status: "Planning" },
                    { goal: "Extend reasoning depth to 6 steps", progress: 70, status: "In Progress" },
                  ].map((item, i) => (
                    <div key={i} className="p-3 bg-canvas rounded-lg">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-medium text-ink">{item.goal}</span>
                      </div>
                      <div className="w-full h-1.5 bg-surface rounded-full mb-1.5">
                        <div
                          className="h-full rounded-full bg-gray-500"
                          style={{ width: `${item.progress}%` }}
                        />
                      </div>
                      <div className="flex items-center justify-between text-[10px] text-ink-muted">
                        <span>{item.progress}%</span>
                        <span>{item.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
