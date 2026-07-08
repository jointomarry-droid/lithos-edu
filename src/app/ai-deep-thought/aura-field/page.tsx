"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  DashboardSidebar,
  DashboardHeader,
} from "@/components/layout/DashboardSidebar";
import {
  Globe,
  Radio,
  Users,
  Brain,
  Activity,
  Shield,
  Zap,
  Target,
  RefreshCw,
  Filter,
  Download,
  TrendingUp,
  Clock,
  Eye,
  AlertTriangle,
  Smartphone,
  Monitor,
  Wifi,
} from "lucide-react";

const presenceMap = [
  { id: 1, context: "Main Dashboard", device: "Desktop", sessions: 12, strength: 98, color: "bg-blue-500", x: 25, y: 30 },
  { id: 2, context: "Mobile App", device: "Mobile", sessions: 8, strength: 92, color: "bg-purple-500", x: 70, y: 25 },
  { id: 3, context: "Teacher Portal", device: "Desktop", sessions: 6, strength: 87, color: "bg-green-500", x: 45, y: 55 },
  { id: 4, context: "Parent Portal", device: "Tablet", sessions: 4, strength: 79, color: "bg-teal-500", x: 80, y: 60 },
  { id: 5, context: "Analytics Engine", device: "Server", sessions: 3, strength: 99, color: "bg-blue-400", x: 15, y: 70 },
  { id: 6, context: "API Gateway", device: "Server", sessions: 2, strength: 95, color: "bg-purple-400", x: 55, y: 80 },
];

const interactionField = [
  { id: 1, user: "Sarah Johnson", role: "Teacher", tone: "calm", sentiment: 0.72, duration: "4m 23s", topic: "Grade submission inquiry", intensity: "low" },
  { id: 2, user: "Michael Chen", role: "Admin", tone: "focused", sentiment: 0.65, duration: "12m 10s", topic: "Budget allocation review", intensity: "medium" },
  { id: 3, user: "Emma Davis", role: "Parent", tone: "anxious", sentiment: 0.34, duration: "8m 45s", topic: "Child attendance concern", intensity: "high" },
  { id: 4, user: "James Wilson", role: "Student", tone: "curious", sentiment: 0.81, duration: "2m 15s", topic: "Assignment clarification", intensity: "low" },
  { id: 5, user: "Lisa Anderson", role: "Counselor", tone: "concerned", sentiment: 0.45, duration: "15m 30s", topic: "Student wellbeing assessment", intensity: "high" },
];

const environmentalFactors = [
  { factor: "Time of Day", value: "Morning Peak", impact: "high", description: "User activity at 87% of daily maximum", icon: Clock },
  { factor: "User Mood Aggregate", value: "Mixed", impact: "medium", description: "42% positive, 31% neutral, 27% concerned", icon: Brain },
  { factor: "System Load", value: "Moderate", impact: "low", description: "CPU 45%, Memory 62%, Network 38%", icon: Activity },
  { factor: "Academic Calendar", value: "Exam Week", impact: "high", description: "Increased stress indicators across all user groups", icon: Target },
  { factor: "Weather Context", value: "Overcast", impact: "low", description: "Historical correlation: -3% attendance on overcast days", icon: Globe },
];

const attentionDistribution = [
  { task: "Active Conversations", percentage: 35, priority: "critical", color: "bg-blue-500" },
  { task: "Background Monitoring", percentage: 25, priority: "high", color: "bg-purple-500" },
  { task: "Pattern Analysis", percentage: 20, priority: "medium", color: "bg-green-500" },
  { task: "Predictive Modeling", percentage: 12, priority: "medium", color: "bg-teal-500" },
  { task: "Memory Consolidation", percentage: 8, priority: "low", color: "bg-blue-400" },
];

const auraColors = [
  { emotion: "Calm", color: "blue", hex: "#3B82F6", percentage: 42, description: "Steady state, routine operations" },
  { emotion: "Energized", color: "orange", hex: "#F97316", percentage: 18, description: "High engagement, active problem-solving" },
  { emotion: "Balanced", color: "green", hex: "#22C55E", percentage: 28, description: "Optimal equilibrium across all modules" },
  { emotion: "Alert", color: "red", hex: "#EF4444", percentage: 12, description: "Elevated attention, potential issues detected" },
];

const fieldDisturbances = [
  { id: 1, type: "Anomaly Spike", severity: "medium", description: "Unusual query pattern detected from 3 concurrent sessions", timestamp: "2 min ago", affected: "API Gateway" },
  { id: 2, type: "Load Imbalance", severity: "low", description: "Mobile app requests 40% higher than desktop for first time", timestamp: "15 min ago", affected: "All Contexts" },
  { id: 3, type: "Sentiment Shift", severity: "high", description: "Parent portal sentiment dropped 23% in last 30 minutes", timestamp: "8 min ago", affected: "Parent Portal" },
];

const proximityAwareness = [
  { user: "Dr. Robert Kim", role: "Principal", distance: "nearby", lastActive: "Just now", attention: "high" },
  { user: "Sarah Johnson", role: "Teacher", distance: "active", lastActive: "2m ago", attention: "high" },
  { user: "Michael Chen", role: "Admin", distance: "active", lastActive: "5m ago", attention: "medium" },
  { user: "Emma Davis", role: "Parent", distance: "distant", lastActive: "12m ago", attention: "low" },
  { user: "James Wilson", role: "Student", distance: "nearby", lastActive: "Just now", attention: "high" },
  { user: "Lisa Anderson", role: "Counselor", distance: "active", lastActive: "3m ago", attention: "medium" },
];

const stats = [
  { label: "Active Presences", value: "23", icon: Globe, color: "bg-blue-500/10 text-blue-600" },
  { label: "Field Strength", value: "94.2%", icon: Radio, color: "bg-purple-500/10 text-purple-600" },
  { label: "Attention Balance", value: "87.6/100", icon: Target, color: "bg-green-500/10 text-green-600" },
  { label: "Disturbances", value: "3", icon: AlertTriangle, color: "bg-teal-500/10 text-teal-600" },
  { label: "Proximity Awareness", value: "98.1%", icon: Users, color: "bg-blue-500/10 text-blue-700" },
  { label: "Aura Stability", value: "91.4%", icon: Shield, color: "bg-purple-500/10 text-purple-700" },
];

export default function AuraFieldPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("presence");

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/aura-field" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Aura Field — Presence Awareness"
          subtitle="Operational presence, environmental context, and attention distribution"
          actions={
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-canvas border border-hairline rounded-lg text-xs text-ink-muted">
                <Filter className="h-3.5 w-3.5" />
                Filter
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg text-xs font-medium">
                <Radio className="h-3.5 w-3.5" />
                Scan Field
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
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-purple-500/5 pointer-events-none" />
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
              { id: "presence", label: "Presence Map" },
              { id: "field", label: "Interaction Field" },
              { id: "env", label: "Environment" },
              { id: "attention", label: "Attention" },
              { id: "strength", label: "Presence Strength" },
              { id: "aura", label: "Aura Colors" },
              { id: "disturbances", label: "Disturbances" },
              { id: "proximity", label: "Proximity" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors ${
                  activeTab === tab.id ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white" : "text-ink-muted hover:text-ink"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Presence Map */}
          {activeTab === "presence" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-surface rounded-xl border border-hairline p-6 mb-6 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/3 via-transparent to-purple-500/3 pointer-events-none" />
              <div className="relative">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Globe className="h-4 w-4 text-blue-500" />
                    <h3 className="font-medium text-ink">Presence Map</h3>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-ink-muted">
                    <span>6 active contexts</span>
                    <span>&middot;</span>
                    <span>23 sessions</span>
                  </div>
                </div>
                <div className="relative h-72 bg-canvas rounded-xl overflow-hidden">
                  {/* Aurora gradient background */}
                  <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-0 left-0 w-1/3 h-1/2 bg-gradient-to-br from-blue-500/40 to-transparent rounded-full blur-3xl" />
                    <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-gradient-to-tl from-purple-500/30 to-transparent rounded-full blur-3xl" />
                    <div className="absolute top-1/3 left-1/3 w-1/4 h-1/4 bg-gradient-to-r from-green-500/25 to-transparent rounded-full blur-2xl" />
                  </div>
                  {/* Ripple effects */}
                  {presenceMap.map((p) => (
                    <motion.div
                      key={`ripple-${p.id}`}
                      className="absolute rounded-full border border-blue-500/20"
                      style={{ left: `${p.x}%`, top: `${p.y}%`, transform: "translate(-50%, -50%)" }}
                      animate={{ scale: [1, 2.5, 1], opacity: [0.4, 0, 0.4] }}
                      transition={{ duration: 4, repeat: Infinity, delay: p.id * 0.5 }}
                    />
                  ))}
                  {/* Presence nodes */}
                  {presenceMap.map((p) => (
                    <motion.div
                      key={p.id}
                      className="absolute flex flex-col items-center"
                      style={{ left: `${p.x}%`, top: `${p.y}%`, transform: "translate(-50%, -50%)" }}
                      animate={{ scale: [1, 1.08, 1] }}
                      transition={{ duration: 3, repeat: Infinity, delay: p.id * 0.4 }}
                    >
                      <div
                        className={`rounded-full ${p.color}/20 border ${p.color.replace("bg-", "border-")}/40 flex items-center justify-center`}
                        style={{ width: 40 + p.sessions * 2, height: 40 + p.sessions * 2 }}
                      >
                        <div
                          className={`rounded-full ${p.color} animate-pulse`}
                          style={{ width: 16 + p.sessions, height: 16 + p.sessions }}
                        />
                      </div>
                      <span className="text-[9px] text-ink-muted mt-1 font-medium whitespace-nowrap">{p.context}</span>
                      <span className="text-[8px] text-ink-tertiary">{p.sessions} sessions</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Interaction Field */}
          {activeTab === "field" && (
            <div className="bg-surface rounded-xl border border-hairline">
              <div className="px-5 py-4 border-b border-hairline flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-blue-500" />
                  <h3 className="font-medium text-ink">Interaction Field</h3>
                </div>
                <span className="text-[10px] text-ink-muted">{interactionField.length} active conversations</span>
              </div>
              <div className="divide-y divide-hairline/50">
                {interactionField.map((interaction) => (
                  <motion.div
                    key={interaction.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="px-5 py-4 hover:bg-canvas/50 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          interaction.tone === "calm" ? "bg-blue-500/10" :
                          interaction.tone === "focused" ? "bg-purple-500/10" :
                          interaction.tone === "anxious" ? "bg-orange-500/10" :
                          interaction.tone === "curious" ? "bg-green-500/10" :
                          "bg-teal-500/10"
                        }`}>
                          <Users className={`h-4 w-4 ${
                            interaction.tone === "calm" ? "text-blue-500" :
                            interaction.tone === "focused" ? "text-purple-500" :
                            interaction.tone === "anxious" ? "text-orange-500" :
                            interaction.tone === "curious" ? "text-green-500" :
                            "text-teal-500"
                          }`} />
                        </div>
                        <div>
                          <div className="text-xs font-medium text-ink">{interaction.user}</div>
                          <div className="text-[10px] text-ink-muted">{interaction.role} &middot; {interaction.topic}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`px-1.5 py-0.5 rounded text-[9px] font-medium ${
                          interaction.intensity === "high" ? "bg-orange-500/10 text-orange-600" :
                          interaction.intensity === "medium" ? "bg-purple-500/10 text-purple-600" :
                          "bg-blue-500/10 text-blue-600"
                        }`}>
                          {interaction.intensity}
                        </span>
                        <span className="text-[10px] text-ink-tertiary">{interaction.duration}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] text-ink-muted">Tone:</span>
                        <span className={`text-[10px] font-medium capitalize ${
                          interaction.tone === "calm" ? "text-blue-500" :
                          interaction.tone === "focused" ? "text-purple-500" :
                          interaction.tone === "anxious" ? "text-orange-500" :
                          interaction.tone === "curious" ? "text-green-500" :
                          "text-teal-500"
                        }`}>{interaction.tone}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] text-ink-muted">Sentiment:</span>
                        <div className="w-16 h-1.5 bg-canvas rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${interaction.sentiment > 0.6 ? "bg-green-500" : interaction.sentiment > 0.4 ? "bg-purple-500" : "bg-orange-500"}`}
                            style={{ width: `${interaction.sentiment * 100}%` }}
                          />
                        </div>
                        <span className="text-[10px] text-ink-muted">{(interaction.sentiment * 100).toFixed(0)}%</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Environmental Awareness */}
          {activeTab === "env" && (
            <div className="bg-surface rounded-xl border border-hairline p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <Brain className="h-4 w-4 text-blue-500" />
                  <h3 className="font-medium text-ink">Environmental Awareness</h3>
                </div>
                <span className="text-[10px] text-ink-muted">5 contextual factors monitored</span>
              </div>
              <div className="space-y-4">
                {environmentalFactors.map((factor, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center gap-4 p-4 bg-canvas rounded-lg border border-hairline hover:border-blue-500/30 transition-colors"
                  >
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      factor.impact === "high" ? "bg-blue-500/10" :
                      factor.impact === "medium" ? "bg-purple-500/10" :
                      "bg-green-500/10"
                    }`}>
                      <factor.icon className={`h-5 w-5 ${
                        factor.impact === "high" ? "text-blue-500" :
                        factor.impact === "medium" ? "text-purple-500" :
                        "text-green-500"
                      }`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-ink">{factor.factor}</span>
                        <span className={`px-1.5 py-0.5 rounded text-[9px] font-medium ${
                          factor.impact === "high" ? "bg-blue-500/10 text-blue-600" :
                          factor.impact === "medium" ? "bg-purple-500/10 text-purple-600" :
                          "bg-green-500/10 text-green-600"
                        }`}>
                          {factor.impact} impact
                        </span>
                      </div>
                      <div className="text-xs font-medium text-ink mb-0.5">{factor.value}</div>
                      <p className="text-[10px] text-ink-muted leading-relaxed">{factor.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Attention Distribution */}
          {activeTab === "attention" && (
            <div className="bg-surface rounded-xl border border-hairline p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <Target className="h-4 w-4 text-blue-500" />
                  <h3 className="font-medium text-ink">Attention Distribution</h3>
                </div>
                <span className="text-[10px] text-ink-muted">87.6/100 balance score</span>
              </div>
              <div className="relative h-48 bg-canvas rounded-xl overflow-hidden mb-6">
                {/* Stacked bar visualization */}
                <div className="absolute inset-0 flex">
                  {attentionDistribution.map((task, i) => (
                    <motion.div
                      key={i}
                      initial={{ width: 0 }}
                      animate={{ width: `${task.percentage}%` }}
                      transition={{ duration: 1, delay: i * 0.1 }}
                      className={`h-full ${task.color} relative group cursor-pointer`}
                    >
                      <div className="absolute inset-0 flex items-center justify-center">
                        {task.percentage > 10 && (
                          <span className="text-[10px] text-white font-medium">{task.percentage}%</span>
                        )}
                      </div>
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-surface border border-hairline rounded px-2 py-1 text-[9px] text-ink whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                        {task.task}: {task.percentage}%
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
              <div className="space-y-3">
                {attentionDistribution.map((task, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded ${task.color}`} />
                    <span className="text-xs font-medium text-ink flex-1">{task.task}</span>
                    <span className={`px-1.5 py-0.5 rounded text-[9px] font-medium ${
                      task.priority === "critical" ? "bg-blue-500/10 text-blue-600" :
                      task.priority === "high" ? "bg-purple-500/10 text-purple-600" :
                      task.priority === "medium" ? "bg-green-500/10 text-green-600" :
                      "bg-teal-500/10 text-teal-600"
                    }`}>
                      {task.priority}
                    </span>
                    <span className="text-[10px] font-medium text-ink w-8 text-right">{task.percentage}%</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Presence Strength */}
          {activeTab === "strength" && (
            <div className="bg-surface rounded-xl border border-hairline p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <Radio className="h-4 w-4 text-blue-500" />
                  <h3 className="font-medium text-ink">Presence Strength</h3>
                </div>
                <span className="text-[10px] text-ink-muted">94.2% overall field strength</span>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                {presenceMap.map((p) => (
                  <div key={p.id} className="bg-canvas rounded-xl p-5">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className={`w-3 h-3 rounded-full ${p.color}`} />
                        <span className="text-sm font-medium text-ink">{p.context}</span>
                      </div>
                      <span className="text-[10px] text-ink-muted">{p.device}</span>
                    </div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] text-ink-muted">Signal Strength</span>
                      <span className="text-xs font-medium text-blue-600">{p.strength}%</span>
                    </div>
                    <div className="w-full h-3 bg-surface rounded-full overflow-hidden mb-3">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${p.strength}%` }}
                        transition={{ duration: 1 }}
                        className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                      />
                    </div>
                    <div className="flex items-center justify-between text-[10px] text-ink-muted">
                      <span>{p.sessions} active sessions</span>
                      <span>{p.strength >= 90 ? "Strong" : p.strength >= 80 ? "Good" : "Weak"}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Aura Colors */}
          {activeTab === "aura" && (
            <div className="bg-surface rounded-xl border border-hairline p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <Eye className="h-4 w-4 text-blue-500" />
                  <h3 className="font-medium text-ink">Aura Colors — Emotional State</h3>
                </div>
                <span className="text-[10px] text-ink-muted">91.4% stability</span>
              </div>
              <div className="relative h-56 bg-canvas rounded-xl overflow-hidden mb-6">
                {/* Aurora gradient visualization */}
                <div className="absolute inset-0">
                  <motion.div
                    className="absolute inset-0"
                    animate={{
                      background: [
                        "linear-gradient(135deg, rgba(59,130,246,0.3) 0%, rgba(34,197,94,0.2) 50%, rgba(168,85,247,0.3) 100%)",
                        "linear-gradient(135deg, rgba(168,85,247,0.3) 0%, rgba(59,130,246,0.2) 50%, rgba(34,197,94,0.3) 100%)",
                        "linear-gradient(135deg, rgba(34,197,94,0.3) 0%, rgba(168,85,247,0.2) 50%, rgba(59,130,246,0.3) 100%)",
                      ],
                    }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-4xl font-semibold text-white drop-shadow-lg">91.4%</div>
                      <div className="text-sm text-white/80 drop-shadow">Aura Stability</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid md:grid-cols-4 gap-4">
                {auraColors.map((aura) => (
                  <div key={aura.emotion} className="bg-canvas rounded-xl p-4 text-center">
                    <div
                      className="w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center"
                      style={{ backgroundColor: `${aura.hex}20`, border: `2px solid ${aura.hex}40` }}
                    >
                      <div
                        className="w-8 h-8 rounded-full animate-pulse"
                        style={{ backgroundColor: aura.hex }}
                      />
                    </div>
                    <div className="text-sm font-medium text-ink">{aura.emotion}</div>
                    <div className="text-2xl font-semibold mt-1" style={{ color: aura.hex }}>{aura.percentage}%</div>
                    <p className="text-[10px] text-ink-muted mt-1 leading-relaxed">{aura.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Field Disturbances */}
          {activeTab === "disturbances" && (
            <div className="space-y-4">
              {fieldDisturbances.map((disturbance) => (
                <motion.div
                  key={disturbance.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-surface rounded-xl border border-hairline p-5"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <AlertTriangle className={`h-4 w-4 ${
                        disturbance.severity === "high" ? "text-red-500" :
                        disturbance.severity === "medium" ? "text-orange-500" :
                        "text-yellow-500"
                      }`} />
                      <div>
                        <h3 className="text-sm font-medium text-ink">{disturbance.type}</h3>
                        <p className="text-[10px] text-ink-muted">{disturbance.affected}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-1.5 py-0.5 rounded text-[9px] font-medium ${
                        disturbance.severity === "high" ? "bg-red-500/10 text-red-600" :
                        disturbance.severity === "medium" ? "bg-orange-500/10 text-orange-600" :
                        "bg-yellow-500/10 text-yellow-600"
                      }`}>
                        {disturbance.severity}
                      </span>
                      <span className="text-[10px] text-ink-muted flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {disturbance.timestamp}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-ink leading-relaxed">{disturbance.description}</p>
                </motion.div>
              ))}
            </div>
          )}

          {/* Proximity Awareness */}
          {activeTab === "proximity" && (
            <div className="bg-surface rounded-xl border border-hairline">
              <div className="px-5 py-4 border-b border-hairline flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-blue-500" />
                  <h3 className="font-medium text-ink">Proximity Awareness</h3>
                </div>
                <span className="text-[10px] text-ink-muted">98.1% awareness accuracy</span>
              </div>
              <div className="divide-y divide-hairline/50">
                {proximityAwareness.map((user, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="px-5 py-4 hover:bg-canvas/50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          user.distance === "nearby" ? "bg-blue-500/10" :
                          user.distance === "active" ? "bg-purple-500/10" :
                          "bg-green-500/10"
                        }`}>
                          <Users className={`h-4 w-4 ${
                            user.distance === "nearby" ? "text-blue-500" :
                            user.distance === "active" ? "text-purple-500" :
                            "text-green-500"
                          }`} />
                        </div>
                        <div>
                          <div className="text-xs font-medium text-ink">{user.user}</div>
                          <div className="text-[10px] text-ink-muted">{user.role}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] text-ink-muted">Attention:</span>
                          <div className={`w-1.5 h-1.5 rounded-full ${
                            user.attention === "high" ? "bg-blue-500" :
                            user.attention === "medium" ? "bg-purple-500" :
                            "bg-green-500"
                          }`} />
                          <span className="text-[10px] text-ink-muted capitalize">{user.attention}</span>
                        </div>
                        <span className={`px-1.5 py-0.5 rounded text-[9px] font-medium ${
                          user.distance === "nearby" ? "bg-blue-500/10 text-blue-600" :
                          user.distance === "active" ? "bg-purple-500/10 text-purple-600" :
                          "bg-green-500/10 text-green-600"
                        }`}>
                          {user.distance}
                        </span>
                        <span className="text-[10px] text-ink-tertiary">{user.lastActive}</span>
                      </div>
                    </div>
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
