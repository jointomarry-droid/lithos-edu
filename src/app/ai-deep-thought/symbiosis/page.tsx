"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  DashboardSidebar,
  DashboardHeader,
} from "@/components/layout/DashboardSidebar";
import {
  Users,
  Handshake,
  Heart,
  ArrowRightLeft,
  Shield,
  Zap,
  TrendingUp,
  RefreshCw,
  Download,
  Filter,
  Target,
  Brain,
  User,
  MessageCircle,
  Activity,
  CheckCircle,
  AlertTriangle,
  Star,
  Lightbulb,
} from "lucide-react";

const collaborationMap = [
  { task: "Student Risk Assessment", human: 30, ai: 70, domain: "Academic" },
  { task: "Parent Communication Draft", human: 60, ai: 40, domain: "Communication" },
  { task: "Schedule Optimization", human: 20, ai: 80, domain: "Operations" },
  { task: "Grade Review", human: 50, ai: 50, domain: "Academic" },
  { task: "Fee Collection Follow-up", human: 40, ai: 60, domain: "Financial" },
];

const trustCalibration = [
  { domain: "Academic predictions", trust: 88, trend: "up", aiRecommendation: "High confidence" },
  { domain: "Financial forecasting", trust: 82, trend: "up", aiRecommendation: "Medium-high confidence" },
  { domain: "Student wellbeing", trust: 71, trend: "stable", aiRecommendation: "Requires human review" },
  { domain: "Parent relations", trust: 65, trend: "down", aiRecommendation: "Human-led preferred" },
  { domain: "Staff management", trust: 76, trend: "up", aiRecommendation: "Collaborative approach" },
];

const handoffPatterns = [
  { id: 1, from: "AI", to: "Human", trigger: "Complex emotional scenario detected", frequency: 45, avgDelay: "2.3s", timestamp: "1 min ago" },
  { id: 2, from: "Human", to: "AI", trigger: "Bulk data analysis requested", frequency: 128, avgDelay: "0.8s", timestamp: "5 min ago" },
  { id: 3, from: "AI", to: "Human", trigger: "Ethical decision required", frequency: 23, avgDelay: "1.1s", timestamp: "12 min ago" },
  { id: 4, from: "Human", to: "AI", trigger: "Pattern recognition needed", frequency: 89, avgDelay: "0.4s", timestamp: "20 min ago" },
];

const complementaryStrengths = [
  { human: "Emotional intelligence", ai: "Data processing speed", synergy: "Empathetic data-driven decisions", icon: Heart },
  { human: "Creative problem solving", ai: "Pattern recognition", synergy: "Innovative evidence-based solutions", icon: Lightbulb },
  { human: "Ethical judgment", ai: "Consistency at scale", synergy: "Ethical framework applied uniformly", icon: Shield },
  { human: "Relationship building", ai: "24/7 availability", synergy: "Continuous support with personal touch", icon: Users },
];

const frictionPoints = [
  { area: "Decision speed mismatch", severity: "medium", description: "AI processes faster than human review cycle", resolution: "Implement batched review windows", status: "in-progress" },
  { area: "Trust calibration gaps", severity: "high", description: "Over-reliance on AI recommendations in emotional domains", resolution: "Mandatory human checkpoints", status: "resolved" },
  { area: "Communication style", severity: "low", description: "AI output verbosity varies from human preference", resolution: "Adaptive output formatting", status: "in-progress" },
  { area: "Context handoff loss", severity: "medium", description: "Nuance lost during AI-to-human transitions", resolution: "Enhanced context summaries", status: "pending" },
];

const synergyGains = [
  { metric: "Response time", before: "45 min", after: "8 min", improvement: "-82%", category: "Efficiency" },
  { metric: "Decision accuracy", before: "74%", after: "91%", improvement: "+23%", category: "Quality" },
  { metric: "Student interventions", before: "12/week", after: "34/week", improvement: "+183%", category: "Coverage" },
  { metric: "Parent satisfaction", before: "3.2/5", after: "4.5/5", improvement: "+41%", category: "Satisfaction" },
];

const aiAssistanceMetrics = [
  { metric: "Tasks augmented", value: "1,847", trend: "up", icon: Zap },
  { metric: "Time saved", value: "342 hrs", trend: "up", icon: Activity },
  { metric: "Errors prevented", value: "89", trend: "stable", icon: Shield },
  { metric: "Insights generated", value: "2,451", trend: "up", icon: Brain },
];

const stats = [
  { label: "Symbiosis Score", value: "87/100", icon: Handshake, color: "bg-orange-500/10 text-orange-500" },
  { label: "Trust Level", value: "82.4%", icon: Shield, color: "bg-blue-500/10 text-blue-500" },
  { label: "Handoffs Today", value: "342", icon: ArrowRightLeft, color: "bg-orange-400/10 text-orange-400" },
  { label: "Synergy Gain", value: "+45% prod", icon: TrendingUp, color: "bg-blue-400/10 text-blue-400" },
  { label: "Feedback Processed", value: "1,247", icon: MessageCircle, color: "bg-orange-300/10 text-orange-500" },
  { label: "Complementary Domains", value: "18", icon: Target, color: "bg-blue-300/10 text-blue-500" },
];

export default function SymbiosisPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("collaboration");

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/symbiosis" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Symbiosis — Human-AI Collaboration"
          subtitle="Optimizing the partnership between humans and AI for better educational outcomes"
          actions={
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-canvas border border-hairline rounded-lg text-xs text-ink-muted">
                <RefreshCw className="h-3.5 w-3.5" />
                Sync Partnership
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-orange-500 to-blue-500 text-white rounded-lg text-xs font-medium">
                <Handshake className="h-3.5 w-3.5" />
                Calibrate Trust
              </button>
            </div>
          }
        />

        <div className="p-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-surface rounded-xl border border-hairline p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className={`w-8 h-8 rounded-lg ${stat.color} flex items-center justify-center`}>
                    <stat.icon className="h-4 w-4" />
                  </div>
                </div>
                <div className="text-xl font-semibold text-ink">{stat.value}</div>
                <div className="text-[10px] text-ink-muted mt-1">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6 mb-6">
            <div className="lg:col-span-2 bg-surface rounded-xl border border-hairline p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-medium text-ink">Collaboration Map</h3>
                  <p className="text-xs text-ink-muted mt-1">Human-AI task distribution across domains</p>
                </div>
                <div className="flex items-center gap-4 text-[10px]">
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-orange-400" />
                    <span className="text-ink-muted">Human</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-blue-500" />
                    <span className="text-ink-muted">AI</span>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                {collaborationMap.map((c) => (
                  <div key={c.task} className="p-4 bg-canvas rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-ink">{c.task}</span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-orange-500/10 text-orange-500 font-medium">{c.domain}</span>
                      </div>
                    </div>
                    <div className="relative h-6 bg-surface rounded-full overflow-hidden flex">
                      <motion.div
                        className="h-full bg-gradient-to-r from-orange-400 to-orange-500 flex items-center justify-end pr-2"
                        initial={{ width: 0 }}
                        animate={{ width: `${c.human}%` }}
                        transition={{ duration: 1 }}
                      >
                        {c.human > 20 && <span className="text-[9px] font-medium text-white">{c.human}%</span>}
                      </motion.div>
                      <motion.div
                        className="h-full bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-start pl-2"
                        initial={{ width: 0 }}
                        animate={{ width: `${c.ai}%` }}
                        transition={{ duration: 1, delay: 0.3 }}
                      >
                        {c.ai > 20 && <span className="text-[9px] font-medium text-white">{c.ai}%</span>}
                      </motion.div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-4 border-t border-hairline grid grid-cols-3 gap-4">
                <div className="bg-canvas rounded-lg p-3 text-center">
                  <div className="text-xs text-ink-muted">Human-Led</div>
                  <div className="text-lg font-medium text-orange-500">40%</div>
                </div>
                <div className="bg-canvas rounded-lg p-3 text-center">
                  <div className="text-xs text-ink-muted">AI-Led</div>
                  <div className="text-lg font-medium text-blue-500">35%</div>
                </div>
                <div className="bg-canvas rounded-lg p-3 text-center">
                  <div className="text-xs text-ink-muted">Balanced</div>
                  <div className="text-lg font-medium text-ink">25%</div>
                </div>
              </div>
            </div>

            <div className="bg-surface rounded-xl border border-hairline p-6">
              <h3 className="font-medium text-ink mb-4">Trust Calibration</h3>
              <div className="space-y-3">
                {trustCalibration.map((t) => (
                  <div key={t.domain} className="p-3 bg-canvas rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-ink truncate mr-2">{t.domain}</span>
                      <div className="flex items-center gap-1">
                        {t.trend === "up" && <TrendingUp className="h-3 w-3 text-semantic-success" />}
                        {t.trend === "down" && <TrendingUp className="h-3 w-3 text-semantic-error rotate-180" />}
                        <span className="text-xs font-medium text-blue-500">{t.trust}%</span>
                      </div>
                    </div>
                    <div className="w-full h-2 bg-surface rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-orange-400 to-blue-500"
                        initial={{ width: 0 }}
                        animate={{ width: `${t.trust}%` }}
                        transition={{ duration: 1 }}
                      />
                    </div>
                    <div className="text-[10px] text-ink-muted mt-1">{t.aiRecommendation}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1 bg-surface rounded-xl border border-hairline p-1 mb-6 w-fit">
            {[
              { id: "collaboration", label: "Collaboration Map" },
              { id: "handoff", label: "Handoff Patterns" },
              { id: "strengths", label: "Complementary Strengths" },
              { id: "friction", label: "Friction Points" },
              { id: "synergy", label: "Synergy Gains" },
              { id: "feedback", label: "Human Feedback Loop" },
              { id: "assistance", label: "AI Assistance" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-orange-500 to-blue-500 text-white"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === "collaboration" && (
            <div className="bg-surface rounded-xl border border-hairline p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-medium text-ink">Task Distribution Analysis</h3>
                  <p className="text-xs text-ink-muted mt-1">Optimal balance of human and AI contributions</p>
                </div>
                <button className="p-2 rounded-lg hover:bg-canvas text-ink-muted transition-colors">
                  <RefreshCw className="h-4 w-4" />
                </button>
              </div>
              <div className="relative h-48 bg-canvas rounded-xl overflow-hidden">
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <circle cx="35" cy="50" r="25" fill="none" stroke="var(--color-orange-400)" strokeWidth="0.5" opacity="0.4" />
                  <circle cx="65" cy="50" r="25" fill="none" stroke="var(--color-blue-500)" strokeWidth="0.5" opacity="0.4" />
                  <circle cx="50" cy="50" r="15" fill="var(--color-purple-500)" opacity="0.15" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="flex items-center gap-2 justify-center mb-1">
                      <User className="h-5 w-5 text-orange-500" />
                      <span className="text-lg font-bold text-ink">+</span>
                      <Brain className="h-5 w-5 text-blue-500" />
                    </div>
                    <div className="text-xs text-ink-muted">Symbiosis Active</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "handoff" && (
            <div className="bg-surface rounded-xl border border-hairline p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-medium text-ink">Handoff Patterns</h3>
                  <p className="text-xs text-ink-muted mt-1">When work transitions between human and AI</p>
                </div>
              </div>
              <div className="space-y-4">
                {handoffPatterns.map((h) => (
                  <motion.div
                    key={h.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4 }}
                    className="p-4 bg-canvas rounded-lg border-l-3 border-gradient-to-b from-orange-400 to-blue-500"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                          h.from === "AI" ? "bg-blue-500/10 text-blue-500" : "bg-orange-500/10 text-orange-500"
                        }`}>
                          {h.from}
                        </div>
                        <ArrowRightLeft className="h-4 w-4 text-ink-muted" />
                        <div className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                          h.to === "AI" ? "bg-blue-500/10 text-blue-500" : "bg-orange-500/10 text-orange-500"
                        }`}>
                          {h.to}
                        </div>
                      </div>
                      <span className="text-[10px] text-ink-muted">{h.timestamp}</span>
                    </div>
                    <p className="text-xs text-ink leading-relaxed mb-2">{h.trigger}</p>
                    <div className="flex items-center gap-4 text-[10px] text-ink-muted">
                      <span>Frequency: <span className="font-medium text-ink">{h.frequency}</span>/day</span>
                      <span>Avg delay: <span className="font-medium text-ink">{h.avgDelay}</span></span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "strengths" && (
            <div className="bg-surface rounded-xl border border-hairline p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-medium text-ink">Complementary Strengths</h3>
                  <p className="text-xs text-ink-muted mt-1">What each side does best — and where they combine</p>
                </div>
              </div>
              <div className="space-y-4">
                {complementaryStrengths.map((s, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="p-5 bg-canvas rounded-xl"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center flex-shrink-0">
                        <User className="h-5 w-5 text-orange-500" />
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-medium text-ink">{s.human}</div>
                        <div className="text-[10px] text-orange-500">Human Strength</div>
                      </div>
                      <div className="flex items-center gap-1">
                        <Heart className="h-4 w-4 text-semantic-error" />
                        <span className="text-lg font-bold text-ink">+</span>
                        <Brain className="h-4 w-4 text-blue-500" />
                      </div>
                      <div className="flex-1 text-right">
                        <div className="text-sm font-medium text-ink">{s.ai}</div>
                        <div className="text-[10px] text-blue-500">AI Strength</div>
                      </div>
                      <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                        <Brain className="h-5 w-5 text-blue-500" />
                      </div>
                    </div>
                    <div className="mt-4 p-3 bg-surface rounded-lg text-center">
                      <div className="text-[10px] text-ink-muted mb-1">Synergy Result</div>
                      <div className="text-sm font-medium text-ink">{s.synergy}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "friction" && (
            <div className="bg-surface rounded-xl border border-hairline p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-medium text-ink">Friction Points</h3>
                  <p className="text-xs text-ink-muted mt-1">Areas of collaboration difficulty and their resolutions</p>
                </div>
              </div>
              <div className="space-y-4">
                {frictionPoints.map((f, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="p-4 bg-canvas rounded-lg"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${
                          f.severity === "high" ? "bg-semantic-error" :
                          f.severity === "medium" ? "bg-fin-orange" : "bg-semantic-success"
                        }`} />
                        <h4 className="text-sm font-medium text-ink">{f.area}</h4>
                      </div>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${
                        f.status === "resolved" ? "bg-semantic-success/10 text-semantic-success" :
                        f.status === "in-progress" ? "bg-fin-orange/10 text-fin-orange" :
                        "bg-ink-tertiary/10 text-ink-tertiary"
                      }`}>
                        {f.status}
                      </span>
                    </div>
                    <p className="text-xs text-ink-muted leading-relaxed mb-2">{f.description}</p>
                    <div className="flex items-center gap-2 text-[10px]">
                      <span className="text-ink-muted">Resolution:</span>
                      <span className="text-ink font-medium">{f.resolution}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "synergy" && (
            <div className="bg-surface rounded-xl border border-hairline p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-medium text-ink">Synergy Gains</h3>
                  <p className="text-xs text-ink-muted mt-1">What the partnership achieves that neither could alone</p>
                </div>
              </div>
              <div className="space-y-4">
                {synergyGains.map((s, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="p-4 bg-canvas rounded-lg"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-ink">{s.metric}</span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-gradient-to-r from-orange-500/10 to-blue-500/10 text-ink-muted font-medium">{s.category}</span>
                      </div>
                      <span className="text-sm font-bold text-semantic-success">{s.improvement}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-3 bg-surface rounded-lg text-center">
                        <div className="text-[10px] text-ink-muted mb-1">Before Symbiosis</div>
                        <div className="text-lg font-medium text-orange-500">{s.before}</div>
                      </div>
                      <div className="p-3 bg-surface rounded-lg text-center">
                        <div className="text-[10px] text-ink-muted mb-1">After Symbiosis</div>
                        <div className="text-lg font-medium text-blue-500">{s.after}</div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="mt-6 pt-4 border-t border-hairline text-center">
                <div className="text-3xl font-bold bg-gradient-to-r from-orange-500 to-blue-500 bg-clip-text text-transparent">+45%</div>
                <div className="text-xs text-ink-muted">Overall Productivity Gain Through Human-AI Symbiosis</div>
              </div>
            </div>
          )}

          {activeTab === "feedback" && (
            <div className="bg-surface rounded-xl border border-hairline p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-medium text-ink">Human Feedback Loop</h3>
                  <p className="text-xs text-ink-muted mt-1">How human input continuously improves AI performance</p>
                </div>
              </div>
              <div className="relative h-64 bg-canvas rounded-xl overflow-hidden">
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <circle cx="25" cy="50" r="20" fill="none" stroke="var(--color-orange-400)" strokeWidth="0.5" opacity="0.5" />
                  <circle cx="75" cy="50" r="20" fill="none" stroke="var(--color-blue-500)" strokeWidth="0.5" opacity="0.5" />
                  <path d="M 45 50 Q 50 30 55 50 Q 50 70 45 50" fill="none" stroke="var(--color-purple-500)" strokeWidth="0.5" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    >
                      <RefreshCw className="h-12 w-12 text-purple-500" />
                    </motion.div>
                    <div className="text-sm font-medium text-ink mt-3">Continuous Learning Loop</div>
                    <div className="text-xs text-ink-muted mt-1">1,247 feedback items processed today</div>
                  </div>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-4">
                <div className="bg-canvas rounded-lg p-3 text-center">
                  <div className="text-xs text-ink-muted">Feedback Sources</div>
                  <div className="text-lg font-medium text-orange-500">24</div>
                </div>
                <div className="bg-canvas rounded-lg p-3 text-center">
                  <div className="text-xs text-ink-muted">Improvement Rate</div>
                  <div className="text-lg font-medium text-blue-500">+3.2%/wk</div>
                </div>
                <div className="bg-canvas rounded-lg p-3 text-center">
                  <div className="text-xs text-ink-muted">Model Accuracy Gain</div>
                  <div className="text-lg font-medium text-semantic-success">+12%</div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "assistance" && (
            <div className="bg-surface rounded-xl border border-hairline p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-medium text-ink">AI Assistance Metrics</h3>
                  <p className="text-xs text-ink-muted mt-1">How AI augments human capability across tasks</p>
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                {aiAssistanceMetrics.map((m) => (
                  <div key={m.metric} className="bg-canvas rounded-xl p-4 text-center">
                    <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center mx-auto mb-3">
                      <m.icon className="h-5 w-5 text-blue-500" />
                    </div>
                    <div className="text-xl font-semibold text-ink">{m.value}</div>
                    <div className="text-[10px] text-ink-muted mt-1">{m.metric}</div>
                  </div>
                ))}
              </div>
              <div className="bg-canvas rounded-xl p-5">
                <div className="flex items-center gap-3 mb-4">
                  <Brain className="h-5 w-5 text-blue-500" />
                  <h4 className="text-sm font-medium text-ink">Capability Augmentation Summary</h4>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-surface rounded-lg">
                    <div className="text-xs text-ink-muted mb-1">Cognitive Load Reduction</div>
                    <div className="text-lg font-medium text-blue-500">-62%</div>
                  </div>
                  <div className="p-3 bg-surface rounded-lg">
                    <div className="text-xs text-ink-muted mb-1">Decision Speed Increase</div>
                    <div className="text-lg font-medium text-semantic-success">+340%</div>
                  </div>
                  <div className="p-3 bg-surface rounded-lg">
                    <div className="text-xs text-ink-muted mb-1">Accuracy Improvement</div>
                    <div className="text-lg font-medium text-orange-500">+23%</div>
                  </div>
                  <div className="p-3 bg-surface rounded-lg">
                    <div className="text-xs text-ink-muted mb-1">Capacity Multiplier</div>
                    <div className="text-lg font-medium text-purple-500">3.8x</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
