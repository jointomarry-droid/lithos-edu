"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  DashboardSidebar,
  DashboardHeader,
} from "@/components/layout/DashboardSidebar";
import {
  Sparkles,
  Target,
  TrendingUp,
  Eye,
  AlertTriangle,
  BarChart3,
  Sliders,
  Bookmark,
  Clock,
  RefreshCw,
  Download,
  Plus,
  ChevronDown,
  CheckCircle,
  XCircle,
  Zap,
  Activity,
} from "lucide-react";

const scenarios = [
  { id: 1, name: "Enrollment Surge 2027", status: "active", confidence: 82, horizon: "1 year", created: "2 days ago" },
  { id: 2, name: "AI Tutor Adoption", status: "active", confidence: 76, horizon: "6 months", created: "5 days ago" },
  { id: 3, name: "Fee Structure Reform", status: "completed", confidence: 91, horizon: "3 months", created: "1 week ago" },
  { id: 4, name: "Campus Expansion Impact", status: "active", confidence: 68, horizon: "5 years", created: "3 days ago" },
];

const confidenceLevels = [
  { horizon: "1 Week", confidence: 94, trend: "stable", predictions: 312 },
  { horizon: "1 Month", confidence: 81, trend: "up", predictions: 487 },
  { horizon: "1 Year", confidence: 67, trend: "up", predictions: 324 },
  { horizon: "5 Years", confidence: 42, trend: "down", predictions: 124 },
];

const foresightSignals = [
  { id: 1, signal: "Parent sentiment shifting toward AI-assisted learning", strength: 87, urgency: "high", category: "Market" },
  { id: 2, signal: "Competing schools launching digital transformation programs", strength: 79, urgency: "high", category: "Competition" },
  { id: 3, signal: "Government regulation on AI in education pending", strength: 65, urgency: "medium", category: "Regulatory" },
  { id: 4, signal: "Teacher union discussions about AI tool integration", strength: 58, urgency: "medium", category: "Internal" },
  { id: 5, signal: "New EdTech funding round in regional market", strength: 72, urgency: "low", category: "Market" },
];

const trendExtrapolations = [
  { trend: "Online Learning Adoption", current: 34, projected1Y: 52, projected3Y: 78, direction: "up" },
  { trend: "AI Tutoring Usage", current: 12, projected1Y: 28, projected3Y: 61, direction: "up" },
  { trend: "Traditional Classroom Hours", current: 85, projected1Y: 72, projected3Y: 54, direction: "down" },
  { trend: "Parent Satisfaction (Digital)", current: 67, projected1Y: 74, projected3Y: 82, direction: "up" },
];

const blackSwans = [
  { id: 1, event: "Major education policy overhaul", probability: 8, impact: 95, detected: "3 days ago", status: "monitoring" },
  { id: 2, event: "AI regulation banning certain tools", probability: 15, impact: 88, detected: "1 week ago", status: "monitoring" },
  { id: 3, event: "Cybersecurity breach at competitor", probability: 22, impact: 72, detected: "2 weeks ago", status: "passed" },
];

const forecastAccuracy = [
  { prediction: "Enrollment would reach 2,800", actual: "2,847", accuracy: 98, made: "Jan 2025" },
  { prediction: "Revenue growth of 15%", actual: "12.3%", accuracy: 82, made: "Dec 2024" },
  { prediction: "AI adoption by 30% of staff", actual: "27%", accuracy: 90, made: "Feb 2025" },
  { prediction: "New campus break-even in 18 months", actual: "In progress", accuracy: 74, made: "Mar 2025" },
];

const decisionImpacts = [
  { decision: "Invest in AI tutoring platform", shortTerm: "+$45K cost", longTerm: "+$280K revenue", timeframe: "18 months", confidence: 78 },
  { decision: "Hire 5 additional teachers", shortTerm: "+$180K cost", longTerm: "+15% retention", timeframe: "12 months", confidence: 85 },
  { decision: "Launch online campus", shortTerm: "+$120K investment", longTerm: "+$450K revenue", timeframe: "24 months", confidence: 62 },
];

const savedScenarios = [
  { id: 1, name: "Best Case: AI-First School", date: "Jul 5, 2026", confidence: 88, icon: "🔮" },
  { id: 2, name: "Worst Case: Regulatory Crackdown", date: "Jul 3, 2026", confidence: 34, icon: "⚠️" },
  { id: 3, name: "Baseline: Current Trajectory", date: "Jul 1, 2026", confidence: 92, icon: "📊" },
  { id: 4, name: "Disruption: New Competitor Entry", date: "Jun 28, 2026", confidence: 56, icon: "🌀" },
];

const stats = [
  { label: "Active Scenarios", value: "23", icon: Sparkles, color: "bg-fin-purple/10 text-fin-purple" },
  { label: "Predictions Made", value: "1,247", icon: Target, color: "bg-report-blue/10 text-report-blue" },
  { label: "Accuracy", value: "78.4%", icon: CheckCircle, color: "bg-semantic-success/10 text-semantic-success" },
  { label: "Black Swans Detected", value: "3", icon: AlertTriangle, color: "bg-semantic-error/10 text-semantic-error" },
  { label: "Trends Tracked", value: "89", icon: TrendingUp, color: "bg-fin-orange/10 text-fin-orange" },
  { label: "Scenarios Saved", value: "156", icon: Bookmark, color: "bg-fin-purple/10 text-fin-purple" },
];

export default function ProphecyPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("scenarios");

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/prophecy" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Prophecy"
          subtitle="Future scenario engine & strategic foresight"
          actions={
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-canvas border border-hairline rounded-lg text-xs text-ink-muted">
                <Download className="h-3.5 w-3.5" />
                Export
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-fin-purple text-white rounded-lg text-xs font-medium">
                <Plus className="h-3.5 w-3.5" />
                New Scenario
              </button>
            </div>
          }
        />

        <div className="p-6">
          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-surface rounded-xl p-4 border border-hairline">
                <div className={`w-9 h-9 rounded-lg ${stat.color} flex items-center justify-center mb-2`}>
                  <stat.icon className="h-4 w-4" />
                </div>
                <div className="text-xl font-medium text-ink">{stat.value}</div>
                <div className="text-[10px] text-ink-muted mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-1 bg-surface rounded-xl border border-hairline p-1 mb-6 w-fit">
            {[
              { id: "scenarios", label: "Scenario Builder" },
              { id: "foresight", label: "Strategic Foresight" },
              { id: "blackswan", label: "Black Swan Detector" },
              { id: "gallery", label: "Scenarios Gallery" },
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

          {/* Scenario Builder Tab */}
          {activeTab === "scenarios" && (
            <div className="grid lg:grid-cols-3 gap-6 mb-6">
              {/* Scenario Builder */}
              <div className="space-y-6">
                <div className="bg-surface rounded-xl border border-hairline p-5">
                  <div className="flex items-center gap-2 mb-4">
                    <Sliders className="h-4 w-4 text-fin-purple" />
                    <h3 className="font-medium text-ink">Scenario Parameters</h3>
                  </div>
                  <div className="space-y-4">
                    {[
                      { label: "Enrollment Growth Rate", min: -20, max: 50, value: 15, unit: "%" },
                      { label: "Budget Change", min: -30, max: 50, value: 10, unit: "%" },
                      { label: "AI Adoption Rate", min: 0, max: 100, value: 45, unit: "%" },
                      { label: "Market Competition", min: 1, max: 10, value: 6, unit: "/10" },
                    ].map((param) => (
                      <div key={param.label}>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs text-ink-muted">{param.label}</span>
                          <span className="text-sm font-medium text-ink">{param.value}{param.unit}</span>
                        </div>
                        <input
                          type="range"
                          min={param.min}
                          max={param.max}
                          defaultValue={param.value}
                          className="w-full h-1.5 bg-canvas rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-fin-purple [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:shadow-md"
                        />
                      </div>
                    ))}
                  </div>
                  <button className="w-full mt-4 flex items-center justify-center gap-2 py-2.5 bg-fin-purple hover:bg-fin-purple/90 text-white text-sm font-medium rounded-lg transition-colors">
                    <Sparkles className="h-4 w-4" />
                    Generate Scenario
                  </button>
                </div>

                {/* Active Scenarios */}
                <div className="bg-surface rounded-xl border border-hairline p-5">
                  <h3 className="font-medium text-ink mb-4">Active Scenarios</h3>
                  <div className="space-y-2">
                    {scenarios.map((s) => (
                      <div key={s.id} className="p-3 bg-canvas rounded-lg">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-medium text-ink">{s.name}</span>
                          <div className={`w-1.5 h-1.5 rounded-full ${s.status === "active" ? "bg-fin-purple animate-pulse" : "bg-semantic-success"}`} />
                        </div>
                        <div className="flex items-center gap-2 text-[10px] text-ink-muted">
                          <span>Confidence: {s.confidence}%</span>
                          <span>·</span>
                          <span>{s.horizon}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Prediction Confidence & Trend Extrapolation */}
              <div className="lg:col-span-2 space-y-6">
                {/* Prediction Confidence by Horizon */}
                <div className="bg-surface rounded-xl border border-hairline p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="font-medium text-ink">Prediction Confidence by Horizon</h3>
                      <p className="text-xs text-ink-muted mt-1">Confidence levels decrease with time distance</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-4 gap-4">
                    {confidenceLevels.map((level, i) => (
                      <div key={level.horizon} className="text-center">
                        <div className="relative mx-auto w-20 h-20 mb-3">
                          <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                            <circle cx="50" cy="50" r="40" fill="none" stroke="var(--color-canvas)" strokeWidth="8" />
                            <circle
                              cx="50" cy="50" r="40" fill="none"
                              stroke={level.confidence >= 80 ? "var(--color-semantic-success)" : level.confidence >= 60 ? "var(--color-fin-purple)" : "var(--color-fin-orange)"}
                              strokeWidth="8"
                              strokeLinecap="round"
                              strokeDasharray={`${level.confidence * 2.51} ${251 - level.confidence * 2.51}`}
                              strokeDashoffset="62.75"
                            />
                          </svg>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-lg font-medium text-ink">{level.confidence}%</span>
                          </div>
                        </div>
                        <div className="text-xs font-medium text-ink">{level.horizon}</div>
                        <div className="text-[10px] text-ink-muted">{level.predictions} predictions</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Trend Extrapolation */}
                <div className="bg-surface rounded-xl border border-hairline p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <TrendingUp className="h-4 w-4 text-fin-purple" />
                    <h3 className="font-medium text-ink">Trend Extrapolation</h3>
                  </div>
                  <div className="space-y-4">
                    {trendExtrapolations.map((trend) => (
                      <div key={trend.trend} className="p-3 bg-canvas rounded-xl">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-sm font-medium text-ink">{trend.trend}</span>
                          <div className={`flex items-center gap-1 ${trend.direction === "up" ? "text-semantic-success" : "text-semantic-error"}`}>
                            {trend.direction === "up" ? <TrendingUp className="h-3 w-3" /> : <TrendingUp className="h-3 w-3 rotate-180" />}
                            <span className="text-[10px] font-medium">{trend.direction}</span>
                          </div>
                        </div>
                        <div className="grid grid-cols-3 gap-3">
                          <div className="text-center">
                            <div className="text-[10px] text-ink-muted mb-1">Current</div>
                            <div className="text-sm font-medium text-ink">{trend.current}%</div>
                          </div>
                          <div className="text-center">
                            <div className="text-[10px] text-ink-muted mb-1">1 Year</div>
                            <div className={`text-sm font-medium ${trend.direction === "up" ? "text-semantic-success" : "text-semantic-error"}`}>{trend.projected1Y}%</div>
                          </div>
                          <div className="text-center">
                            <div className="text-[10px] text-ink-muted mb-1">3 Years</div>
                            <div className={`text-sm font-medium ${trend.direction === "up" ? "text-semantic-success" : "text-semantic-error"}`}>{trend.projected3Y}%</div>
                          </div>
                        </div>
                        {/* Timeline visualization */}
                        <div className="relative mt-3 h-2 bg-surface rounded-full overflow-hidden">
                          <div className="absolute left-0 top-0 h-full bg-fin-purple/30 rounded-full" style={{ width: `${trend.current}%` }} />
                          <motion.div
                            className="absolute top-0 h-full bg-fin-purple rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: `${trend.projected1Y}%` }}
                            transition={{ duration: 1 }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Forecasting Accuracy */}
                <div className="bg-surface rounded-xl border border-hairline p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <BarChart3 className="h-4 w-4 text-fin-purple" />
                    <h3 className="font-medium text-ink">Forecasting Accuracy Tracker</h3>
                  </div>
                  <div className="space-y-3">
                    {forecastAccuracy.map((item, i) => (
                      <div key={i} className="flex items-center justify-between p-3 bg-canvas rounded-xl">
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-ink truncate">{item.prediction}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-[10px] text-ink-muted">Actual: {item.actual}</span>
                            <span className="text-[10px] text-ink-tertiary">Made: {item.made}</span>
                          </div>
                        </div>
                        <div className={`ml-4 px-2.5 py-1 rounded text-xs font-medium ${
                          item.accuracy >= 90 ? "bg-semantic-success/10 text-semantic-success" :
                          item.accuracy >= 75 ? "bg-fin-purple/10 text-fin-purple" :
                          "bg-fin-orange/10 text-fin-orange"
                        }`}>
                          {item.accuracy}%
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Strategic Foresight Tab */}
          {activeTab === "foresight" && (
            <div className="grid lg:grid-cols-2 gap-6">
              <div className="bg-surface rounded-xl border border-hairline">
                <div className="px-5 py-4 border-b border-hairline flex items-center gap-2">
                  <Eye className="h-5 w-5 text-fin-purple" />
                  <h3 className="font-medium text-ink">Early Warning Signals</h3>
                </div>
                <div className="divide-y divide-hairline/50">
                  {foresightSignals.map((signal) => (
                    <div key={signal.id} className="px-5 py-4 hover:bg-canvas/50 transition-colors">
                      <div className="flex items-start justify-between">
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-ink">{signal.signal}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${
                              signal.urgency === "high" ? "bg-semantic-error/10 text-semantic-error" :
                              signal.urgency === "medium" ? "bg-fin-orange/10 text-fin-orange" :
                              "bg-canvas text-ink-muted"
                            }`}>
                              {signal.urgency}
                            </span>
                            <span className="text-[10px] text-ink-muted">{signal.category}</span>
                          </div>
                        </div>
                        <div className="ml-4 text-right">
                          <div className="text-sm font-medium text-fin-purple">{signal.strength}%</div>
                          <div className="text-[10px] text-ink-muted">strength</div>
                        </div>
                      </div>
                      <div className="w-full h-1.5 bg-canvas rounded-full mt-2 overflow-hidden">
                        <motion.div
                          className={`h-full rounded-full ${signal.strength >= 80 ? "bg-semantic-error" : signal.strength >= 60 ? "bg-fin-orange" : "bg-fin-purple"}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${signal.strength}%` }}
                          transition={{ duration: 0.8 }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Decision Impact Simulator */}
              <div className="bg-surface rounded-xl border border-hairline p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Zap className="h-4 w-4 text-fin-purple" />
                  <h3 className="font-medium text-ink">Decision Impact Simulator</h3>
                </div>
                <div className="space-y-4">
                  {decisionImpacts.map((item, i) => (
                    <div key={i} className="p-4 bg-canvas rounded-xl">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-sm font-medium text-ink">{item.decision}</h4>
                        <span className="text-xs font-medium text-fin-purple">{item.confidence}% conf</span>
                      </div>
                      <div className="grid grid-cols-3 gap-3">
                        <div className="text-center p-2 bg-surface rounded-lg">
                          <div className="text-[10px] text-ink-muted mb-1">Short-term</div>
                          <div className="text-xs font-medium text-semantic-error">{item.shortTerm}</div>
                        </div>
                        <div className="text-center p-2 bg-surface rounded-lg">
                          <div className="text-[10px] text-ink-muted mb-1">Long-term</div>
                          <div className="text-xs font-medium text-semantic-success">{item.longTerm}</div>
                        </div>
                        <div className="text-center p-2 bg-surface rounded-lg">
                          <div className="text-[10px] text-ink-muted mb-1">Timeframe</div>
                          <div className="text-xs font-medium text-ink">{item.timeframe}</div>
                        </div>
                      </div>
                      {/* Timeline visualization */}
                      <div className="relative mt-3 flex items-center gap-2">
                        <div className="flex-1 h-1 bg-semantic-error/30 rounded-full" />
                        <div className="w-2 h-2 rounded-full bg-fin-purple" />
                        <div className="flex-1 h-1 bg-semantic-success/30 rounded-full" />
                        <span className="text-[9px] text-ink-tertiary ml-1">Now → Future</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Black Swan Detector Tab */}
          {activeTab === "blackswan" && (
            <div className="bg-surface rounded-xl border border-hairline">
              <div className="px-5 py-4 border-b border-hairline flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-semantic-error" />
                  <h3 className="font-medium text-ink">Black Swan Detector</h3>
                </div>
                <span className="text-xs text-ink-muted">Low-probability, high-impact events</span>
              </div>
              <div className="divide-y divide-hairline/50">
                {blackSwans.map((swan) => (
                  <div key={swan.id} className="px-5 py-5 hover:bg-canvas/50 transition-colors">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="text-sm font-medium text-ink">{swan.event}</h4>
                        <p className="text-[10px] text-ink-muted mt-1">Detected: {swan.detected}</p>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                        swan.status === "monitoring" ? "bg-fin-orange/10 text-fin-orange" : "bg-semantic-success/10 text-semantic-success"
                      }`}>
                        {swan.status}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[10px] text-ink-muted">Probability</span>
                          <span className="text-xs font-medium text-fin-orange">{swan.probability}%</span>
                        </div>
                        <div className="w-full h-2 bg-canvas rounded-full overflow-hidden">
                          <motion.div
                            className="h-full rounded-full bg-fin-orange"
                            initial={{ width: 0 }}
                            animate={{ width: `${swan.probability}%` }}
                            transition={{ duration: 0.8 }}
                          />
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[10px] text-ink-muted">Impact</span>
                          <span className="text-xs font-medium text-semantic-error">{swan.impact}%</span>
                        </div>
                        <div className="w-full h-2 bg-canvas rounded-full overflow-hidden">
                          <motion.div
                            className="h-full rounded-full bg-semantic-error"
                            initial={{ width: 0 }}
                            animate={{ width: `${swan.impact}%` }}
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

          {/* Scenarios Gallery Tab */}
          {activeTab === "gallery" && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {savedScenarios.map((s) => (
                <motion.div
                  key={s.id}
                  className="bg-surface rounded-xl border border-hairline p-5 cursor-pointer hover:border-fin-purple/30 transition-colors"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="text-3xl mb-3">{s.icon}</div>
                  <h4 className="text-sm font-medium text-ink mb-2">{s.name}</h4>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-ink-muted">{s.date}</span>
                    <span className={`text-xs font-medium ${s.confidence >= 80 ? "text-semantic-success" : s.confidence >= 50 ? "text-fin-purple" : "text-fin-orange"}`}>
                      {s.confidence}% conf
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-canvas rounded-full mt-3 overflow-hidden">
                    <motion.div
                      className={`h-full rounded-full ${s.confidence >= 80 ? "bg-semantic-success" : s.confidence >= 50 ? "bg-fin-purple" : "bg-fin-orange"}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${s.confidence}%` }}
                      transition={{ duration: 0.8 }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
