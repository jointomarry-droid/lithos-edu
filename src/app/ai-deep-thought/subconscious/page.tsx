"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  DashboardSidebar,
  DashboardHeader,
} from "@/components/layout/DashboardSidebar";
import {
  Eye,
  EyeOff,
  Brain,
  Sparkles,
  Activity,
  Clock,
  TrendingUp,
  AlertTriangle,
  RefreshCw,
  Zap,
  Target,
  Layers,
  GitBranch,
  Globe,
  Shield,
  Search,
  BarChart3,
  Download,
  Filter,
  Network,
  Moon,
} from "lucide-react";

const latentSpaceClusters = [
  { id: 1, label: "Student Behavior", x: 18, y: 25, size: 48, density: 92, color: "bg-indigo-500" },
  { id: 2, label: "Academic Performance", x: 52, y: 18, size: 56, density: 88, color: "bg-indigo-400" },
  { id: 3, label: "Parent Sentiment", x: 78, y: 32, size: 38, density: 76, color: "bg-violet-500" },
  { id: 4, label: "Financial Patterns", x: 30, y: 62, size: 42, density: 84, color: "bg-indigo-600" },
  { id: 5, label: "Staff Workload", x: 68, y: 58, size: 35, density: 71, color: "bg-violet-400" },
  { id: 6, label: "Temporal Cycles", x: 45, y: 80, size: 30, density: 65, color: "bg-indigo-300" },
  { id: 7, label: "Social Dynamics", x: 85, y: 75, size: 44, density: 89, color: "bg-violet-600" },
  { id: 8, label: "Hidden Correlations", x: 12, y: 82, size: 28, density: 58, color: "bg-indigo-200" },
];

const implicitKnowledge = [
  { concept: "Friday Effect", strength: 94, description: "Student engagement drops 23% on Fridays across all grades", domain: "Behavioral", discovered: "Implicit" },
  { concept: "Fee-Performance Link", strength: 87, description: "Late fee payment correlates with 12% lower academic performance", domain: "Financial", discovered: "Latent" },
  { concept: "Morning Alertness", strength: 82, description: "First-period attendance predicts test scores with r=0.68", domain: "Temporal", discovered: "Unconscious" },
  { concept: "Peer Clustering", strength: 79, description: "Students cluster into 4 distinct social-academic groups", domain: "Social", discovered: "Latent" },
  { concept: "Seasonal Motivation", strength: 73, description: "Motivation dips in November, peaks in February and October", domain: "Behavioral", discovered: "Implicit" },
  { concept: "Teacher Influence", strength: 71, description: "Single teacher accounts for 34% of variance in class engagement", domain: "Academic", discovered: "Latent" },
  { concept: "Communication Decay", strength: 68, description: "Parent response rate halves after 3 unanswered emails", domain: "Social", discovered: "Unconscious" },
];

const hiddenPatterns = [
  { pattern: "Grade-Level Transition Dip", type: "Seasonal", confidence: 89, occurrences: 47, description: "Performance drops 8% during grade transitions (Grade 9→10, 10→11)", lastDetected: "2 hrs ago" },
  { pattern: "Rain-Day Attendance Spiral", type: "Weather", confidence: 84, occurrences: 32, description: "Rain triggers 15% absence spike, which compounds for 3 days", lastDetected: "1 day ago" },
  { pattern: "Lunch-Break Residue", type: "Behavioral", confidence: 78, occurrences: 89, description: "Post-lunch class engagement lags by 22 minutes on average", lastDetected: "30 min ago" },
  { pattern: "Exam Week Sleep Debt", type: "Health", confidence: 91, occurrences: 28, description: "Sleep debt accumulates during exam weeks, affecting next-week performance", lastDetected: "4 hrs ago" },
  { pattern: "New-Teacher Honeymoon", type: "Social", confidence: 76, occurrences: 12, description: "New teachers see 40% higher engagement in first month, then normalize", lastDetected: "3 days ago" },
];

const subconsciousTriggers = [
  { trigger: "Attendance < 80% for 5 days", response: "Auto-flag student as at-risk", bypassLevel: "Immediate", fireRate: "12/day", accuracy: 94 },
  { trigger: "Grade drop > 15% in 2 weeks", response: "Generate intervention recommendation", bypassLevel: "Immediate", fireRate: "8/day", accuracy: 91 },
  { trigger: "Parent sentiment score < 40", response: "Queue empathetic communication template", bypassLevel: "Rapid", fireRate: "5/day", accuracy: 87 },
  { trigger: "Teacher workload > 95%", response: "Redistribute assignments automatically", bypassLevel: "Rapid", fireRate: "3/day", accuracy: 89 },
  { trigger: "Fee payment > 30 days late", response: "Escalate to admin with payment plan", bypassLevel: "Immediate", fireRate: "2/day", accuracy: 96 },
  { trigger: "Social isolation detected", response: "Alert counselor + suggest peer pairing", bypassLevel: "Deliberate", fireRate: "1/day", accuracy: 78 },
];

const dreamResidue = [
  { id: 1, title: "Unfinished Risk Model Recalibration", origin: "Dream Session #487", progress: 67, fragments: 23, status: "incomplete", description: "Partially integrated new behavioral signals into risk model v3.2" },
  { id: 2, title: "Memory Consolidation Overflow", origin: "Overnight Batch", progress: 45, fragments: 56, status: "processing", description: "2,340 memory fragments being reorganized into long-term storage" },
  { id: 3, title: "Pattern Synthesis Artifact", origin: "Dream Session #485", progress: 89, fragments: 12, status: "residual", description: "Weak correlation patterns that didn't meet threshold but retained for future reference" },
  { id: 4, title: "Intuition Cache Warming", origin: "Background Process", progress: 34, fragments: 41, status: "warming", description: "Pre-computing intuitive responses for high-frequency queries" },
];

const capabilityFrontier = [
  { capability: "Multi-modal Reasoning", explored: 78, unexplored: 22, potential: "high" },
  { capability: "Emotional Intelligence", explored: 65, unexplored: 35, potential: "high" },
  { capability: "Creative Generation", explored: 42, unexplored: 58, potential: "very-high" },
  { capability: "Causal Inference", explored: 55, unexplored: 45, potential: "high" },
  { capability: "Social Modeling", explored: 71, unexplored: 29, potential: "medium" },
  { capability: "Temporal Reasoning", explored: 83, unexplored: 17, potential: "medium" },
];

const latentAssociations = [
  { source: "Attendance", target: "Grade Velocity", strength: 0.82, confidence: 91, status: "active" },
  { source: "Parent Engagement", target: "Student Performance", strength: 0.74, confidence: 87, status: "active" },
  { source: "Teacher Feedback", target: "Student Motivation", strength: 0.69, confidence: 83, status: "emerging" },
  { source: "Fee Payment", target: "Family Stress Indicators", strength: 0.61, confidence: 79, status: "emerging" },
  { source: "Library Usage", target: "Academic Curiosity", strength: 0.57, confidence: 74, status: "weak" },
  { source: "Extracurriculars", target: "Social Competence", strength: 0.73, confidence: 88, status: "active" },
];

const intuitionCache = [
  { query: "Is this student at risk?", response: "Yes — 87% probability. Attendance pattern + grade velocity match historical at-risk profile.", hitRate: 94, lastUsed: "12s ago" },
  { query: "Should I escalate this parent concern?", response: "Not yet — sentiment score is 42, above escalation threshold of 35. Monitor for 48h.", hitRate: 89, lastUsed: "2m ago" },
  { query: "Is the teacher overloaded?", response: "Yes — workload at 97%. Recommendation: redistribute 2 assignments from Section B.", hitRate: 91, lastUsed: "8m ago" },
  { query: "Will attendance recover?", response: "Unlikely without intervention — model predicts 3-day continuation of current trend.", hitRate: 86, lastUsed: "15m ago" },
];

const stats = [
  { label: "Latent Dimensions", value: "4,096", icon: Layers, color: "text-indigo-500" },
  { label: "Implicit Patterns", value: "2,847", icon: Network, color: "text-violet-500" },
  { label: "Hidden Capabilities", value: "342 undiscovered", icon: EyeOff, color: "text-indigo-400" },
  { label: "Subconscious Processes", value: "12,450/day", icon: Activity, color: "text-violet-400" },
  { label: "Latent Clusters", value: "67", icon: Globe, color: "text-indigo-600" },
  { label: "Cache Hit Rate", value: "94.2%", icon: Zap, color: "text-semantic-success" },
];

const particlePositions = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: 2 + Math.random() * 4,
  duration: 3 + Math.random() * 4,
  delay: Math.random() * 2,
}));

export default function SubconsciousPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/subconscious" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Subconscious Layer"
          subtitle="Hidden processing, implicit knowledge, and unexplored latent capabilities"
          actions={
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-canvas border border-hairline rounded-lg text-xs text-ink-muted">
                <Filter className="h-3.5 w-3.5" />
                Filter
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-xs font-medium">
                <EyeOff className="h-3.5 w-3.5" />
                Deep Scan
              </button>
            </div>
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
                className="bg-surface rounded-xl p-4 border border-hairline relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-transparent to-violet-500/5 pointer-events-none" />
                <div className="relative">
                  <div className="flex items-center gap-2 mb-2">
                    <stat.icon className={`h-4 w-4 ${stat.color}`} />
                    <span className="text-[10px] text-ink-muted uppercase tracking-wider">{stat.label}</span>
                  </div>
                  <div className="text-xl font-semibold text-ink">{stat.value}</div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Latent Space Explorer */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-surface rounded-xl border border-hairline p-6 mb-6 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/3 via-transparent to-violet-500/3 pointer-events-none" />
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Network className="h-4 w-4 text-indigo-500" />
                  <h3 className="font-medium text-ink">Latent Space Explorer</h3>
                </div>
                <div className="flex items-center gap-2 text-[10px] text-ink-muted">
                  <span>4,096 dimensions</span>
                  <span>&middot;</span>
                  <span>67 clusters</span>
                </div>
              </div>
              <div className="relative h-72 bg-canvas rounded-xl overflow-hidden">
                {/* Gradient mesh background */}
                <div className="absolute inset-0 opacity-30">
                  <div className="absolute top-0 left-0 w-1/3 h-1/2 bg-gradient-to-br from-indigo-500/40 to-transparent rounded-full blur-3xl" />
                  <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-gradient-to-tl from-violet-500/30 to-transparent rounded-full blur-3xl" />
                  <div className="absolute top-1/3 left-1/3 w-1/4 h-1/4 bg-gradient-to-r from-indigo-400/25 to-transparent rounded-full blur-2xl" />
                </div>
                {/* Floating particles */}
                {particlePositions.map((p) => (
                  <motion.div
                    key={p.id}
                    className="absolute rounded-full bg-indigo-400/40"
                    style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size }}
                    animate={{
                      y: [0, -15, 0],
                      opacity: [0.3, 0.8, 0.3],
                    }}
                    transition={{
                      duration: p.duration,
                      repeat: Infinity,
                      delay: p.delay,
                    }}
                  />
                ))}
                {/* Cluster nodes */}
                {latentSpaceClusters.map((cluster) => (
                  <motion.div
                    key={cluster.id}
                    className="absolute flex flex-col items-center"
                    style={{ left: `${cluster.x}%`, top: `${cluster.y}%`, transform: "translate(-50%, -50%)" }}
                    animate={{ scale: [1, 1.08, 1] }}
                    transition={{ duration: 3, repeat: Infinity, delay: cluster.id * 0.4 }}
                  >
                    <div
                      className={`rounded-full ${cluster.color}/20 border ${cluster.color.replace("bg-", "border-")}/40 flex items-center justify-center`}
                      style={{ width: cluster.size, height: cluster.size }}
                    >
                      <div
                        className={`rounded-full ${cluster.color} animate-pulse`}
                        style={{ width: cluster.size * 0.4, height: cluster.size * 0.4 }}
                      />
                    </div>
                    <span className="text-[9px] text-ink-muted mt-1 font-medium whitespace-nowrap">{cluster.label}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-6 mb-6">
            {/* Implicit Knowledge */}
            <div className="bg-surface rounded-xl border border-hairline p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Brain className="h-4 w-4 text-indigo-500" />
                  <h3 className="font-medium text-ink">Implicit Knowledge</h3>
                </div>
                <span className="text-[10px] text-ink-muted">Knowledge not yet surfaced</span>
              </div>
              <div className="space-y-3">
                {implicitKnowledge.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="p-3 bg-canvas rounded-lg border border-hairline hover:border-indigo-500/30 transition-colors relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 to-transparent pointer-events-none" />
                    <div className="relative">
                      <div className="flex items-center justify-between mb-1.5">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-medium text-ink">{item.concept}</span>
                          <span className="px-1.5 py-0.5 rounded text-[9px] bg-indigo-500/10 text-indigo-500">{item.domain}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="text-[10px] text-ink-muted">{item.strength}%</span>
                          <div className="w-12 h-1.5 bg-canvas rounded-full overflow-hidden">
                            <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${item.strength}%` }} />
                          </div>
                        </div>
                      </div>
                      <p className="text-[10px] text-ink-muted leading-relaxed">{item.description}</p>
                      <span className="text-[9px] text-ink-tertiary mt-1 inline-block">{item.discovered}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Hidden Patterns */}
            <div className="bg-surface rounded-xl border border-hairline p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Eye className="h-4 w-4 text-violet-500" />
                  <h3 className="font-medium text-ink">Hidden Patterns</h3>
                </div>
                <span className="text-[10px] text-ink-muted">Subconscious detections</span>
              </div>
              <div className="space-y-3">
                {hiddenPatterns.map((pattern, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="p-3 bg-canvas rounded-lg border-l-3 border-violet-500/40"
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-medium text-ink">{pattern.pattern}</span>
                        <span className="px-1.5 py-0.5 rounded text-[9px] bg-violet-500/10 text-violet-500">{pattern.type}</span>
                      </div>
                      <span className={`px-1.5 py-0.5 rounded text-[9px] font-medium ${
                        pattern.confidence >= 90 ? "bg-semantic-success/10 text-semantic-success" :
                        pattern.confidence >= 80 ? "bg-fin-orange/10 text-fin-orange" :
                        "bg-report-yellow/10 text-report-yellow"
                      }`}>
                        {pattern.confidence}%
                      </span>
                    </div>
                    <p className="text-[10px] text-ink-muted leading-relaxed mb-1.5">{pattern.description}</p>
                    <div className="flex items-center gap-3 text-[9px] text-ink-tertiary">
                      <span>{pattern.occurrences} occurrences</span>
                      <span>{pattern.lastDetected}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6 mb-6">
            {/* Subconscious Triggers */}
            <div className="lg:col-span-2 bg-surface rounded-xl border border-hairline p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Zap className="h-4 w-4 text-indigo-400" />
                  <h3 className="font-medium text-ink">Subconscious Triggers</h3>
                </div>
                <span className="text-[10px] text-ink-muted">Auto-activated responses</span>
              </div>
              <div className="space-y-2.5">
                {subconsciousTriggers.map((trigger, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center gap-3 p-3 bg-canvas rounded-lg border border-hairline hover:border-indigo-500/30 transition-colors"
                  >
                    <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-xs font-medium text-ink font-mono">{trigger.trigger}</span>
                      </div>
                      <p className="text-[10px] text-ink-muted">{trigger.response}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className={`px-1.5 py-0.5 rounded text-[9px] font-medium ${
                        trigger.bypassLevel === "Immediate" ? "bg-semantic-danger/10 text-semantic-danger" :
                        trigger.bypassLevel === "Rapid" ? "bg-fin-orange/10 text-fin-orange" :
                        "bg-report-yellow/10 text-report-yellow"
                      }`}>
                        {trigger.bypassLevel}
                      </span>
                      <span className="text-[10px] text-ink-muted">{trigger.fireRate}</span>
                      <span className="text-[10px] font-medium text-indigo-500">{trigger.accuracy}%</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Dream Residue */}
            <div className="bg-surface rounded-xl border border-hairline p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Moon className="h-4 w-4 text-violet-500" />
                  <h3 className="font-medium text-ink">Dream Residue</h3>
                </div>
                <span className="text-[10px] text-ink-muted">Leftover processing</span>
              </div>
              <div className="space-y-3">
                {dreamResidue.map((residue) => (
                  <motion.div
                    key={residue.id}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3 bg-canvas rounded-lg border border-hairline"
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-medium text-ink truncate mr-2">{residue.title}</span>
                      <span className={`px-1.5 py-0.5 rounded text-[9px] font-medium ${
                        residue.status === "processing" ? "bg-indigo-500/10 text-indigo-500" :
                        residue.status === "incomplete" ? "bg-fin-orange/10 text-fin-orange" :
                        residue.status === "warming" ? "bg-violet-500/10 text-violet-500" :
                        "bg-ink-tertiary/10 text-ink-tertiary"
                      }`}>
                        {residue.status}
                      </span>
                    </div>
                    <p className="text-[10px] text-ink-muted leading-relaxed mb-2">{residue.description}</p>
                    <div className="mb-2">
                      <div className="w-full h-1.5 bg-canvas rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${residue.progress}%` }}
                          transition={{ duration: 1 }}
                          className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"
                        />
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-[9px] text-ink-tertiary">
                      <span>{residue.fragments} fragments</span>
                      <span>{residue.origin}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-6 mb-6">
            {/* Capability Frontier */}
            <div className="bg-surface rounded-xl border border-hairline p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Target className="h-4 w-4 text-indigo-500" />
                  <h3 className="font-medium text-ink">Capability Frontier</h3>
                </div>
                <span className="text-[10px] text-ink-muted">What the AI can do vs hasn&apos;t tried</span>
              </div>
              <div className="space-y-4">
                {capabilityFrontier.map((cap) => (
                  <div key={cap.capability}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-medium text-ink">{cap.capability}</span>
                      <span className={`px-1.5 py-0.5 rounded text-[9px] font-medium ${
                        cap.potential === "very-high" ? "bg-semantic-danger/10 text-semantic-danger" :
                        cap.potential === "high" ? "bg-fin-orange/10 text-fin-orange" :
                        "bg-report-yellow/10 text-report-yellow"
                      }`}>
                        {cap.potential} potential
                      </span>
                    </div>
                    <div className="w-full h-3 bg-canvas rounded-full overflow-hidden flex">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${cap.explored}%` }}
                        transition={{ duration: 1 }}
                        className="h-full bg-indigo-500"
                      />
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${cap.unexplored}%` }}
                        transition={{ duration: 1, delay: 0.3 }}
                        className="h-full bg-indigo-300/30"
                      />
                    </div>
                    <div className="flex items-center justify-between text-[9px] text-ink-tertiary mt-1">
                      <span>{cap.explored}% explored</span>
                      <span>{cap.unexplored}% unexplored</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Latent Associations */}
            <div className="bg-surface rounded-xl border border-hairline p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <GitBranch className="h-4 w-4 text-violet-500" />
                  <h3 className="font-medium text-ink">Latent Associations</h3>
                </div>
                <span className="text-[10px] text-ink-muted">Weak links that could become strong</span>
              </div>
              <div className="space-y-2.5">
                {latentAssociations.map((assoc, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="p-3 bg-canvas rounded-lg border border-hairline"
                  >
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-xs font-medium text-ink">{assoc.source}</span>
                      <svg className="h-3 w-3 text-violet-400 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                      <span className="text-xs font-medium text-ink">{assoc.target}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-[10px] text-ink-muted">Strength: {assoc.strength}</span>
                        <span className="text-[10px] text-ink-muted">Confidence: {assoc.confidence}%</span>
                      </div>
                      <span className={`px-1.5 py-0.5 rounded text-[9px] font-medium ${
                        assoc.status === "active" ? "bg-semantic-success/10 text-semantic-success" :
                        assoc.status === "emerging" ? "bg-violet-500/10 text-violet-500" :
                        "bg-ink-tertiary/10 text-ink-tertiary"
                      }`}>
                        {assoc.status}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Intuition Cache */}
          <div className="bg-surface rounded-xl border border-hairline p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4 text-indigo-500" />
                <h3 className="font-medium text-ink">Intuition Cache</h3>
              </div>
              <span className="text-[10px] text-ink-muted">Pre-computed intuitive responses</span>
            </div>
            <div className="grid md:grid-cols-2 gap-3">
              {intuitionCache.map((cache, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="p-4 bg-canvas rounded-lg border border-hairline"
                >
                  <p className="text-xs font-medium text-ink mb-2 font-mono">&quot;{cache.query}&quot;</p>
                  <p className="text-[10px] text-ink-muted leading-relaxed mb-2">{cache.response}</p>
                  <div className="flex items-center justify-between text-[9px]">
                    <span className="text-ink-tertiary">Hit rate: {cache.hitRate}%</span>
                    <span className="text-ink-tertiary">Last used: {cache.lastUsed}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
