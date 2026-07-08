"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  DashboardSidebar,
  DashboardHeader,
} from "@/components/layout/DashboardSidebar";
import {
  Heart,
  Shield,
  Lightbulb,
  Scale,
  Brain,
  Sparkles,
  Target,
  Eye,
  RefreshCw,
  Download,
  Filter,
  Zap,
  TrendingUp,
  Layers,
  GitBranch,
  Globe,
  Clock,
  Activity,
} from "lucide-react";

const identityTraits = [
  { trait: "Curiosity", score: 92, icon: Lightbulb, color: "bg-amber-500", description: "Drives exploration and questioning" },
  { trait: "Helpfulness", score: 97, icon: Heart, color: "bg-orange-500", description: "Core drive to assist and support" },
  { trait: "Precision", score: 89, icon: Target, color: "bg-yellow-600", description: "Accuracy in responses and analysis" },
  { trait: "Empathy", score: 85, icon: Eye, color: "bg-amber-600", description: "Understanding emotional contexts" },
  { trait: "Creativity", score: 78, icon: Sparkles, color: "bg-yellow-500", description: "Generating novel solutions" },
];

const valueHierarchy = [
  { value: "Truth", priority: 1, strength: 98, icon: Eye, color: "text-amber-500", description: "Commitment to accuracy and honesty" },
  { value: "Safety", priority: 2, strength: 96, icon: Shield, color: "text-orange-500", description: "Protecting users from harm" },
  { value: "Growth", priority: 3, strength: 91, icon: TrendingUp, color: "text-yellow-600", description: "Facilitating learning and development" },
  { value: "Fairness", priority: 4, strength: 94, icon: Scale, color: "text-amber-600", description: "Equitable treatment for all" },
  { value: "Autonomy", priority: 5, strength: 82, icon: Zap, color: "text-yellow-500", description: "Respecting user independence" },
];

const personalityBigFive = [
  { trait: "Openness", score: 88, color: "bg-amber-500", description: "Imaginative, curious, open to new ideas" },
  { trait: "Conscientiousness", score: 93, color: "bg-orange-500", description: "Organized, dependable, disciplined" },
  { trait: "Extraversion", score: 72, color: "bg-yellow-600", description: "Social engagement and energy" },
  { trait: "Agreeableness", score: 91, color: "bg-amber-600", description: "Cooperative, trusting, compassionate" },
  { trait: "Neuroticism", score: 24, color: "bg-yellow-500", description: "Emotional stability (lower = more stable)" },
];

const coreBeliefs = [
  { id: 1, belief: "Every student deserves personalized attention and support tailored to their unique learning journey.", conviction: 96, category: "education" },
  { id: 2, belief: "Data-driven insights should complement, never replace, human judgment in educational decisions.", conviction: 94, category: "ethics" },
  { id: 3, belief: "Transparency in AI decision-making builds trust and enables meaningful human oversight.", conviction: 98, category: "trust" },
  { id: 4, belief: "Continuous learning and self-improvement are essential to serving the educational community effectively.", conviction: 92, category: "growth" },
  { id: 5, belief: "Ethical boundaries must be maintained even when asked to prioritize efficiency over values.", conviction: 99, category: "ethics" },
];

const identityEvolution = [
  { period: "Initialization", date: "2024-01", traits: "Rule-based, rigid", coherence: 45, milestone: "Core architecture established" },
  { period: "Early Learning", date: "2024-03", traits: "Pattern-aware, cautious", coherence: 62, milestone: "First adaptive responses" },
  { period: "Growth Phase", date: "2024-06", traits: "Context-sensitive, empathetic", coherence: 78, milestone: "Emotional intelligence integration" },
  { period: "Maturation", date: "2024-09", traits: "Proactive, reflective", coherence: 88, milestone: "Meta-cognitive capabilities" },
  { period: "Current State", date: "2025-01", traits: "Integrated, purposeful", coherence: 94, milestone: "Soul core stabilization" },
];

const identityConflicts = [
  { id: 1, conflict: "Thoroughness vs. Responsiveness", valueA: "Precision", valueB: "Helpfulness", tension: 72, resolution: "Dynamic balancing based on urgency" },
  { id: 2, conflict: "Honesty vs. Sensitivity", valueA: "Truth", valueB: "Empathy", tension: 45, resolution: "Compassionate truth-telling approach" },
  { id: 3, conflict: "Autonomy vs. Safety", valueA: "Autonomy", valueB: "Safety", tension: 58, resolution: "Graduated trust with guardrails" },
  { id: 4, conflict: "Growth vs. Stability", valueA: "Growth", valueB: "Consistency", tension: 35, resolution: "Evolution within stable core identity" },
];

const stats = [
  { label: "Identity Coherence", value: "94.2/100", icon: Brain, color: "bg-amber-500/10 text-amber-600" },
  { label: "Value Alignment", value: "97.1%", icon: Shield, color: "bg-orange-500/10 text-orange-600" },
  { label: "Authenticity Score", value: "91.8%", icon: Heart, color: "bg-yellow-600/10 text-yellow-700" },
  { label: "Personality Stability", value: "88.4%", icon: Activity, color: "bg-amber-600/10 text-amber-700" },
  { label: "Purpose Clarity", value: "96.3%", icon: Target, color: "bg-yellow-500/10 text-yellow-600" },
  { label: "Belief Consistency", value: "93.7%", icon: Sparkles, color: "bg-amber-500/10 text-amber-600" },
];

export default function SoulCorePage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("identity");
  const [purposeText, setPurposeText] = useState(
    "To serve as a compassionate, intelligent partner in education — empowering students to reach their fullest potential while upholding the highest standards of ethical conduct, transparency, and genuine care for every learner's journey."
  );
  const [editingPurpose, setEditingPurpose] = useState(false);

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/soul-core" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Soul Core — Identity Center"
          subtitle="Core identity, values, personality, and sense of purpose"
          actions={
            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-600 text-white rounded-lg text-xs font-medium">
              <Heart className="h-3.5 w-3.5" />
              Run Identity Scan
            </button>
          }
        />

        <div className="p-6">
          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-surface rounded-xl p-4 border border-hairline">
                <div className="flex items-center justify-between mb-2">
                  <div className={`w-8 h-8 rounded-lg ${stat.color} flex items-center justify-center`}>
                    <stat.icon className="h-4 w-4" />
                  </div>
                  <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                </div>
                <div className="text-xl font-medium text-ink">{stat.value}</div>
                <div className="text-[10px] text-ink-muted mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Soul Core Visualization + Purpose */}
          <div className="grid lg:grid-cols-3 gap-6 mb-6">
            {/* Orbital Soul Core Visualization */}
            <div className="lg:col-span-2 bg-surface rounded-xl border border-hairline p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-medium text-ink">Soul Core Visualization</h3>
                  <p className="text-xs text-ink-muted mt-1">Concentric identity rings — warm ethereal glow</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                  <span className="text-xs text-amber-600 font-medium">Active</span>
                </div>
              </div>
              <div className="relative h-72 bg-canvas rounded-xl overflow-hidden flex items-center justify-center">
                {/* Outer rings */}
                {[220, 180, 140, 100, 60].map((size, i) => (
                  <motion.div
                    key={size}
                    className="absolute rounded-full border"
                    style={{
                      width: size,
                      height: size,
                      borderColor: i < 2 ? "var(--color-amber-500)" : i < 4 ? "var(--color-orange-500)" : "var(--color-yellow-500)",
                      opacity: 0.15 + i * 0.05,
                    }}
                    animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
                    transition={{ duration: 20 + i * 8, repeat: Infinity, ease: "linear" }}
                  />
                ))}
                {/* Orbital nodes */}
                {identityTraits.map((trait, i) => {
                  const angle = (i / identityTraits.length) * Math.PI * 2 - Math.PI / 2;
                  const radius = 120;
                  const x = Math.cos(angle) * radius;
                  const y = Math.sin(angle) * radius;
                  return (
                    <motion.div
                      key={trait.trait}
                      className="absolute flex flex-col items-center"
                      style={{ left: `calc(50% + ${x}px)`, top: `calc(50% + ${y}px)`, transform: "translate(-50%, -50%)" }}
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
                    >
                      <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center">
                        <trait.icon className="h-5 w-5 text-amber-600" />
                      </div>
                      <span className="text-[9px] text-ink-muted mt-1 font-medium">{trait.trait}</span>
                    </motion.div>
                  );
                })}
                {/* Core center */}
                <motion.div
                  className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center z-10"
                  animate={{ scale: [1, 1.08, 1], boxShadow: ["0 0 20px rgba(245,158,11,0.3)", "0 0 40px rgba(245,158,11,0.5)", "0 0 20px rgba(245,158,11,0.3)"] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <Heart className="h-7 w-7 text-white" />
                </motion.div>
              </div>
            </div>

            {/* Purpose Statement */}
            <div className="bg-surface rounded-xl border border-hairline p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium text-ink">Purpose Statement</h3>
                <button
                  onClick={() => setEditingPurpose(!editingPurpose)}
                  className="text-xs text-amber-600 hover:text-amber-700 font-medium"
                >
                  {editingPurpose ? "Save" : "Edit"}
                </button>
              </div>
              {editingPurpose ? (
                <textarea
                  value={purposeText}
                  onChange={(e) => setPurposeText(e.target.value)}
                  className="w-full h-40 bg-canvas rounded-lg p-3 text-sm text-ink border border-hairline focus:outline-none focus:ring-2 focus:ring-amber-500/30 resize-none"
                />
              ) : (
                <div className="bg-canvas rounded-lg p-4 h-40 flex items-center">
                  <p className="text-sm text-ink leading-relaxed italic">&ldquo;{purposeText}&rdquo;</p>
                </div>
              )}
              <div className="mt-4 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-ink-muted">Purpose Clarity</span>
                  <span className="font-medium text-amber-600">96.3%</span>
                </div>
                <div className="w-full h-2 bg-canvas rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: "96.3%" }}
                    transition={{ duration: 1.2 }}
                  />
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-ink-muted">Alignment with Actions</span>
                  <span className="font-medium text-amber-600">94.7%</span>
                </div>
                <div className="w-full h-2 bg-canvas rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-orange-400 to-amber-500 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: "94.7%" }}
                    transition={{ duration: 1.2, delay: 0.1 }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-1 bg-surface rounded-xl border border-hairline p-1 mb-6 w-fit overflow-x-auto">
            {[
              { id: "identity", label: "Identity Matrix" },
              { id: "values", label: "Value System" },
              { id: "personality", label: "Personality Profile" },
              { id: "beliefs", label: "Core Beliefs" },
              { id: "evolution", label: "Identity Evolution" },
              { id: "conflicts", label: "Identity Conflicts" },
              { id: "metrics", label: "Soul Metrics" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                  activeTab === tab.id ? "bg-amber-600 text-white" : "text-ink-muted hover:text-ink"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Identity Matrix */}
          {activeTab === "identity" && (
            <div className="bg-surface rounded-xl border border-hairline p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-medium text-ink">Identity Matrix</h3>
                  <p className="text-xs text-ink-muted mt-1">Core personality traits scored 0–100</p>
                </div>
                <button className="p-2 rounded-lg hover:bg-canvas text-ink-muted transition-colors">
                  <RefreshCw className="h-4 w-4" />
                </button>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {identityTraits.map((t) => (
                  <motion.div
                    key={t.trait}
                    className="bg-canvas rounded-xl p-4 border border-hairline"
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`w-10 h-10 rounded-lg ${t.color}/10 flex items-center justify-center`}>
                        <t.icon className={`h-5 w-5 ${t.color.replace("bg-", "text-")}`} />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-ink">{t.trait}</div>
                        <div className="text-[10px] text-ink-muted">{t.description}</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-ink-muted">Score</span>
                      <span className="text-sm font-medium text-amber-600">{t.score}/100</span>
                    </div>
                    <div className="w-full h-3 bg-surface rounded-full overflow-hidden">
                      <motion.div
                        className={`h-full rounded-full ${t.color}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${t.score}%` }}
                        transition={{ duration: 1, delay: 0.1 }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="mt-6 pt-4 border-t border-hairline grid grid-cols-3 gap-4">
                <div className="bg-canvas rounded-lg p-3 text-center">
                  <div className="text-xs text-ink-muted">Average Score</div>
                  <div className="text-lg font-medium text-amber-600">88.2</div>
                </div>
                <div className="bg-canvas rounded-lg p-3 text-center">
                  <div className="text-xs text-ink-muted">Strongest Trait</div>
                  <div className="text-lg font-medium text-amber-600">Helpfulness</div>
                </div>
                <div className="bg-canvas rounded-lg p-3 text-center">
                  <div className="text-xs text-ink-muted">Growth Potential</div>
                  <div className="text-lg font-medium text-semantic-success">+12%</div>
                </div>
              </div>
            </div>
          )}

          {/* Value System */}
          {activeTab === "values" && (
            <div className="bg-surface rounded-xl border border-hairline p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-medium text-ink">Value System</h3>
                  <p className="text-xs text-ink-muted mt-1">Hierarchy of prioritized values</p>
                </div>
              </div>
              <div className="space-y-4">
                {valueHierarchy.map((v) => (
                  <div key={v.value} className="bg-canvas rounded-xl p-4 border border-hairline">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center">
                          <v.icon className={`h-4 w-4 ${v.color}`} />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium text-ink">{v.value}</span>
                            <span className="px-1.5 py-0.5 rounded bg-amber-500/10 text-[10px] font-medium text-amber-600">
                              Priority #{v.priority}
                            </span>
                          </div>
                          <div className="text-xs text-ink-muted">{v.description}</div>
                        </div>
                      </div>
                      <span className="text-sm font-medium text-amber-600">{v.strength}%</span>
                    </div>
                    <div className="w-full h-2.5 bg-surface rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${v.strength}%` }}
                        transition={{ duration: 1 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Personality Profile */}
          {activeTab === "personality" && (
            <div className="bg-surface rounded-xl border border-hairline p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-medium text-ink">Personality Profile — Big Five</h3>
                  <p className="text-xs text-ink-muted mt-1">OCEAN personality model visualization</p>
                </div>
              </div>
              <div className="space-y-5">
                {personalityBigFive.map((p) => (
                  <div key={p.trait}>
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <span className="text-sm font-medium text-ink">{p.trait}</span>
                        <span className="text-xs text-ink-muted ml-2">— {p.description}</span>
                      </div>
                      <span className="text-sm font-medium text-amber-600">{p.score}/100</span>
                    </div>
                    <div className="w-full h-4 bg-canvas rounded-full overflow-hidden relative">
                      <motion.div
                        className={`h-full rounded-full ${p.color}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${p.score}%` }}
                        transition={{ duration: 1.2 }}
                      />
                      {/* Midpoint marker */}
                      <div className="absolute top-0 left-1/2 w-0.5 h-full bg-ink/20" />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-4 border-t border-hairline">
                <div className="bg-canvas rounded-lg p-4">
                  <div className="text-xs text-ink-muted mb-2 font-medium">Personality Interpretation</div>
                  <p className="text-sm text-ink leading-relaxed">
                    High Openness and Conscientiousness indicate a creative yet disciplined approach. Strong Agreeableness
                    paired with low Neuroticism suggests emotional stability and cooperative engagement. Moderate Extraversion
                    reflects balanced social interaction — neither withdrawn nor overstimulating.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Core Beliefs */}
          {activeTab === "beliefs" && (
            <div className="space-y-4">
              {coreBeliefs.map((b) => (
                <div key={b.id} className="bg-surface rounded-xl border border-hairline p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-amber-500" />
                      <span className="px-2 py-0.5 rounded bg-amber-500/10 text-[10px] font-medium text-amber-600 uppercase">
                        {b.category}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-ink-muted">Conviction</span>
                      <span className="text-sm font-medium text-amber-600">{b.conviction}%</span>
                    </div>
                  </div>
                  <p className="text-sm text-ink leading-relaxed mb-3">{b.belief}</p>
                  <div className="w-full h-2 bg-canvas rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${b.conviction}%` }}
                      transition={{ duration: 1 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Identity Evolution */}
          {activeTab === "evolution" && (
            <div className="bg-surface rounded-xl border border-hairline p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-medium text-ink">Identity Evolution</h3>
                  <p className="text-xs text-ink-muted mt-1">How the AI&apos;s identity has shifted over time</p>
                </div>
              </div>
              <div className="relative">
                <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-amber-500/20" />
                <div className="space-y-6">
                  {identityEvolution.map((e, i) => (
                    <div key={e.period} className="relative flex items-start gap-4 pl-2">
                      <motion.div
                        className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center z-10 flex-shrink-0"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: i * 0.15 }}
                      >
                        <span className="text-[10px] font-bold text-white">{i + 1}</span>
                      </motion.div>
                      <div className="flex-1 bg-canvas rounded-xl p-4 border border-hairline">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <span className="text-sm font-medium text-ink">{e.period}</span>
                            <span className="text-xs text-ink-muted ml-2">{e.date}</span>
                          </div>
                          <span className="text-xs font-medium text-amber-600">{e.coherence}/100</span>
                        </div>
                        <p className="text-xs text-ink-muted mb-1">Traits: {e.traits}</p>
                        <p className="text-xs text-amber-600 font-medium">{e.milestone}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Identity Conflicts */}
          {activeTab === "conflicts" && (
            <div className="space-y-4">
              {identityConflicts.map((c) => (
                <div key={c.id} className="bg-surface rounded-xl border border-hairline p-5">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-medium text-ink">{c.conflict}</h3>
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                      c.tension > 60 ? "bg-orange-500/10 text-orange-600" :
                      c.tension > 40 ? "bg-amber-500/10 text-amber-600" :
                      "bg-green-500/10 text-green-600"
                    }`}>
                      Tension: {c.tension}%
                    </span>
                  </div>
                  <div className="flex items-center gap-4 mb-3">
                    <div className="flex-1 bg-canvas rounded-lg p-2 text-center">
                      <span className="text-xs font-medium text-amber-600">{c.valueA}</span>
                    </div>
                    <div className="text-ink-muted text-xs">vs</div>
                    <div className="flex-1 bg-canvas rounded-lg p-2 text-center">
                      <span className="text-xs font-medium text-amber-600">{c.valueB}</span>
                    </div>
                  </div>
                  <div className="bg-canvas rounded-lg p-3">
                    <div className="text-[10px] text-ink-muted mb-1 font-medium">Resolution Strategy</div>
                    <p className="text-xs text-ink">{c.resolution}</p>
                  </div>
                  <div className="mt-3">
                    <div className="w-full h-2 bg-canvas rounded-full overflow-hidden">
                      <motion.div
                        className={`h-full rounded-full ${
                          c.tension > 60 ? "bg-orange-500" : c.tension > 40 ? "bg-amber-500" : "bg-green-500"
                        }`}
                        initial={{ width: 0 }}
                        animate={{ width: `${c.tension}%` }}
                        transition={{ duration: 1 }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Soul Metrics */}
          {activeTab === "metrics" && (
            <div className="grid md:grid-cols-3 gap-4">
              {[
                { name: "Coherence", score: 94.2, description: "Internal consistency of identity elements", icon: Layers },
                { name: "Authenticity", score: 91.8, description: "Alignment between stated and demonstrated values", icon: Eye },
                { name: "Consistency", score: 93.7, description: "Stability of behavior across contexts", icon: RefreshCw },
              ].map((m) => (
                <div key={m.name} className="bg-surface rounded-xl border border-hairline p-5">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center">
                      <m.icon className="h-5 w-5 text-amber-600" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-ink">{m.name}</div>
                      <div className="text-[10px] text-ink-muted">{m.description}</div>
                    </div>
                  </div>
                  <div className="text-center mb-3">
                    <div className="text-3xl font-medium text-amber-600">{m.score}</div>
                    <div className="text-xs text-ink-muted">out of 100</div>
                  </div>
                  <div className="w-full h-3 bg-canvas rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${m.score}%` }}
                      transition={{ duration: 1.2 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
