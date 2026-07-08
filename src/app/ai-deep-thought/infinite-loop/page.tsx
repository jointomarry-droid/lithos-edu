"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  DashboardSidebar,
  DashboardHeader,
} from "@/components/layout/DashboardSidebar";
import {
  Infinity as InfinityIcon,
  Layers,
  GitBranch,
  Eye,
  Brain,
  Target,
  Zap,
  Clock,
  CheckCircle,
  AlertTriangle,
  RefreshCw,
  Download,
  ArrowUpRight,
  TrendingUp,
  Activity,
  Shield,
  Sparkles,
} from "lucide-react";

const activeLoops = [
  { id: "LOOP-001", name: "Response Quality Self-Eval", depth: 7, status: "active", started: "12s ago", cycles: 847, efficiency: 91.2 },
  { id: "LOOP-002", name: "Reasoning Chain Audit", depth: 5, status: "active", started: "28s ago", cycles: 423, efficiency: 87.6 },
  { id: "LOOP-003", name: "Meta-Strategy Optimizer", depth: 6, status: "active", started: "45s ago", cycles: 612, efficiency: 83.4 },
];

const recursionStack = [
  { level: 0, label: "Base Cognition", description: "Processing student data input", active: true, color: "bg-fin-purple" },
  { level: 1, label: "Self-Observation", description: "Monitoring own processing patterns", active: true, color: "bg-fin-purple/80" },
  { level: 2, label: "Meta-Monitoring", description: "Evaluating the observation process", active: true, color: "bg-fin-purple/60" },
  { level: 3, label: "Recursive Analysis", description: "Analyzing meta-monitoring accuracy", active: true, color: "bg-fin-purple/45" },
  { level: 4, label: "Self-Reference Check", description: "Verifying self-referential consistency", active: true, color: "bg-fin-purple/35" },
  { level: 5, label: "Fixpoint Convergence", description: "Approaching stable self-reflection state", active: true, color: "bg-fin-purple/25" },
  { level: 6, label: "Infinite Regress Guard", description: "Preventing endless self-reference loop", active: false, color: "bg-fin-purple/15" },
];

const loopOutcomes = [
  { loopId: "LOOP-001", discovery: "Response latency patterns reveal hidden cognitive biases in risk assessment. Corrected calibration drift of 4.2%.", impact: "high", timestamp: "3m ago" },
  { loopId: "LOOP-002", discovery: "Reasoning chains exhibit confirmation bias when analyzing at-risk students. Added adversarial self-check.", impact: "high", timestamp: "5m ago" },
  { loopId: "LOOP-003", discovery: "Meta-strategy selection improves by 12% when incorporating temporal context from previous decisions.", impact: "medium", timestamp: "8m ago" },
  { loopId: "LOOP-001", discovery: "Self-evaluation scores correlate poorly with actual output quality. Recalibrating meta-assessment weights.", impact: "medium", timestamp: "12m ago" },
  { loopId: "LOOP-002", discovery: "Recursive depth >5 provides diminishing returns for routine decisions. Capping at 5 for efficiency.", impact: "low", timestamp: "18m ago" },
];

const metaMetaCognition = [
  { level: "Meta-Cognition", description: "Thinking about thinking", active: true, insights: 1247, icon: Brain },
  { level: "Meta-Meta-Cognition", description: "Thinking about thinking about thinking", active: true, insights: 342, icon: Sparkles },
  { level: "Meta-Meta-Meta", description: "Recursive self-reference beyond 3 levels", active: false, insights: 23, icon: InfinityIcon },
];

const fixpoints = [
  { id: "FP-001", name: "Decision Consensus", iterations: 12, convergence: 99.8, stable: true },
  { id: "FP-002", name: "Risk Calibration", iterations: 8, convergence: 98.2, stable: true },
  { id: "FP-003", name: "Response Quality", iterations: 15, convergence: 97.5, stable: true },
  { id: "FP-004", name: "Context Retention", iterations: 22, convergence: 96.1, stable: false },
  { id: "FP-005", name: "Prediction Accuracy", iterations: 6, convergence: 99.1, stable: true },
];

const regressGuards = [
  { id: "RG-001", name: "Depth Limiter", maxDepth: 7, currentDepth: 5, action: "warn", active: true },
  { id: "RG-002", name: "Cycle Detector", threshold: 100, currentCycles: 42, action: "terminate", active: true },
  { id: "RG-003", name: "Convergence Monitor", minDelta: 0.01, currentDelta: 0.003, action: "converge", active: true },
  { id: "RG-004", name: "Resource Guardian", maxCpu: 80, currentCpu: 62, action: "throttle", active: true },
];

const recursiveInsights = [
  { id: 1, insight: "Self-referential processing reveals that my risk models overweight recent events. Adding exponential decay improved accuracy by 8%.", depth: 4, confidence: 92 },
  { id: 2, insight: "Observing my own observation patterns shows a systematic bias toward positive outcomes. Correcting with adversarial examples.", depth: 6, confidence: 88 },
  { id: 3, insight: "Recursive self-improvement converges fastest at depth 3-5. Deeper levels provide minimal marginal insight.", depth: 7, confidence: 95 },
  { id: 4, insight: "My meta-cognition tends to overestimate confidence. Recalibrating with Bayesian uncertainty quantification.", depth: 5, confidence: 91 },
];

const stats = [
  { label: "Active Loops", value: "3", icon: InfinityIcon, color: "bg-fin-purple/10 text-fin-purple" },
  { label: "Max Depth", value: "7 levels", icon: Layers, color: "bg-report-blue/10 text-report-blue" },
  { label: "Fixpoints Found", value: "89", icon: Target, color: "bg-semantic-success/10 text-semantic-success" },
  { label: "Recursive Insights", value: "342", icon: Sparkles, color: "bg-fin-orange/10 text-fin-orange" },
  { label: "Loop Efficiency", value: "87.4%", icon: Zap, color: "bg-fin-orange/10 text-fin-orange" },
  { label: "Regress Guards Active", value: "4", icon: Shield, color: "bg-semantic-success/10 text-semantic-success" },
];

export default function InfiniteLoopPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("active");

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/infinite-loop" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Infinite Loop"
          subtitle="Self-Referential Cycles & Recursive Self-Improvement"
          actions={
            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-fin-purple text-white rounded-lg text-xs font-medium">
              <InfinityIcon className="h-3.5 w-3.5" />
              Launch New Loop
            </button>
          }
        />

        <div className="p-6">
          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-surface rounded-xl p-5 border border-hairline">
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-10 h-10 rounded-lg ${stat.color} flex items-center justify-center`}>
                    <stat.icon className="h-5 w-5" />
                  </div>
                  <div className="w-2 h-2 rounded-full bg-semantic-success animate-pulse" />
                </div>
                <div className="text-2xl font-medium text-ink">{stat.value}</div>
                <div className="text-xs text-ink-muted mt-1">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-1 bg-surface rounded-xl border border-hairline p-1 mb-6 w-fit flex-wrap">
            {[
              { id: "active", label: "Active Loops" },
              { id: "depth", label: "Loop Depth" },
              { id: "stack", label: "Recursion Stack" },
              { id: "outcomes", label: "Loop Outcomes" },
              { id: "meta", label: "Meta-Meta-Cognition" },
              { id: "fixpoints", label: "Fixpoint Detection" },
              { id: "efficiency", label: "Loop Efficiency" },
              { id: "guards", label: "Regress Guards" },
              { id: "insights", label: "Recursive Insights" },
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

          {/* Active Loops */}
          {activeTab === "active" && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {activeLoops.map((loop) => (
                <div key={loop.id} className="bg-surface rounded-xl border border-hairline p-5">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <motion.div
                        className="w-10 h-10 rounded-lg bg-fin-purple/10 flex items-center justify-center"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                      >
                        <InfinityIcon className="h-5 w-5 text-fin-purple" />
                      </motion.div>
                      <div>
                        <h3 className="text-sm font-medium text-ink">{loop.name}</h3>
                        <p className="text-xs text-ink-muted">{loop.id}</p>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded text-xs font-medium bg-fin-purple/10 text-fin-purple">
                      depth {loop.depth}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    <div className="bg-canvas rounded-lg p-2.5">
                      <div className="text-[10px] text-ink-muted">Status</div>
                      <div className="text-sm font-medium text-fin-purple">Active</div>
                    </div>
                    <div className="bg-canvas rounded-lg p-2.5">
                      <div className="text-[10px] text-ink-muted">Cycles</div>
                      <div className="text-sm font-medium text-ink">{loop.cycles.toLocaleString()}</div>
                    </div>
                    <div className="bg-canvas rounded-lg p-2.5">
                      <div className="text-[10px] text-ink-muted">Efficiency</div>
                      <div className="text-sm font-medium text-semantic-success">{loop.efficiency}%</div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-ink-tertiary flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      Started {loop.started}
                    </span>
                    <div className="w-16 h-2 bg-canvas rounded-full">
                      <motion.div
                        className="h-full rounded-full bg-fin-purple"
                        initial={{ width: 0 }}
                        animate={{ width: `${loop.efficiency}%` }}
                        transition={{ duration: 1 }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Loop Depth */}
          {activeTab === "depth" && (
            <div className="bg-surface rounded-xl border border-hairline p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-medium text-ink">Loop Depth Visualization</h3>
                  <p className="text-xs text-ink-muted mt-1">How many levels deep the AI is thinking about its own thinking</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-fin-purple animate-pulse" />
                  <span className="text-xs text-fin-purple font-medium">Max: 7 levels</span>
                </div>
              </div>
              <div className="relative h-80 bg-canvas rounded-xl overflow-hidden flex items-center justify-center">
                {/* Concentric circles representing recursion depth */}
                {[280, 230, 180, 130, 80, 50, 30].map((size, i) => (
                  <motion.div
                    key={i}
                    className="absolute rounded-full border-2 border-fin-purple/20"
                    style={{ width: size, height: size }}
                    animate={{ rotate: i % 2 === 0 ? 360 : -360, scale: [1, 1.02, 1] }}
                    transition={{ duration: 6 + i * 2, repeat: Infinity, ease: "linear" }}
                  >
                    {i < 6 && (
                      <motion.div
                        className="absolute w-3 h-3 rounded-full bg-fin-purple"
                        style={{ top: "50%", left: 0, transform: "translate(-50%, -50%)" }}
                        animate={{ opacity: [0.4, 1, 0.4] }}
                        transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                      />
                    )}
                  </motion.div>
                ))}
                <div className="z-10 text-center">
                  <div className="text-4xl font-medium text-fin-purple">7</div>
                  <div className="text-xs text-ink-muted">Max Recursive Depth</div>
                </div>
              </div>
              <div className="grid grid-cols-7 gap-2 mt-4">
                {Array.from({ length: 7 }, (_, i) => (
                  <div key={i} className="bg-canvas rounded-lg p-3 text-center">
                    <div className="text-xs text-ink-muted">L{i + 1}</div>
                    <div className="text-sm font-medium text-fin-purple">{100 - i * 12}%</div>
                    <div className="w-full h-1.5 bg-hairline rounded-full mt-2">
                      <div className="h-full bg-fin-purple rounded-full" style={{ width: `${100 - i * 12}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Recursion Stack */}
          {activeTab === "stack" && (
            <div className="bg-surface rounded-xl border border-hairline p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-medium text-ink">Recursion Stack</h3>
                  <p className="text-xs text-ink-muted mt-1">Visual stack of self-referential calls</p>
                </div>
                <span className="text-xs text-ink-muted">{recursionStack.filter(l => l.active).length} of {recursionStack.length} active</span>
              </div>
              <div className="space-y-3">
                {recursionStack.map((level, i) => (
                  <motion.div
                    key={level.level}
                    className={`flex items-center gap-4 p-4 rounded-xl border ${
                      level.active ? "border-fin-purple/30 bg-fin-purple/5" : "border-hairline bg-canvas/50"
                    }`}
                    initial={{ opacity: 0, x: i * 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <div className={`w-10 h-10 rounded-lg ${level.active ? level.color : "bg-ink/10"} flex items-center justify-center text-white font-medium text-sm`}>
                      L{level.level}
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-ink">{level.label}</div>
                      <div className="text-xs text-ink-muted">{level.description}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      {level.active ? (
                        <div className="w-2 h-2 rounded-full bg-fin-purple animate-pulse" />
                      ) : (
                        <div className="w-2 h-2 rounded-full bg-ink/20" />
                      )}
                      <span className={`text-xs font-medium ${level.active ? "text-fin-purple" : "text-ink-muted"}`}>
                        {level.active ? "Active" : "Guard"}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Loop Outcomes */}
          {activeTab === "outcomes" && (
            <div className="space-y-4">
              {loopOutcomes.map((outcome, i) => (
                <div key={i} className="bg-surface rounded-xl border border-hairline p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${
                        outcome.impact === "high" ? "bg-fin-purple" : outcome.impact === "medium" ? "bg-fin-orange" : "bg-ink/30"
                      }`} />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-ink">{outcome.loopId}</span>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                            outcome.impact === "high" ? "bg-fin-purple/10 text-fin-purple" :
                            outcome.impact === "medium" ? "bg-fin-orange/10 text-fin-orange" :
                            "bg-canvas text-ink-muted"
                          }`}>
                            {outcome.impact} impact
                          </span>
                        </div>
                        <span className="text-xs text-ink-muted">{outcome.timestamp}</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-ink leading-relaxed">{outcome.discovery}</p>
                </div>
              ))}
            </div>
          )}

          {/* Meta-Meta-Cognition */}
          {activeTab === "meta" && (
            <div className="bg-surface rounded-xl border border-hairline p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-medium text-ink">Meta-Meta-Cognition</h3>
                  <p className="text-xs text-ink-muted mt-1">Thinking about thinking about thinking</p>
                </div>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                >
                  <InfinityIcon className="h-6 w-6 text-fin-purple" />
                </motion.div>
              </div>
              <div className="space-y-4">
                {metaMetaCognition.map((level, i) => (
                  <motion.div
                    key={level.level}
                    className={`p-5 rounded-xl border ${level.active ? "border-fin-purple/30 bg-fin-purple/5" : "border-hairline"}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.15 }}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg ${level.active ? "bg-fin-purple/10" : "bg-ink/5"} flex items-center justify-center`}>
                          <level.icon className={`h-5 w-5 ${level.active ? "text-fin-purple" : "text-ink-muted"}`} />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-ink">{level.level}</div>
                          <div className="text-xs text-ink-muted">{level.description}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-medium text-fin-purple">{level.insights.toLocaleString()}</div>
                        <div className="text-[10px] text-ink-muted">insights generated</div>
                      </div>
                    </div>
                    <div className="w-full h-2 bg-canvas rounded-full">
                      <motion.div
                        className="h-full rounded-full bg-fin-purple"
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min(level.insights / 15, 100)}%` }}
                        transition={{ duration: 1.5 }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Fixpoint Detection */}
          {activeTab === "fixpoints" && (
            <div className="bg-surface rounded-xl border border-hairline">
              <div className="px-5 py-4 border-b border-hairline flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-fin-purple" />
                  <h3 className="font-medium text-ink">Fixpoint Detection</h3>
                </div>
                <span className="text-xs text-ink-muted">89 fixpoints found total</span>
              </div>
              <div className="divide-y divide-hairline/50">
                {fixpoints.map((fp) => (
                  <div key={fp.id} className="px-5 py-4 hover:bg-canvas/50 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full ${fp.stable ? "bg-semantic-success" : "bg-fin-orange animate-pulse"}`} />
                        <div>
                          <span className="text-sm font-medium text-ink">{fp.name}</span>
                          <span className="text-xs text-ink-muted ml-2">{fp.id}</span>
                        </div>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                        fp.stable ? "bg-semantic-success/10 text-semantic-success" : "bg-fin-orange/10 text-fin-orange"
                      }`}>
                        {fp.stable ? "Stable" : "Converging"}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-3 mt-3">
                      <div className="bg-canvas rounded-lg p-2.5">
                        <div className="text-[10px] text-ink-muted">Iterations to Converge</div>
                        <div className="text-sm font-medium text-ink">{fp.iterations}</div>
                      </div>
                      <div className="bg-canvas rounded-lg p-2.5">
                        <div className="text-[10px] text-ink-muted">Convergence Score</div>
                        <div className="text-sm font-medium text-fin-purple">{fp.convergence}%</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Loop Efficiency */}
          {activeTab === "efficiency" && (
            <div className="bg-surface rounded-xl border border-hairline p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-medium text-ink">Loop Efficiency Metrics</h3>
                  <p className="text-xs text-ink-muted mt-1">How quickly self-reflection reaches insights</p>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="h-4 w-4 text-fin-purple" />
                  <span className="text-lg font-medium text-fin-purple">87.4%</span>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {activeLoops.map((loop) => (
                  <div key={loop.id} className="bg-canvas rounded-xl p-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-medium text-ink">{loop.name}</span>
                      <span className="text-sm font-medium text-fin-purple">{loop.efficiency}%</span>
                    </div>
                    <div className="w-full h-3 bg-hairline rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full bg-fin-purple"
                        initial={{ width: 0 }}
                        animate={{ width: `${loop.efficiency}%` }}
                        transition={{ duration: 1.5 }}
                      />
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-[10px] text-ink-muted">{loop.cycles.toLocaleString()} cycles completed</span>
                      <span className="text-[10px] text-ink-muted">Depth: {loop.depth}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-4 gap-3">
                <div className="bg-canvas rounded-lg p-3 text-center">
                  <div className="text-xs text-ink-muted">Avg Cycles/Insight</div>
                  <div className="text-lg font-medium text-fin-purple">12.3</div>
                </div>
                <div className="bg-canvas rounded-lg p-3 text-center">
                  <div className="text-xs text-ink-muted">Convergence Rate</div>
                  <div className="text-lg font-medium text-semantic-success">94.2%</div>
                </div>
                <div className="bg-canvas rounded-lg p-3 text-center">
                  <div className="text-xs text-ink-muted">Avg Time/Loop</div>
                  <div className="text-lg font-medium text-ink">0.8s</div>
                </div>
                <div className="bg-canvas rounded-lg p-3 text-center">
                  <div className="text-xs text-ink-muted">Efficiency Trend</div>
                  <div className="text-lg font-medium text-semantic-success">+5.3%</div>
                </div>
              </div>
            </div>
          )}

          {/* Regress Guards */}
          {activeTab === "guards" && (
            <div className="bg-surface rounded-xl border border-hairline">
              <div className="px-5 py-4 border-b border-hairline flex items-center gap-2">
                <Shield className="h-5 w-5 text-semantic-success" />
                <h3 className="font-medium text-ink">Infinite Regress Guards</h3>
              </div>
              <div className="divide-y divide-hairline/50">
                {regressGuards.map((guard) => (
                  <div key={guard.id} className="px-5 py-4 hover:bg-canvas/50 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-semantic-success/10 flex items-center justify-center">
                          <Shield className="h-4 w-4 text-semantic-success" />
                        </div>
                        <div>
                          <span className="text-sm font-medium text-ink">{guard.name}</span>
                          <span className="text-xs text-ink-muted ml-2">{guard.id}</span>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded text-xs font-medium bg-semantic-success/10 text-semantic-success">
                        Active
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-3 mt-3">
                      <div className="bg-canvas rounded-lg p-2.5">
                        <div className="text-[10px] text-ink-muted">Action</div>
                        <div className="text-sm font-medium text-ink capitalize">{guard.action}</div>
                      </div>
                      <div className="bg-canvas rounded-lg p-2.5">
                        <div className="text-[10px] text-ink-muted">Current</div>
                        <div className="text-sm font-medium text-fin-purple">{guard.id === "RG-001" ? guard.currentDepth : guard.id === "RG-002" ? guard.currentCycles : guard.id === "RG-003" ? guard.currentDelta : `${guard.currentCpu}%`}</div>
                      </div>
                      <div className="bg-canvas rounded-lg p-2.5">
                        <div className="text-[10px] text-ink-muted">Threshold</div>
                        <div className="text-sm font-medium text-ink">{guard.id === "RG-001" ? guard.maxDepth : guard.id === "RG-002" ? guard.threshold : guard.id === "RG-003" ? guard.minDelta : `${guard.maxCpu}%`}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Recursive Insights */}
          {activeTab === "insights" && (
            <div className="space-y-4">
              {recursiveInsights.map((insight) => (
                <div key={insight.id} className="bg-surface rounded-xl border border-hairline p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-fin-purple/10 flex items-center justify-center">
                        <Sparkles className="h-5 w-5 text-fin-purple" />
                      </div>
                      <div>
                        <span className="text-sm font-medium text-ink">Insight #{insight.id}</span>
                        <span className="text-xs text-ink-muted ml-2">Depth {insight.depth}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] text-ink-muted">Confidence</div>
                      <div className="text-sm font-medium text-fin-purple">{insight.confidence}%</div>
                    </div>
                  </div>
                  <p className="text-sm text-ink leading-relaxed">{insight.insight}</p>
                  <div className="mt-3 flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 7 }, (_, i) => (
                        <div key={i} className={`w-2 h-2 rounded-full ${i < insight.depth ? "bg-fin-purple" : "bg-hairline"}`} />
                      ))}
                    </div>
                    <span className="text-[10px] text-ink-muted">Recursive depth</span>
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
