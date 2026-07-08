"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  DashboardSidebar,
  DashboardHeader,
} from "@/components/layout/DashboardSidebar";
import {
  Users,
  User,
  Target,
  TrendingUp,
  RefreshCw,
  ChevronRight,
  Layers,
  Sliders,
  Zap,
  Brain,
  Activity,
  Eye,
  Shield,
  Clock,
  Sparkles,
  Heart,
} from "lucide-react";

const stats = [
  { label: "Active Personas", value: "6", icon: Users, color: "text-fin-purple" },
  { label: "Switches Today", value: "34", icon: RefreshCw, color: "text-fin-purple" },
  { label: "Persona Accuracy", value: "89.2%", icon: Target, color: "text-semantic-success" },
  { label: "User Satisfaction", value: "87-94%", icon: Heart, color: "text-semantic-danger" },
  { label: "Consistency Score", value: "91.7%", icon: Shield, color: "text-report-blue" },
  { label: "Learning Rate", value: "2.1/week", icon: TrendingUp, color: "text-fin-orange" },
];

const personaLibrary = [
  {
    id: "P-001",
    name: "Professional",
    traits: { formality: 90, empathy: 70, conciseness: 60, detail: 85, encouragement: 65 },
    contexts: ["Admin reports", "Staff meetings", "Official correspondence"],
    satisfaction: 92,
    usage: 34,
    active: true,
  },
  {
    id: "P-002",
    name: "Friendly",
    traits: { formality: 40, empathy: 95, conciseness: 50, detail: 70, encouragement: 90 },
    contexts: ["Parent emails", "Student support", "Community outreach"],
    satisfaction: 94,
    usage: 28,
    active: true,
  },
  {
    id: "P-003",
    name: "Concise",
    traits: { formality: 65, empathy: 50, conciseness: 95, detail: 40, encouragement: 55 },
    contexts: ["Quick updates", "Status reports", "Time-sensitive comms"],
    satisfaction: 87,
    usage: 18,
    active: true,
  },
  {
    id: "P-004",
    name: "Detailed",
    traits: { formality: 70, empathy: 60, conciseness: 20, detail: 98, encouragement: 60 },
    contexts: ["Academic analysis", "Research reports", "Comprehensive reviews"],
    satisfaction: 91,
    usage: 12,
    active: false,
  },
  {
    id: "P-005",
    name: "Encouraging",
    traits: { formality: 50, empathy: 92, conciseness: 55, detail: 65, encouragement: 98 },
    contexts: ["Student feedback", "Motivational comms", "Achievement celebrations"],
    satisfaction: 93,
    usage: 5,
    active: false,
  },
  {
    id: "P-006",
    name: "Technical",
    traits: { formality: 80, empathy: 40, conciseness: 70, detail: 95, encouragement: 30 },
    contexts: ["System documentation", "Technical support", "Data analysis"],
    satisfaction: 89,
    usage: 3,
    active: false,
  },
];

const activePersona = {
  name: "Professional",
  traits: {
    formality: 90,
    empathy: 70,
    conciseness: 60,
    detail: 85,
    encouragement: 65,
  },
};

const contextDetection = [
  {
    context: "Parent Email (Concern)",
    detectedPersona: "Friendly",
    confidence: 94,
    reasoning: "High empathy needed for concerned parent",
    switchCount: 156,
  },
  {
    context: "Staff Performance Report",
    detectedPersona: "Professional",
    confidence: 91,
    reasoning: "Formal tone required for official documents",
    switchCount: 89,
  },
  {
    context: "Student Achievement Update",
    detectedPersona: "Encouraging",
    confidence: 88,
    reasoning: "Positive reinforcement for student success",
    switchCount: 67,
  },
  {
    context: "Quick Status Check",
    detectedPersona: "Concise",
    confidence: 92,
    reasoning: "Brevity valued for routine updates",
    switchCount: 234,
  },
  {
    context: "Technical Issue Report",
    detectedPersona: "Technical",
    confidence: 87,
    reasoning: "Technical precision needed for system issues",
    switchCount: 34,
  },
];

const personaSwitchLog = [
  { from: "Professional", to: "Friendly", reason: "Parent email expressing concern about child", timestamp: "5 min ago", auto: true },
  { from: "Friendly", to: "Concise", reason: "Quick status update requested", timestamp: "23 min ago", auto: true },
  { from: "Concise", to: "Detailed", reason: "Academic analysis report generation", timestamp: "1 hr ago", auto: false },
  { from: "Detailed", to: "Encouraging", reason: "Student achievement notification", timestamp: "2 hrs ago", auto: true },
  { from: "Encouraging", to: "Technical", reason: "System error report filed", timestamp: "3 hrs ago", auto: true },
];

const userPreferences = [
  { user: "Principal Johnson", preferredPersona: "Professional", adaptationLevel: 92, interactions: 234 },
  { user: "Ms. Garcia (Parent)", preferredPersona: "Friendly", adaptationLevel: 88, interactions: 45 },
  { user: "Admin Team", preferredPersona: "Concise", adaptationLevel: 95, interactions: 567 },
  { user: "Student Support", preferredPersona: "Encouraging", adaptationLevel: 91, interactions: 123 },
  { user: "IT Department", preferredPersona: "Technical", adaptationLevel: 94, interactions: 89 },
];

const personaMetrics = [
  {
    persona: "Professional",
    effectiveness: 89,
    switches: 34,
    avgSatisfaction: 92,
    topTrait: "Formality",
    improvement: "+3.2%",
  },
  {
    persona: "Friendly",
    effectiveness: 94,
    switches: 28,
    avgSatisfaction: 94,
    topTrait: "Empathy",
    improvement: "+2.8%",
  },
  {
    persona: "Concise",
    effectiveness: 87,
    switches: 18,
    avgSatisfaction: 87,
    topTrait: "Conciseness",
    improvement: "+1.5%",
  },
  {
    persona: "Detailed",
    effectiveness: 91,
    switches: 12,
    avgSatisfaction: 91,
    topTrait: "Detail",
    improvement: "+4.1%",
  },
];

const traitSliders = [
  { trait: "Formality", value: 90, color: "bg-fin-purple" },
  { trait: "Empathy", value: 70, color: "bg-semantic-danger" },
  { trait: "Conciseness", value: 60, color: "bg-report-blue" },
  { trait: "Detail", value: 85, color: "bg-fin-orange" },
  { trait: "Encouragement", value: 65, color: "bg-semantic-success" },
];

export default function PersonaEnginePage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedPersona, setSelectedPersona] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/persona-engine" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Persona Engine"
          subtitle="Dynamic personality adaptation for different contexts and users"
          actions={
            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-fin-purple/10 text-fin-purple rounded-lg text-xs font-medium hover:bg-fin-purple/20 transition-colors">
              <Sliders className="h-3.5 w-3.5" />
              Adjust Persona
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

          {/* Active Persona Visualization */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-surface rounded-xl border border-hairline p-6 mb-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-medium text-ink flex items-center gap-2">
                <User className="h-4 w-4 text-fin-purple" />
                Active Persona
              </h3>
              <div className="text-[10px] text-ink-muted">Current persona configuration with trait sliders</div>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="relative h-48 bg-gradient-to-br from-fin-purple/5 to-fin-orange/5 rounded-lg overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-32 h-32 rounded-full bg-fin-purple/20 border-2 border-fin-purple/30 flex items-center justify-center">
                    <div className="w-24 h-24 rounded-full bg-fin-purple/30 border-2 border-fin-purple/40 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-fin-purple/40 border-2 border-fin-purple/50 flex items-center justify-center">
                        <User className="h-6 w-6 text-fin-purple" />
                      </div>
                    </div>
                  </div>
                </div>
                {/* Trait labels */}
                {[
                  { label: "Formality", x: "15%", y: "20%" },
                  { label: "Empathy", x: "75%", y: "15%" },
                  { label: "Detail", x: "85%", y: "65%" },
                  { label: "Conciseness", x: "10%", y: "70%" },
                  { label: "Encouragement", x: "50%", y: "85%" },
                ].map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={{ left: item.x, top: item.y }}
                  >
                    <div className="w-12 h-12 rounded-full bg-fin-purple/20 border border-fin-purple/30 flex items-center justify-center">
                      <span className="text-[8px] font-medium text-fin-purple">{item.label}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="space-y-4">
                <div className="p-3 bg-canvas rounded-lg">
                  <div className="text-xs font-medium text-ink mb-2">Current Persona: {activePersona.name}</div>
                  <div className="space-y-3">
                    {traitSliders.map((trait) => (
                      <div key={trait.trait}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[10px] text-ink-muted">{trait.trait}</span>
                          <span className="text-[10px] font-medium text-fin-purple">{trait.value}%</span>
                        </div>
                        <div className="w-full h-2 bg-surface rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${trait.value}%` }}
                            transition={{ duration: 1 }}
                            className={`h-full rounded-full ${trait.color}`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-canvas rounded-lg text-center">
                    <div className="text-lg font-semibold text-fin-purple">91.7%</div>
                    <div className="text-[10px] text-ink-muted">Consistency</div>
                  </div>
                  <div className="p-3 bg-canvas rounded-lg text-center">
                    <div className="text-lg font-semibold text-fin-purple">89.2%</div>
                    <div className="text-[10px] text-ink-muted">Accuracy</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Left column - Persona Library */}
            <div className="space-y-6">
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4 flex items-center gap-2">
                  <Layers className="h-4 w-4 text-fin-purple" />
                  Persona Library
                </h3>
                <div className="space-y-3">
                  {personaLibrary.map((persona) => (
                    <div
                      key={persona.id}
                      className={`p-3 bg-canvas rounded-lg cursor-pointer transition-all ${
                        selectedPersona === persona.id ? "border-2 border-fin-purple" : "border border-hairline hover:border-fin-purple/30"
                      }`}
                      onClick={() => setSelectedPersona(persona.id)}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-medium text-ink">{persona.name}</span>
                          {persona.active && (
                            <div className="w-1.5 h-1.5 rounded-full bg-semantic-success" />
                          )}
                        </div>
                        <span className="text-[10px] font-medium text-fin-purple">{persona.satisfaction}%</span>
                      </div>
                      <div className="flex flex-wrap gap-1 mb-2">
                        {persona.contexts.slice(0, 2).map((ctx) => (
                          <span key={ctx} className="px-1.5 py-0.5 bg-fin-purple/10 text-fin-purple rounded text-[9px]">
                            {ctx}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center justify-between text-[10px] text-ink-muted">
                        <span>{persona.usage}% usage</span>
                        <span>{Object.keys(persona.traits).length} traits</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4 flex items-center gap-2">
                  <Target className="h-4 w-4 text-fin-purple" />
                  Custom Persona Builder
                </h3>
                <div className="space-y-3">
                  <div className="p-3 bg-canvas rounded-lg border border-dashed border-hairline">
                    <div className="text-xs font-medium text-ink mb-2">Create New Persona</div>
                    <div className="space-y-2">
                      <input
                        type="text"
                        placeholder="Persona name..."
                        className="w-full px-2 py-1.5 bg-surface rounded text-xs border border-hairline focus:outline-none focus:border-fin-purple"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        {["Formality", "Empathy", "Conciseness", "Detail", "Encouragement"].map((trait) => (
                          <div key={trait} className="flex items-center justify-between">
                            <span className="text-[10px] text-ink-muted">{trait}</span>
                            <input
                              type="range"
                              min="0"
                              max="100"
                              defaultValue="50"
                              className="w-16 h-1 accent-fin-purple"
                            />
                          </div>
                        ))}
                      </div>
                      <button className="w-full px-2 py-1.5 bg-fin-purple/10 text-fin-purple rounded text-xs font-medium hover:bg-fin-purple/20 transition-colors">
                        Create Persona
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right column - Context Detection & Switching */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-medium text-ink flex items-center gap-2">
                    <Eye className="h-4 w-4 text-fin-purple" />
                    Context Detection
                  </h3>
                  <button className="text-xs text-fin-purple hover:underline">View All</button>
                </div>
                <div className="space-y-3">
                  {contextDetection.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="p-4 bg-canvas rounded-lg border border-hairline hover:border-fin-purple/30 transition-colors"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="text-sm font-medium text-ink mb-1">{item.context}</h4>
                          <p className="text-[10px] text-ink-muted">{item.reasoning}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-semibold text-fin-purple">{item.confidence}%</div>
                          <div className="text-[10px] text-ink-muted">confidence</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 text-[10px] text-ink-muted">
                        <span className="px-1.5 py-0.5 bg-fin-purple/10 text-fin-purple rounded font-medium">
                          {item.detectedPersona}
                        </span>
                        <span>{item.switchCount} switches</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4 flex items-center gap-2">
                  <RefreshCw className="h-4 w-4 text-fin-purple" />
                  Persona Switching Log
                </h3>
                <div className="space-y-3">
                  {personaSwitchLog.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="p-3 bg-canvas rounded-lg border-l-2 border-fin-purple"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-medium text-ink">{item.from}</span>
                          <span className="text-ink-muted">→</span>
                          <span className="text-xs font-medium text-fin-purple">{item.to}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          {item.auto && (
                            <span className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-fin-purple/10 text-fin-purple">
                              Auto
                            </span>
                          )}
                          <span className="text-[10px] text-ink-muted">{item.timestamp}</span>
                        </div>
                      </div>
                      <p className="text-[10px] text-ink-muted">{item.reason}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom row - User Preferences & Persona Metrics */}
          <div className="grid lg:grid-cols-2 gap-6 mt-6">
            <div className="bg-surface rounded-xl border border-hairline p-5">
              <h3 className="font-medium text-ink mb-4 flex items-center gap-2">
                <Heart className="h-4 w-4 text-fin-purple" />
                User Preference Learning
              </h3>
              <div className="space-y-3">
                {userPreferences.map((user, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="p-3 bg-canvas rounded-lg"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-ink">{user.user}</span>
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-fin-purple/10 text-fin-purple">
                        {user.preferredPersona}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-[10px] text-ink-muted">
                      <span>{user.interactions} interactions</span>
                      <div className="flex-1 h-1 bg-surface rounded-full">
                        <div className="h-full rounded-full bg-fin-purple" style={{ width: `${user.adaptationLevel}%` }} />
                      </div>
                      <span className="font-medium text-fin-purple">{user.adaptationLevel}%</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="bg-surface rounded-xl border border-hairline p-5">
              <h3 className="font-medium text-ink mb-4 flex items-center gap-2">
                <Activity className="h-4 w-4 text-fin-purple" />
                Persona Metrics
              </h3>
              <div className="space-y-3">
                {personaMetrics.map((persona, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="p-3 bg-canvas rounded-lg border border-hairline"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-ink">{persona.persona}</span>
                      <span className="text-xs font-medium text-fin-purple">{persona.effectiveness}%</span>
                    </div>
                    <div className="flex items-center gap-4 text-[10px] text-ink-muted mb-2">
                      <span>{persona.switches} switches</span>
                      <span>{persona.avgSatisfaction}% satisfaction</span>
                      <span className="text-semantic-success">{persona.improvement}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-ink-muted">Top trait:</span>
                      <span className="px-1.5 py-0.5 bg-fin-purple/10 text-fin-purple rounded text-[10px] font-medium">
                        {persona.topTrait}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Persona Consistency */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-surface rounded-xl border border-hairline p-5 mt-6"
          >
            <h3 className="font-medium text-ink mb-4 flex items-center gap-2">
              <Shield className="h-4 w-4 text-fin-purple" />
              Persona Consistency
            </h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-4 bg-canvas rounded-lg border border-hairline text-center">
                <div className="text-2xl font-bold text-fin-purple">91.7%</div>
                <div className="text-xs text-ink-muted">Overall Consistency</div>
                <div className="text-[10px] text-ink-muted mt-1">Maintaining coherence during switches</div>
              </div>
              <div className="p-4 bg-canvas rounded-lg border border-hairline text-center">
                <div className="text-2xl font-bold text-semantic-success">96.3%</div>
                <div className="text-xs text-ink-muted">Trait Consistency</div>
                <div className="text-[10px] text-ink-muted mt-1">Personality traits stay stable</div>
              </div>
              <div className="p-4 bg-canvas rounded-lg border border-hairline text-center">
                <div className="text-2xl font-bold text-fin-orange">89.2%</div>
                <div className="text-xs text-ink-muted">Context Accuracy</div>
                <div className="text-[10px] text-ink-muted mt-1">Right persona for right situation</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}