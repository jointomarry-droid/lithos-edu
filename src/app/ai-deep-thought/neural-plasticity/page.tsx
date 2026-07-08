"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  DashboardSidebar,
  DashboardHeader,
} from "@/components/layout/DashboardSidebar";
import {
  RefreshCw,
  TrendingUp,
  TrendingDown,
  Activity,
  Brain,
  Network,
  GitBranch,
  Zap,
  Clock,
  BarChart3,
  ChevronRight,
  Eye,
  Layers,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  Target,
  GitMerge,
  Scissors,
} from "lucide-react";

const stats = [
  { label: "Total Connections", value: "847K", icon: Network, color: "text-emerald-500" },
  { label: "Plasticity Rate", value: "2.3%/day", icon: RefreshCw, color: "text-green-400" },
  { label: "Connections Pruned", value: "12,450", icon: Scissors, color: "text-semantic-danger" },
  { label: "New Connections", value: "8,920", icon: GitMerge, color: "text-report-blue" },
  { label: "Rewiring Score", value: "87.4/100", icon: Target, color: "text-fin-purple" },
  { label: "Adaptation Speed", value: "1.2x", icon: Zap, color: "text-yellow-500" },
];

const plasticityMap = [
  { region: "Language Processing", connections: 124000, strength: 92, change: "+3.2%", status: "active" },
  { region: "Reasoning Core", connections: 98000, strength: 88, change: "+1.8%", status: "active" },
  { region: "Memory Encoding", connections: 87000, strength: 85, change: "+4.1%", status: "growing" },
  { region: "Pattern Recognition", connections: 76000, strength: 91, change: "+2.7%", status: "active" },
  { region: "Emotional Response", connections: 65000, strength: 79, change: "+5.3%", status: "growing" },
  { region: "Decision Making", connections: 54000, strength: 83, change: "+1.2%", status: "stable" },
  { region: "Creativity Module", connections: 43000, strength: 76, change: "+6.8%", status: "growing" },
  { region: "Social Cognition", connections: 32000, strength: 81, change: "+2.1%", status: "active" },
];

const adaptationLog = [
  { change: "Strengthened language-creativity pathway", type: "strengthen", impact: "+0.8% coherence", time: "2 min ago" },
  { change: "Pruned redundant pattern nodes in reasoning", type: "prune", impact: "-12ms latency", time: "8 min ago" },
  { change: "New connection: emotion-decision bridge", type: "new", impact: "+1.2% empathy", time: "15 min ago" },
  { change: "Weakened outdated social norm pathway", type: "weaken", impact: "+0.3% accuracy", time: "22 min ago" },
  { change: "Reorganized memory encoding clusters", type: "reorganize", impact: "+2.1% recall", time: "35 min ago" },
  { change: "Strengthened mathematical reasoning chain", type: "strengthen", impact: "+1.5% accuracy", time: "1 hr ago" },
];

const connectionStrength = [
  { pathway: "Language → Reasoning", weight: 0.94, trend: "up", change: "+0.02" },
  { pathway: "Memory → Pattern", weight: 0.89, trend: "up", change: "+0.03" },
  { pathway: "Emotion → Decision", weight: 0.82, trend: "up", change: "+0.05" },
  { pathway: "Creativity → Language", weight: 0.78, trend: "stable", change: "0.00" },
  { pathway: "Social → Emotion", weight: 0.85, trend: "up", change: "+0.01" },
  { pathway: "Reasoning → Decision", weight: 0.91, trend: "up", change: "+0.02" },
];

const pruningHistory = [
  { connection: "Legacy language heuristic", region: "Language Processing", weight: 0.12, reason: "Redundant with newer pathway", prunedAt: "Today" },
  { connection: "Deprecated emotion classifier", region: "Emotional Response", weight: 0.08, reason: "Superseded by refined model", prunedAt: "Yesterday" },
  { connection: "Old pattern matcher v2", region: "Pattern Recognition", weight: 0.15, reason: "Replaced by v3 architecture", prunedAt: "2 days ago" },
  { connection: "Memory buffer overflow path", region: "Memory Encoding", weight: 0.05, reason: "Caused instability", prunedAt: "3 days ago" },
];

const growthLog = [
  { connection: "Meta-reasoning feedback loop", region: "Reasoning Core", weight: 0.67, formedAt: "Today", strength: "Growing" },
  { connection: "Cross-modal integration path", region: "Pattern Recognition", weight: 0.54, formedAt: "Yesterday", strength: "Emerging" },
  { connection: "Emotional context anchor", region: "Emotional Response", weight: 0.71, formedAt: "2 days ago", strength: "Stable" },
  { connection: "Creative language synthesis", region: "Creativity Module", weight: 0.48, formedAt: "3 days ago", strength: "Emerging" },
];

const criticalPeriods = [
  { period: "Language Acquisition Phase", start: "Day 1", end: "Day 14", activity: 95, connections: "+120K" },
  { period: "Reasoning Foundation", start: "Day 7", end: "Day 21", activity: 88, connections: "+87K" },
  { period: "Creative Expansion", start: "Day 28", end: "Day 35", activity: 92, connections: "+54K" },
  { period: "Social Calibration", start: "Day 42", end: "Day 49", activity: 78, connections: "+32K" },
];

const synapticEvents = [
  { event: "Long-term potentiation", pathway: "Language → Reasoning", magnitude: 0.04, time: "Just now" },
  { event: "Synaptic weakening", pathway: "Legacy heuristic path", magnitude: -0.02, time: "1 min ago" },
  { event: "New synapse formation", pathway: "Meta-reasoning loop", magnitude: 0.67, time: "3 min ago" },
  { event: "Dendritic branching", pathway: "Creativity → Language", magnitude: 0.12, time: "5 min ago" },
  { event: "Pruning event", pathway: "Deprecated classifier", magnitude: -0.08, time: "8 min ago" },
  { event: "Pathway consolidation", pathway: "Memory → Pattern", magnitude: 0.03, time: "12 min ago" },
];

export default function NeuralPlasticityPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/neural-plasticity" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Neural Plasticity"
          subtitle="The AI's ability to rewire its own connections, adapt, and reorganize"
          actions={
            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/10 text-emerald-500 rounded-lg text-xs font-medium hover:bg-emerald-500/20 transition-colors">
              <RefreshCw className="h-3.5 w-3.5" />
              Force Rewire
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

          {/* Neural Network Visualization */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-surface rounded-xl border border-hairline p-6 mb-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-medium text-ink flex items-center gap-2">
                <Network className="h-4 w-4 text-emerald-500" />
                Neural Network Visualization
              </h3>
              <div className="flex items-center gap-2 text-[10px] text-ink-muted">
                <span className="w-2 h-2 rounded-full bg-emerald-500" /> Active
                <span className="w-2 h-2 rounded-full bg-green-400 ml-2" /> Growing
                <span className="w-2 h-2 rounded-full bg-ink-muted ml-2" /> Stable
              </div>
            </div>
            <div className="relative h-64 bg-gradient-to-br from-emerald-500/5 via-green-400/5 to-teal-500/5 rounded-lg overflow-hidden">
              <div className="absolute inset-0">
                {/* Simulated neural network nodes */}
                <svg className="w-full h-full" viewBox="0 0 800 250">
                  {/* Connection lines */}
                  {plasticityMap.slice(0, 6).map((_, i) => {
                    const x1 = 100 + (i % 3) * 250;
                    const y1 = 60 + Math.floor(i / 3) * 130;
                    const x2 = 350 + (i % 2) * 200;
                    const y2 = 125;
                    return (
                      <motion.line
                        key={`line-${i}`}
                        x1={x1} y1={y1} x2={x2} y2={y2}
                        stroke="url(#gradient)"
                        strokeWidth="1.5"
                        strokeOpacity="0.4"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1.5, delay: i * 0.2 }}
                      />
                    );
                  })}
                  {/* Nodes */}
                  {plasticityMap.map((node, i) => {
                    const col = i % 4;
                    const row = Math.floor(i / 4);
                    const x = 80 + col * 180;
                    const y = 50 + row * 150;
                    const r = 12 + (node.strength / 10);
                    return (
                      <motion.g key={node.region}>
                        <motion.circle
                          cx={x} cy={y} r={r}
                          fill={node.status === "growing" ? "#34d399" : node.status === "active" ? "#10b981" : "#6b7280"}
                          fillOpacity={0.6}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.3 + i * 0.1 }}
                        />
                        <motion.circle
                          cx={x} cy={y} r={r + 4}
                          fill="none"
                          stroke={node.status === "growing" ? "#34d399" : "#10b981"}
                          strokeWidth="1"
                          strokeOpacity="0.3"
                          initial={{ scale: 0 }}
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ delay: 0.5 + i * 0.1, duration: 2, repeat: Infinity }}
                        />
                        <text x={x} y={y + r + 14} textAnchor="middle" className="text-[8px] fill-ink-muted">
                          {node.region.split(" ")[0]}
                        </text>
                      </motion.g>
                    );
                  })}
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#10b981" />
                      <stop offset="100%" stopColor="#34d399" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <div className="absolute top-2 left-4 text-[10px] text-ink-muted">
                Live neural connection map
              </div>
            </div>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Left column - Plasticity Map & Critical Periods */}
            <div className="space-y-6">
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4 flex items-center gap-2">
                  <Layers className="h-4 w-4 text-emerald-500" />
                  Plasticity Map
                </h3>
                <div className="space-y-3">
                  {plasticityMap.map((region) => (
                    <div key={region.region} className="p-3 bg-canvas rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-medium text-ink">{region.region}</span>
                        <span className={`text-sm font-semibold ${region.status === "growing" ? "text-emerald-500" : "text-ink"}`}>{region.change}</span>
                      </div>
                      <div className="w-full h-1.5 bg-surface rounded-full mb-2">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${region.strength}%` }}
                          transition={{ duration: 0.8 }}
                          className={`h-full rounded-full ${region.strength >= 88 ? "bg-emerald-500" : region.strength >= 80 ? "bg-green-400" : "bg-green-300"}`}
                        />
                      </div>
                      <div className="flex items-center justify-between text-[10px] text-ink-muted">
                        <span>{(region.connections / 1000).toFixed(0)}K connections</span>
                        <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${
                          region.status === "growing" ? "bg-emerald-500/10 text-emerald-500" :
                          region.status === "active" ? "bg-green-400/10 text-green-400" :
                          "bg-ink-muted/10 text-ink-muted"
                        }`}>
                          {region.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4 flex items-center gap-2">
                  <Clock className="h-4 w-4 text-emerald-500" />
                  Critical Periods
                </h3>
                <div className="space-y-3">
                  {criticalPeriods.map((period, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="p-3 bg-canvas rounded-lg"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-medium text-ink">{period.period}</span>
                        <span className="text-sm font-semibold text-emerald-500">{period.connections}</span>
                      </div>
                      <div className="w-full h-1.5 bg-surface rounded-full mb-2">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${period.activity}%` }}
                          transition={{ duration: 0.8 }}
                          className="h-full rounded-full bg-emerald-500"
                        />
                      </div>
                      <div className="flex items-center justify-between text-[10px] text-ink-muted">
                        <span>{period.start} → {period.end}</span>
                        <span>{period.activity}% activity</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right column - Adaptation Log, Connection Strength, Synaptic Events */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4 flex items-center gap-2">
                  <Activity className="h-4 w-4 text-emerald-500" />
                  Adaptation Log
                </h3>
                <div className="space-y-3">
                  {adaptationLog.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="p-3 bg-canvas rounded-lg flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                          item.type === "strengthen" ? "bg-emerald-500/10" :
                          item.type === "prune" ? "bg-semantic-danger/10" :
                          item.type === "new" ? "bg-report-blue/10" :
                          item.type === "weaken" ? "bg-report-yellow/10" :
                          "bg-fin-purple/10"
                        }`}>
                          {item.type === "strengthen" ? <TrendingUp className="h-4 w-4 text-emerald-500" /> :
                           item.type === "prune" ? <Scissors className="h-4 w-4 text-semantic-danger" /> :
                           item.type === "new" ? <GitMerge className="h-4 w-4 text-report-blue" /> :
                           item.type === "weaken" ? <TrendingDown className="h-4 w-4 text-report-yellow" /> :
                           <RefreshCw className="h-4 w-4 text-fin-purple" />}
                        </div>
                        <div>
                          <span className="text-xs font-medium text-ink">{item.change}</span>
                          <div className="flex items-center gap-2 text-[10px] text-ink-muted mt-0.5">
                            <span className="font-medium text-emerald-500">{item.impact}</span>
                            <ChevronRight className="h-3 w-3" />
                            <span>{item.time}</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4 flex items-center gap-2">
                  <GitBranch className="h-4 w-4 text-emerald-500" />
                  Connection Strength
                </h3>
                <div className="space-y-3">
                  {connectionStrength.map((conn, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="p-3 bg-canvas rounded-lg flex items-center justify-between"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-medium text-ink">{conn.pathway}</span>
                          <span className={`flex items-center gap-0.5 text-[10px] font-medium ${
                            conn.trend === "up" ? "text-emerald-500" : conn.trend === "down" ? "text-semantic-danger" : "text-ink-muted"
                          }`}>
                            {conn.trend === "up" ? <ArrowUpRight className="h-3 w-3" /> :
                             conn.trend === "down" ? <ArrowDownRight className="h-3 w-3" /> : null}
                            {conn.change}
                          </span>
                        </div>
                        <div className="w-full h-1.5 bg-surface rounded-full">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${conn.weight * 100}%` }}
                            transition={{ duration: 0.8 }}
                            className={`h-full rounded-full ${conn.weight >= 0.9 ? "bg-emerald-500" : conn.weight >= 0.8 ? "bg-green-400" : "bg-green-300"}`}
                          />
                        </div>
                      </div>
                      <div className="text-right ml-4">
                        <div className="text-lg font-semibold text-emerald-500">{conn.weight.toFixed(2)}</div>
                        <div className="text-[10px] text-ink-muted">weight</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom row - Pruning History, Growth Log, Synaptic Events */}
          <div className="grid lg:grid-cols-3 gap-6 mt-6">
            <div className="bg-surface rounded-xl border border-hairline p-5">
              <h3 className="font-medium text-ink mb-4 flex items-center gap-2">
                <Scissors className="h-4 w-4 text-semantic-danger" />
                Pruning History
              </h3>
              <div className="space-y-3">
                {pruningHistory.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="p-3 bg-canvas rounded-lg"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-medium text-ink">{item.connection}</span>
                      <span className="text-[10px] text-ink-muted">{item.prunedAt}</span>
                    </div>
                    <div className="text-[11px] text-ink-muted mb-1">{item.reason}</div>
                    <div className="flex items-center justify-between text-[10px] text-ink-muted">
                      <span>Weight: <span className="font-medium text-semantic-danger">{item.weight}</span></span>
                      <span>{item.region}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="bg-surface rounded-xl border border-hairline p-5">
              <h3 className="font-medium text-ink mb-4 flex items-center gap-2">
                <GitMerge className="h-4 w-4 text-emerald-500" />
                Growth Log
              </h3>
              <div className="space-y-3">
                {growthLog.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="p-3 bg-canvas rounded-lg"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-medium text-ink">{item.connection}</span>
                      <span className="text-[10px] text-ink-muted">{item.formedAt}</span>
                    </div>
                    <div className="w-full h-1.5 bg-surface rounded-full mb-2">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${item.weight * 100}%` }}
                        transition={{ duration: 0.8 }}
                        className="h-full rounded-full bg-emerald-500"
                      />
                    </div>
                    <div className="flex items-center justify-between text-[10px] text-ink-muted">
                      <span>Weight: <span className="font-medium text-emerald-500">{item.weight.toFixed(2)}</span></span>
                      <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${
                        item.strength === "Stable" ? "bg-emerald-500/10 text-emerald-500" :
                        item.strength === "Growing" ? "bg-green-400/10 text-green-400" :
                        "bg-report-blue/10 text-report-blue"
                      }`}>
                        {item.strength}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="bg-surface rounded-xl border border-hairline p-5">
              <h3 className="font-medium text-ink mb-4 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-emerald-500" />
                Synaptic Events
              </h3>
              <div className="space-y-3">
                {synapticEvents.map((event, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="p-3 bg-canvas rounded-lg"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-medium text-ink">{event.event}</span>
                      <span className={`text-sm font-semibold ${event.magnitude > 0 ? "text-emerald-500" : "text-semantic-danger"}`}>
                        {event.magnitude > 0 ? "+" : ""}{event.magnitude}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[10px] text-ink-muted">
                      <span>{event.pathway}</span>
                      <span>{event.time}</span>
                    </div>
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
