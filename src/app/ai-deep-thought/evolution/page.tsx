"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  DashboardSidebar,
  DashboardHeader,
} from "@/components/layout/DashboardSidebar";
import {
  GitBranch,
  TrendingUp,
  Clock,
  Zap,
  Star,
  Target,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle,
  XCircle,
  AlertTriangle,
  RefreshCw,
  ChevronDown,
  ChevronRight,
  Sparkles,
  Cpu,
  Database,
  Shield,
  Brain,
  BarChart3,
  Layers,
} from "lucide-react";

const evolutionStats = [
  { label: "Current Version", value: "v5.2.1", change: "Stable release", icon: GitBranch, color: "bg-amber-500/10 text-amber-600" },
  { label: "Total Versions", value: "847", change: "Since v1.0", icon: Layers, color: "bg-blue-500/10 text-blue-600" },
  { label: "Major Milestones", value: "42", change: "12 this year", icon: Star, color: "bg-purple-500/10 text-purple-600" },
  { label: "Capability Growth", value: "+340%", change: "Since v1.0", icon: TrendingUp, color: "bg-green-500/10 text-green-600" },
  { label: "Active Features", value: "1,247", change: "+89 this quarter", icon: Zap, color: "bg-orange-500/10 text-orange-600" },
  { label: "Retired Features", value: "89", change: "Last 2 years", icon: XCircle, color: "bg-red-500/10 text-red-500" },
];

const versionTimeline = [
  { version: "v5.2.1", date: "Dec 2025", type: "patch", capabilities: ["Bug fixes", "Performance optimizations", "Memory leak fixes"] },
  { version: "v5.2.0", date: "Nov 2025", type: "minor", capabilities: ["Advanced sentiment analysis", "Multi-language support", "Real-time collaboration"] },
  { version: "v5.0.0", date: "Sep 2025", type: "major", capabilities: ["Self-improving algorithms", "Autonomous decision making", "Cross-department correlation engine"] },
  { version: "v4.8.0", date: "Jul 2025", type: "minor", capabilities: ["Predictive analytics v2", "Parent communication AI", "Automated report generation"] },
  { version: "v4.5.0", date: "Apr 2025", type: "minor", capabilities: ["Knowledge graph integration", "Real-time attendance tracking", "Grade prediction models"] },
  { version: "v4.0.0", date: "Jan 2025", type: "major", capabilities: ["Multi-modal processing", "Voice assistant integration", "Advanced bias detection"] },
  { version: "v3.0.0", date: "Jun 2024", type: "major", capabilities: ["Context-aware responses", "Memory system", "Workflow automation"] },
  { version: "v2.0.0", date: "Dec 2023", type: "major", capabilities: ["Natural language understanding", "Basic predictions", "Report templates"] },
  { version: "v1.0.0", date: "Jun 2023", type: "major", capabilities: ["Initial release", "Basic Q&A", "Data retrieval"] },
];

const capabilityGrowth = [
  { month: "Jun 2023", score: 15, version: "v1.0" },
  { month: "Dec 2023", score: 32, version: "v2.0" },
  { month: "Jun 2024", score: 54, version: "v3.0" },
  { month: "Jan 2025", score: 72, version: "v4.0" },
  { month: "Apr 2025", score: 81, version: "v4.5" },
  { month: "Jul 2025", score: 88, version: "v4.8" },
  { month: "Sep 2025", score: 95, version: "v5.0" },
  { month: "Nov 2025", score: 98, version: "v5.2" },
  { month: "Dec 2025", score: 100, version: "v5.2.1" },
];

const milestones = [
  { title: "First Successful Prediction", date: "Aug 2023", description: "Accurately predicted student dropout risk with 67% accuracy", version: "v1.2", impact: "high" },
  { title: "First Autonomous Decision", date: "Mar 2024", description: "Independently recommended and implemented attendance intervention", version: "v2.8", impact: "critical" },
  { title: "First Self-Correction", date: "Sep 2024", description: "Identified and corrected its own prediction bias without human intervention", version: "v3.5", impact: "critical" },
  { title: "Cross-Department Integration", date: "Jan 2025", description: "Successfully correlated academic, financial, and attendance data", version: "v4.0", impact: "high" },
  { title: "Natural Language Reports", date: "May 2025", description: "Generated human-quality narrative reports automatically", version: "v4.4", impact: "medium" },
  { title: "Real-time Processing", date: "Sep 2025", description: "Achieved sub-second response times for complex queries", version: "v5.0", impact: "high" },
];

const performanceTrends = [
  { metric: "Response Speed", v1: "2.3s", current: "0.4s", change: "-83%", trend: "down" },
  { metric: "Accuracy", v1: "67%", current: "94%", change: "+27%", trend: "up" },
  { metric: "Memory Efficiency", v1: "1.2 GB", current: "0.3 GB", change: "-75%", trend: "down" },
  { metric: "Concurrent Users", v1: "10", current: "500", change: "+4900%", trend: "up" },
  { metric: "Languages Supported", v1: "1", current: "12", change: "+1100%", trend: "up" },
  { metric: "Data Sources", v1: "3", current: "47", change: "+1467%", trend: "up" },
];

const evolutionBranches = [
  { feature: "Natural Language", parent: "Core Engine", children: ["Sentiment Analysis", "Multi-language", "Context Awareness"], status: "active" },
  { feature: "Predictions", parent: "Analytics", children: ["Grade Prediction", "Dropout Risk", "Resource Forecast"], status: "active" },
  { feature: "Reports", parent: "Output", children: ["Auto Generation", "Narrative Writing", "Visual Dashboards"], status: "active" },
  { feature: "Voice", parent: "Input", children: ["Speech Recognition", "Voice Commands", "Audio Reports"], status: "active" },
  { feature: "Legacy Parser", parent: "Input", children: ["PDF Reader", "CSV Import"], status: "deprecated" },
];

const roadmap = [
  { feature: "Autonomous Learning", estimated: "Q2 2026", confidence: 85, description: "Self-directed improvement from new data patterns" },
  { feature: "Multi-school Federation", estimated: "Q3 2026", confidence: 70, description: "Collaborative learning across school networks" },
  { feature: "Emotional Intelligence v2", estimated: "Q1 2026", confidence: 92, description: "Advanced empathy and emotional context understanding" },
  { feature: "Real-time Translation", estimated: "Q2 2026", confidence: 88, description: "Live multilingual parent-teacher communication" },
  { feature: "Predictive Intervention", estimated: "Q4 2026", confidence: 60, description: "Proactive student support before issues arise" },
];

const retiredFeatures = [
  { feature: "Legacy Report Templates", retired: "v3.0", reason: "Replaced by AI-generated reports", impact: "minimal" },
  { feature: "Basic FAQ Bot", retired: "v2.5", reason: "Superseded by NLU engine", impact: "low" },
  { feature: "Manual Data Entry Assist", retired: "v4.0", reason: "Automated data pipeline", impact: "minimal" },
  { feature: "Simple Grade Calculator", retired: "v3.2", reason: "Integrated into prediction engine", impact: "low" },
  { feature: "Static Dashboard Widgets", retired: "v4.5", reason: "Dynamic AI-powered dashboards", impact: "minimal" },
];

export default function EvolutionPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState<"timeline" | "growth" | "milestones" | "performance" | "branches" | "roadmap" | "retired">("timeline");
  const [expandedVersion, setExpandedVersion] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/evolution" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Evolution Tracker"
          subtitle="Version history, capability growth, and evolutionary milestones"
          actions={
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-canvas border border-hairline rounded-lg text-xs text-ink-muted">
                <RefreshCw className="h-3.5 w-3.5" />
                Refresh
              </button>
            </div>
          }
        />

        <div className="p-6">
          {/* Evolution header */}
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-xl border border-amber-200 dark:border-amber-800 p-6 mb-6">
            <div className="flex items-center gap-6">
              <div className="relative">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg">
                  <GitBranch className="h-10 w-10 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <CheckCircle className="h-3.5 w-3.5 text-white" />
                </div>
              </div>
              <div className="flex-1">
                <h2 className="text-lg font-semibold text-ink mb-1">Evolution Active</h2>
                <p className="text-sm text-ink-muted mb-3">Tracking continuous improvement from v1.0 to v5.2.1 across 847 versions.</p>
                <div className="flex items-center gap-4 text-xs text-ink-muted">
                  <span className="flex items-center gap-1"><span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" /> Active Development</span>
                  <span>Latest: v5.2.1 (Dec 2025)</span>
                  <span>Next: v5.3.0 (Jan 2026)</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-ink">340%</div>
                <div className="text-xs text-semantic-success">Capability growth since v1.0</div>
              </div>
            </div>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 lg:grid-cols-6 gap-4 mb-6">
            {evolutionStats.map((stat) => (
              <div key={stat.label} className="bg-surface rounded-xl p-4 border border-hairline">
                <div className="flex items-center gap-2 mb-2">
                  <div className={`w-8 h-8 rounded-lg ${stat.color} flex items-center justify-center`}>
                    <stat.icon className="h-4 w-4" />
                  </div>
                  <span className="text-[10px] text-ink-muted">{stat.label}</span>
                </div>
                <div className="text-xl font-semibold text-ink">{stat.value}</div>
                <div className="text-[10px] text-ink-muted mt-1">{stat.change}</div>
              </div>
            ))}
          </div>

          {/* Tab navigation */}
          <div className="flex gap-1 mb-6 bg-surface rounded-lg border border-hairline p-1 w-fit">
            {[
              { key: "timeline" as const, label: "Version Timeline" },
              { key: "growth" as const, label: "Capability Growth" },
              { key: "milestones" as const, label: "Milestones" },
              { key: "performance" as const, label: "Performance" },
              { key: "branches" as const, label: "Evolution Tree" },
              { key: "roadmap" as const, label: "Future Roadmap" },
              { key: "retired" as const, label: "Retired Features" },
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
              {activeTab === "timeline" && (
                <div className="bg-surface rounded-xl border border-hairline">
                  <div className="px-5 py-4 border-b border-hairline">
                    <h3 className="font-medium text-ink">Version Timeline</h3>
                    <p className="text-xs text-ink-muted mt-1">Complete history from v1.0 to current version</p>
                  </div>
                  <div className="p-5">
                    <div className="relative">
                      <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-amber-400 to-amber-600" />
                      <div className="space-y-6">
                        {versionTimeline.map((v, i) => (
                          <div key={v.version} className="flex gap-4 relative">
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 z-10 ${
                              v.type === "major" ? "bg-amber-500 text-white" :
                              v.type === "minor" ? "bg-amber-200 text-amber-800" :
                              "bg-gray-200 text-gray-600"
                            }`}>
                              <span className="text-[10px] font-bold">{v.version.split('.').slice(0, 2).join('.')}</span>
                            </div>
                            <div className="flex-1 pb-2">
                              <div className="flex items-center justify-between mb-1">
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-semibold text-ink">{v.version}</span>
                                  <span className={`px-1.5 py-0.5 text-[10px] font-medium rounded ${
                                    v.type === "major" ? "bg-amber-100 text-amber-700" :
                                    v.type === "minor" ? "bg-blue-100 text-blue-700" :
                                    "bg-gray-100 text-gray-600"
                                  }`}>
                                    {v.type}
                                  </span>
                                </div>
                                <span className="text-[10px] text-ink-muted">{v.date}</span>
                              </div>
                              <div
                                className="cursor-pointer"
                                onClick={() => setExpandedVersion(expandedVersion === v.version ? null : v.version)}
                              >
                                {expandedVersion === v.version ? (
                                  <ChevronDown className="h-3.5 w-3.5 text-ink-muted inline" />
                                ) : (
                                  <ChevronRight className="h-3.5 w-3.5 text-ink-muted inline" />
                                )}
                                <span className="text-xs text-ink-muted ml-1">{v.capabilities.length} capabilities added</span>
                              </div>
                              {expandedVersion === v.version && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: "auto" }}
                                  className="mt-2 p-3 bg-canvas rounded-lg"
                                >
                                  <div className="text-xs font-medium text-ink mb-2">Capabilities:</div>
                                  <ul className="space-y-1">
                                    {v.capabilities.map((cap, j) => (
                                      <li key={j} className="text-xs text-ink-muted flex items-center gap-1.5">
                                        <CheckCircle className="h-3 w-3 text-green-500" />
                                        {cap}
                                      </li>
                                    ))}
                                  </ul>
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

              {activeTab === "growth" && (
                <div className="bg-surface rounded-xl border border-hairline">
                  <div className="px-5 py-4 border-b border-hairline">
                    <h3 className="font-medium text-ink">Capability Growth Chart</h3>
                    <p className="text-xs text-ink-muted mt-1">Capability score progression over time</p>
                  </div>
                  <div className="p-5">
                    <div className="relative h-64">
                      <div className="absolute left-0 top-0 bottom-0 w-12 flex flex-col justify-between text-[10px] text-ink-muted">
                        <span>100</span>
                        <span>75</span>
                        <span>50</span>
                        <span>25</span>
                        <span>0</span>
                      </div>
                      <div className="absolute left-12 right-0 top-0 bottom-0 border-l border-b border-hairline">
                        <svg className="w-full h-full" viewBox="0 0 600 200" preserveAspectRatio="none">
                          <defs>
                            <linearGradient id="growthGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                              <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.3" />
                              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
                            </linearGradient>
                          </defs>
                          <path
                            d={`M0,${200 - capabilityGrowth[0].score * 2} ${capabilityGrowth.map((p, i) => `L${i * 75},${200 - p.score * 2}`).join(' ')} L600,200 L0,200 Z`}
                            fill="url(#growthGradient)"
                          />
                          <polyline
                            points={capabilityGrowth.map((p, i) => `${i * 75},${200 - p.score * 2}`).join(' ')}
                            fill="none"
                            stroke="#f59e0b"
                            strokeWidth="2"
                          />
                          {capabilityGrowth.map((p, i) => (
                            <circle
                              key={i}
                              cx={i * 75}
                              cy={200 - p.score * 2}
                              r="4"
                              fill="#f59e0b"
                              stroke="white"
                              strokeWidth="2"
                            />
                          ))}
                        </svg>
                      </div>
                    </div>
                    <div className="flex justify-between mt-2 ml-12 text-[10px] text-ink-muted">
                      {capabilityGrowth.map((p, i) => (
                        <span key={i}>{p.version}</span>
                      ))}
                    </div>
                    <div className="grid grid-cols-3 gap-4 mt-6">
                      {[
                        { label: "Starting Score", value: "15/100", sub: "v1.0" },
                        { label: "Current Score", value: "100/100", sub: "v5.2.1" },
                        { label: "Growth Rate", value: "+14%/version", sub: "Average" },
                      ].map((item) => (
                        <div key={item.label} className="p-3 bg-canvas rounded-lg text-center">
                          <div className="text-sm font-semibold text-ink">{item.value}</div>
                          <div className="text-[10px] text-ink-muted">{item.label}</div>
                          <div className="text-[10px] text-ink-tertiary">{item.sub}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "milestones" && (
                <div className="bg-surface rounded-xl border border-hairline">
                  <div className="px-5 py-4 border-b border-hairline">
                    <h3 className="font-medium text-ink">Evolution Milestones</h3>
                    <p className="text-xs text-ink-muted mt-1">Major breakthroughs and achievements</p>
                  </div>
                  <div className="divide-y divide-hairline/50">
                    {milestones.map((m, i) => (
                      <div key={i} className="px-5 py-4">
                        <div className="flex items-start gap-3">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                            m.impact === "critical" ? "bg-amber-100 text-amber-600" :
                            m.impact === "high" ? "bg-blue-100 text-blue-600" :
                            "bg-gray-100 text-gray-600"
                          }`}>
                            <Star className="h-5 w-5" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-sm font-medium text-ink">{m.title}</span>
                              <span className="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-[10px] font-medium rounded">
                                {m.version}
                              </span>
                            </div>
                            <p className="text-xs text-ink-muted mb-1">{m.description}</p>
                            <div className="text-[10px] text-ink-muted">{m.date}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "performance" && (
                <div className="bg-surface rounded-xl border border-hairline">
                  <div className="px-5 py-4 border-b border-hairline">
                    <h3 className="font-medium text-ink">Performance Trends</h3>
                    <p className="text-xs text-ink-muted mt-1">Key metrics comparing v1.0 to current version</p>
                  </div>
                  <div className="divide-y divide-hairline/50">
                    {performanceTrends.map((pt) => (
                      <div key={pt.metric} className="px-5 py-4">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="text-sm font-medium text-ink mb-2">{pt.metric}</div>
                            <div className="flex items-center gap-6 text-xs">
                              <div>
                                <span className="text-ink-muted">v1.0: </span>
                                <span className="font-medium text-ink">{pt.v1}</span>
                              </div>
                              <div>
                                <span className="text-ink-muted">Current: </span>
                                <span className="font-medium text-ink">{pt.current}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-1">
                            {pt.trend === "up" ? (
                              <ArrowUpRight className="h-4 w-4 text-green-500" />
                            ) : (
                              <ArrowDownRight className="h-4 w-4 text-green-500" />
                            )}
                            <span className="text-sm font-semibold text-green-600">{pt.change}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "branches" && (
                <div className="bg-surface rounded-xl border border-hairline">
                  <div className="px-5 py-4 border-b border-hairline">
                    <h3 className="font-medium text-ink">Evolution Tree</h3>
                    <p className="text-xs text-ink-muted mt-1">Branching diagram of feature evolution</p>
                  </div>
                  <div className="p-5 space-y-4">
                    {evolutionBranches.map((branch) => (
                      <div key={branch.feature} className="p-4 bg-canvas rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <GitBranch className="h-4 w-4 text-amber-500" />
                          <span className="text-sm font-medium text-ink">{branch.feature}</span>
                          <span className="text-[10px] text-ink-muted">← {branch.parent}</span>
                          <span className={`px-1.5 py-0.5 text-[10px] font-medium rounded ml-auto ${
                            branch.status === "active" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                          }`}>
                            {branch.status}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-2 ml-6">
                          {branch.children.map((child) => (
                            <div key={child} className="flex items-center gap-1.5 text-xs text-ink-muted">
                              <span className="w-2 h-2 bg-amber-300 rounded-full" />
                              {child}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "roadmap" && (
                <div className="bg-surface rounded-xl border border-hairline">
                  <div className="px-5 py-4 border-b border-hairline">
                    <h3 className="font-medium text-ink">Future Roadmap</h3>
                    <p className="text-xs text-ink-muted mt-1">Planned capabilities with estimated delivery dates</p>
                  </div>
                  <div className="divide-y divide-hairline/50">
                    {roadmap.map((r, i) => (
                      <div key={i} className="px-5 py-4">
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center flex-shrink-0">
                            <Target className="h-5 w-5" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-sm font-medium text-ink">{r.feature}</span>
                              <span className="px-1.5 py-0.5 bg-amber-100 text-amber-700 text-[10px] font-medium rounded">
                                {r.estimated}
                              </span>
                            </div>
                            <p className="text-xs text-ink-muted mb-2">{r.description}</p>
                            <div className="flex items-center gap-2">
                              <div className="w-32 h-1.5 bg-canvas rounded-full">
                                <div
                                  className="h-full rounded-full bg-amber-500"
                                  style={{ width: `${r.confidence}%` }}
                                />
                              </div>
                              <span className="text-[10px] text-ink-muted">{r.confidence}% confidence</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "retired" && (
                <div className="bg-surface rounded-xl border border-hairline">
                  <div className="px-5 py-4 border-b border-hairline">
                    <h3 className="font-medium text-ink">Feature Decommission Log</h3>
                    <p className="text-xs text-ink-muted mt-1">Retired features and their replacement status</p>
                  </div>
                  <div className="divide-y divide-hairline/50">
                    {retiredFeatures.map((f, i) => (
                      <div key={i} className="px-5 py-4">
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 rounded-lg bg-red-100 text-red-500 flex items-center justify-center flex-shrink-0">
                            <XCircle className="h-4 w-4" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-sm font-medium text-ink">{f.feature}</span>
                              <span className="px-1.5 py-0.5 bg-gray-100 text-gray-600 text-[10px] font-medium rounded">
                                Retired in {f.retired}
                              </span>
                            </div>
                            <p className="text-xs text-ink-muted">{f.reason}</p>
                            <div className="text-[10px] text-ink-muted mt-1">Impact: {f.impact}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right sidebar */}
            <div className="space-y-6">
              {/* Version progress */}
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4">Version Progress</h3>
                <div className="space-y-3">
                  <div className="p-3 bg-canvas rounded-lg">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-medium text-ink">Current: v5.2.1</span>
                      <span className="text-[10px] text-semantic-success">Stable</span>
                    </div>
                    <div className="w-full h-1.5 bg-surface rounded-full">
                      <div className="h-full rounded-full bg-amber-500" style={{ width: "85%" }} />
                    </div>
                    <div className="text-[10px] text-ink-muted mt-1">85% to v5.3.0</div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="p-2 bg-canvas rounded-lg text-center">
                      <div className="text-xs font-medium text-ink">847</div>
                      <div className="text-[10px] text-ink-muted">Total Versions</div>
                    </div>
                    <div className="p-2 bg-canvas rounded-lg text-center">
                      <div className="text-xs font-medium text-ink">42</div>
                      <div className="text-[10px] text-ink-muted">Major Releases</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Growth chart mini */}
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4">Growth Snapshot</h3>
                <div className="relative h-32">
                  <svg className="w-full h-full" viewBox="0 0 200 80" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="miniGrowth" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d={`M0,${80 - capabilityGrowth[0].score * 0.8} ${capabilityGrowth.map((p, i) => `L${i * 25},${80 - p.score * 0.8}`).join(' ')} L200,80 L0,80 Z`}
                      fill="url(#miniGrowth)"
                    />
                    <polyline
                      points={capabilityGrowth.map((p, i) => `${i * 25},${80 - p.score * 0.8}`).join(' ')}
                      fill="none"
                      stroke="#f59e0b"
                      strokeWidth="2"
                    />
                  </svg>
                </div>
                <div className="flex items-center justify-between text-[10px] text-ink-muted mt-2">
                  <span>v1.0 → v5.2.1</span>
                  <span className="font-medium text-amber-600">+340%</span>
                </div>
              </div>

              {/* Feature count */}
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4">Feature Status</h3>
                <div className="space-y-3">
                  {[
                    { label: "Active Features", value: 1247, color: "bg-green-500", total: 1336 },
                    { label: "Retired Features", value: 89, color: "bg-red-500", total: 1336 },
                    { label: "Beta Features", value: 34, color: "bg-amber-500", total: 1336 },
                    { label: "Deprecated", value: 12, color: "bg-gray-400", total: 1336 },
                  ].map((item) => (
                    <div key={item.label}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-ink-muted">{item.label}</span>
                        <span className="text-xs font-medium text-ink">{item.value}</span>
                      </div>
                      <div className="w-full h-1.5 bg-canvas rounded-full">
                        <div
                          className={`h-full rounded-full ${item.color}`}
                          style={{ width: `${(item.value / item.total) * 100}%` }}
                        />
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
