"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  DashboardSidebar,
  DashboardHeader,
} from "@/components/layout/DashboardSidebar";
import {
  Brain,
  Layers,
  Database,
  Archive,
  RefreshCw,
  TrendingUp,
  Zap,
  Clock,
  Trash2,
  Eye,
  ChevronDown,
  ChevronRight,
  Activity,
  Shield,
  HardDrive,
  Gauge,
  ArrowDown,
  GitMerge,
  Sparkles,
  BarChart3,
  Lock,
  RotateCcw,
} from "lucide-react";

const memoryLayers = [
  { name: "Working Memory", count: 234, maxCapacity: 500, color: "bg-report-blue", textColor: "text-report-blue", borderColor: "border-report-blue/30" },
  { name: "Short-term Memory", count: 18420, maxCapacity: 25000, color: "bg-cyan-500", textColor: "text-cyan-500", borderColor: "border-cyan-500/30" },
  { name: "Long-term Memory", count: 892340, maxCapacity: 1500000, color: "bg-report-blue/70", textColor: "text-report-blue/70", borderColor: "border-report-blue/20" },
  { name: "Archival Memory", count: 1489006, maxCapacity: 2000000, color: "bg-cyan-800", textColor: "text-cyan-800", borderColor: "border-cyan-800/20" },
];

const consolidationQueue = [
  { id: 1, content: "Student performance patterns Q4 2025", priority: "high", progress: 78, type: "semantic", size: "2.4 MB", estimatedTime: "3 min" },
  { id: 2, content: "Parent communication templates v3", priority: "medium", progress: 45, type: "procedural", size: "890 KB", estimatedTime: "7 min" },
  { id: 3, content: "Attendance anomaly detection rules", priority: "high", progress: 92, type: "episodic", size: "1.1 MB", estimatedTime: "1 min" },
  { id: 4, content: "Teacher feedback sentiment models", priority: "low", progress: 23, type: "semantic", size: "3.6 MB", estimatedTime: "12 min" },
  { id: 5, content: "Fee collection pattern recognition", priority: "medium", progress: 61, type: "procedural", size: "1.8 MB", estimatedTime: "5 min" },
];

const forgottenMemories = [
  { id: 1, content: "Legacy grading system migration notes from 2023", relevance: 0.08, originalStrength: 82, prunedAt: "2 hours ago", recoverable: true },
  { id: 2, content: "Temporary cafeteria schedule changes for Sept 2024", relevance: 0.05, originalStrength: 45, prunedAt: "5 hours ago", recoverable: false },
  { id: 3, content: "One-time parent volunteer signup list (Spring 2024)", relevance: 0.12, originalStrength: 67, prunedAt: "1 day ago", recoverable: true },
  { id: 4, content: "Deprecated API endpoint documentation v1", relevance: 0.03, originalStrength: 34, prunedAt: "3 days ago", recoverable: false },
  { id: 5, content: "Former substitute teacher contact details", relevance: 0.09, originalStrength: 52, prunedAt: "1 week ago", recoverable: true },
];

const heatmapAreas = [
  { area: "Student Records", strength: 95, color: "bg-report-blue" },
  { area: "Fee Management", strength: 88, color: "bg-report-blue" },
  { area: "Attendance", strength: 92, color: "bg-report-blue" },
  { area: "Grading", strength: 86, color: "bg-report-blue" },
  { area: "Parent Comms", strength: 74, color: "bg-cyan-500" },
  { area: "Scheduling", strength: 81, color: "bg-report-blue" },
  { area: "HR Data", strength: 67, color: "bg-cyan-500" },
  { area: "Inventory", strength: 45, color: "bg-cyan-300" },
  { area: "Transport", strength: 58, color: "bg-cyan-300" },
  { area: "Cafeteria", strength: 39, color: "bg-cyan-200" },
  { area: "Events", strength: 71, color: "bg-cyan-500" },
  { area: "Library", strength: 63, color: "bg-cyan-300" },
];

const graphNodes = [
  { id: "n1", x: 180, y: 120, size: 22, label: "Student Data", color: "#0ea5e9" },
  { id: "n2", x: 340, y: 80, size: 18, label: "Attendance", color: "#06b6d4" },
  { id: "n3", x: 480, y: 140, size: 26, label: "Performance", color: "#0ea5e9" },
  { id: "n4", x: 260, y: 240, size: 16, label: "Behavior", color: "#22d3ee" },
  { id: "n5", x: 420, y: 280, size: 20, label: "Parents", color: "#67e8f9" },
  { id: "n6", x: 140, y: 300, size: 14, label: "Health", color: "#06b6d4" },
  { id: "n7", x: 540, y: 220, size: 17, label: "Fees", color: "#22d3ee" },
  { id: "n8", x: 360, y: 360, size: 21, label: "Grades", color: "#0ea5e9" },
];

const graphEdges = [
  { from: "n1", to: "n2" },
  { from: "n1", to: "n3" },
  { from: "n1", to: "n4" },
  { from: "n2", to: "n3" },
  { from: "n3", to: "n5" },
  { from: "n3", to: "n7" },
  { from: "n4", to: "n6" },
  { from: "n4", to: "n8" },
  { from: "n5", to: "n7" },
  { from: "n8", to: "n3" },
];

const stats = [
  { label: "Total Memories", value: "2.4M", icon: Database, color: "text-report-blue" },
  { label: "Consolidation Rate", value: "1,200/day", icon: RefreshCw, color: "text-cyan-500" },
  { label: "Memory Health", value: "94.7%", icon: Shield, color: "text-semantic-success" },
  { label: "Storage Used", value: "847 GB", icon: HardDrive, color: "text-fin-orange" },
  { label: "Compression Ratio", value: "12:1", icon: TrendingUp, color: "text-purple-500" },
  { label: "Retrieval Speed", value: "0.8ms", icon: Zap, color: "text-semantic-success" },
];

const memoryHealthDomains = [
  { domain: "Student Information", integrity: 98.2, issues: 0 },
  { domain: "Academic Records", integrity: 96.8, issues: 2 },
  { domain: "Financial Data", integrity: 99.1, issues: 0 },
  { domain: "Communication Logs", integrity: 91.4, issues: 5 },
  { domain: "Operational Data", integrity: 88.7, issues: 8 },
  { domain: "External Integrations", integrity: 93.2, issues: 3 },
];

const storageOptimization = [
  { type: "Semantic Vectors", raw: "2.1 TB", compressed: "175 GB", ratio: "12:1", savings: "92%" },
  { type: "Episodic Logs", raw: "890 GB", compressed: "142 GB", ratio: "6.3:1", savings: "84%" },
  { type: "Procedural Models", raw: "456 GB", compressed: "68 GB", ratio: "6.7:1", savings: "85%" },
  { type: "Working Context", raw: "12 GB", compressed: "1.2 GB", ratio: "10:1", savings: "90%" },
];

export default function MemoryConsolidationPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/memory-consolidation" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Memory Consolidation"
          subtitle="How the AI manages, consolidates, and optimizes its long-term memory"
          actions={
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-canvas border border-hairline rounded-lg text-xs text-ink-muted">
                <RefreshCw className="h-3.5 w-3.5" />
                Refresh
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-report-blue text-white rounded-lg text-xs font-medium">
                <Sparkles className="h-3.5 w-3.5" />
                Run Consolidation
              </button>
            </div>
          }
        />

        <div className="p-6">
          {/* Stats row */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-surface rounded-xl border border-hairline p-4">
                <div className="flex items-center gap-2 mb-2">
                  <stat.icon className={`h-4 w-4 ${stat.color}`} />
                  <span className="text-[10px] text-ink-muted uppercase tracking-wider">{stat.label}</span>
                </div>
                <div className="text-xl font-semibold text-ink">{stat.value}</div>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6 mb-6">
            {/* Memory Funnel */}
            <div className="bg-surface rounded-xl border border-hairline p-5">
              <h3 className="font-medium text-ink mb-4">Memory Layers</h3>
              <div className="relative">
                {memoryLayers.map((layer, i) => {
                  const widthPercent = 100 - (i * 15);
                  return (
                    <div key={layer.name} className="mb-3 last:mb-0">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs text-ink-muted">{layer.name}</span>
                        <span className="text-xs font-medium text-ink">{layer.count.toLocaleString()}</span>
                      </div>
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${widthPercent}%` }}
                        transition={{ duration: 0.8, delay: i * 0.15 }}
                        className="relative"
                      >
                        <div
                          className={`h-8 rounded-lg ${layer.color} flex items-center justify-center`}
                          style={{ width: `${widthPercent}%` }}
                        >
                          <span className="text-[10px] font-medium text-white/90">
                            {layer.count.toLocaleString()} / {layer.maxCapacity.toLocaleString()}
                          </span>
                        </div>
                      </motion.div>
                      {i < memoryLayers.length - 1 && (
                        <div className="flex justify-center my-1">
                          <ArrowDown className="h-4 w-4 text-ink-tertiary" />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
              <div className="mt-4 pt-4 border-t border-hairline">
                <div className="flex items-center gap-2 text-[10px] text-ink-muted">
                  <RefreshCw className="h-3 w-3 text-report-blue" />
                  <span>Automated promotion: Working → Short-term → Long-term → Archival</span>
                </div>
              </div>
            </div>

            {/* Consolidation Queue */}
            <div className="bg-surface rounded-xl border border-hairline p-5">
              <h3 className="font-medium text-ink mb-4">Consolidation Queue</h3>
              <div className="space-y-3">
                {consolidationQueue.map((item) => (
                  <div key={item.id} className="p-3 bg-canvas rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-ink line-clamp-1 flex-1 mr-2">{item.content}</span>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${
                        item.priority === "high" ? "bg-semantic-error/10 text-semantic-error" :
                        item.priority === "medium" ? "bg-fin-orange/10 text-fin-orange" :
                        "bg-ink-tertiary/10 text-ink-tertiary"
                      }`}>
                        {item.priority}
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-surface rounded-full mb-1.5">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${item.progress}%` }}
                        transition={{ duration: 1, delay: 0.3 }}
                        className="h-full rounded-full bg-report-blue"
                      />
                    </div>
                    <div className="flex items-center justify-between text-[10px] text-ink-muted">
                      <span>{item.type} &middot; {item.size}</span>
                      <span>{item.progress}% &middot; {item.estimatedTime}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Forgotten Memories */}
            <div className="bg-surface rounded-xl border border-hairline p-5">
              <h3 className="font-medium text-ink mb-4">Forgotten Memories</h3>
              <p className="text-[10px] text-ink-muted mb-3">Recently pruned low-relevance memories</p>
              <div className="space-y-2.5">
                {forgottenMemories.map((mem) => (
                  <div key={mem.id} className="p-3 bg-canvas rounded-lg border-l-2 border-ink-tertiary/30">
                    <p className="text-xs text-ink line-clamp-2 mb-2">{mem.content}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-[10px] text-ink-muted">
                        <span>Relevance: {(mem.relevance * 100).toFixed(0)}%</span>
                        <span>&middot;</span>
                        <span>Strength: {mem.originalStrength}%</span>
                      </div>
                      {mem.recoverable && (
                        <button className="text-[10px] text-report-blue hover:underline flex items-center gap-1">
                          <RotateCcw className="h-2.5 w-2.5" />
                          Recover
                        </button>
                      )}
                    </div>
                    <div className="text-[10px] text-ink-tertiary mt-1">Pruned {mem.prunedAt}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-6 mb-6">
            {/* Memory Strength Heatmap */}
            <div className="bg-surface rounded-xl border border-hairline p-5">
              <h3 className="font-medium text-ink mb-4">Memory Strength Heatmap</h3>
              <div className="grid grid-cols-3 gap-2">
                {heatmapAreas.map((area) => (
                  <motion.div
                    key={area.area}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                    className="p-3 rounded-lg bg-canvas border border-hairline text-center"
                  >
                    <div className={`text-lg font-semibold ${
                      area.strength >= 80 ? "text-report-blue" :
                      area.strength >= 60 ? "text-cyan-500" :
                      "text-cyan-300"
                    }`}>
                      {area.strength}
                    </div>
                    <div className="text-[10px] text-ink-muted mt-0.5">{area.area}</div>
                  </motion.div>
                ))}
              </div>
              <div className="flex items-center justify-center gap-4 mt-4 text-[10px] text-ink-muted">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded bg-report-blue" />
                  <span>Strong (80-100)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded bg-cyan-500" />
                  <span>Moderate (60-79)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded bg-cyan-300" />
                  <span>Weak (0-59)</span>
                </div>
              </div>
            </div>

            {/* Memory Graph */}
            <div className="bg-surface rounded-xl border border-hairline p-5">
              <h3 className="font-medium text-ink mb-4">Memory Graph</h3>
              <div className="relative bg-canvas/50 rounded-lg" style={{ height: "320px" }}>
                <svg className="absolute inset-0 w-full h-full pointer-events-none">
                  {graphEdges.map((edge, i) => {
                    const fromNode = graphNodes.find((n) => n.id === edge.from);
                    const toNode = graphNodes.find((n) => n.id === edge.to);
                    if (!fromNode || !toNode) return null;
                    return (
                      <line
                        key={i}
                        x1={fromNode.x}
                        y1={fromNode.y}
                        x2={toNode.x}
                        y2={toNode.y}
                        stroke="#e2e8f0"
                        strokeWidth="1.5"
                        strokeDasharray="4,4"
                      />
                    );
                  })}
                </svg>
                {graphNodes.map((node) => (
                  <motion.div
                    key={node.id}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: Math.random() * 0.5 }}
                    className="absolute rounded-full flex items-center justify-center shadow-md cursor-pointer hover:scale-110 transition-transform"
                    style={{
                      left: node.x - node.size / 2,
                      top: node.y - node.size / 2,
                      width: node.size,
                      height: node.size,
                      backgroundColor: node.color,
                    }}
                    title={node.label}
                  >
                    <span className="text-white text-[7px] font-bold">
                      {node.label.split(" ").map((w) => w[0]).join("").slice(0, 2)}
                    </span>
                  </motion.div>
                ))}
              </div>
              <div className="flex items-center justify-center gap-4 mt-3 text-[10px] text-ink-muted">
                <span>8 nodes &middot; 10 connections &middot; Density: 0.18</span>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Memory Health */}
            <div className="bg-surface rounded-xl border border-hairline p-5">
              <h3 className="font-medium text-ink mb-4">Memory Health</h3>
              <div className="space-y-3">
                {memoryHealthDomains.map((domain) => (
                  <div key={domain.domain} className="flex items-center gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-ink">{domain.domain}</span>
                        <div className="flex items-center gap-2">
                          {domain.issues > 0 && (
                            <span className="text-[10px] text-fin-orange">{domain.issues} issues</span>
                          )}
                          <span className={`text-xs font-medium ${
                            domain.integrity >= 95 ? "text-semantic-success" :
                            domain.integrity >= 90 ? "text-fin-orange" :
                            "text-semantic-error"
                          }`}>
                            {domain.integrity}%
                          </span>
                        </div>
                      </div>
                      <div className="w-full h-2 bg-canvas rounded-full">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${domain.integrity}%` }}
                          transition={{ duration: 0.8 }}
                          className={`h-full rounded-full ${
                            domain.integrity >= 95 ? "bg-semantic-success" :
                            domain.integrity >= 90 ? "bg-fin-orange" :
                            "bg-semantic-error"
                          }`}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Storage Optimization */}
            <div className="bg-surface rounded-xl border border-hairline p-5">
              <h3 className="font-medium text-ink mb-4">Storage Optimization</h3>
              <div className="space-y-3">
                {storageOptimization.map((opt) => (
                  <div key={opt.type} className="p-3 bg-canvas rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-ink">{opt.type}</span>
                      <span className="text-xs font-medium text-semantic-success">{opt.ratio}</span>
                    </div>
                    <div className="flex items-center gap-3 text-[10px] text-ink-muted">
                      <div className="flex items-center gap-1">
                        <HardDrive className="h-3 w-3" />
                        <span>Raw: {opt.raw}</span>
                      </div>
                      <ArrowDown className="h-3 w-3 text-ink-tertiary" />
                      <div className="flex items-center gap-1">
                        <Archive className="h-3 w-3" />
                        <span>Compressed: {opt.compressed}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <div className="w-full h-1.5 bg-surface rounded-full">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: opt.savings }}
                          transition={{ duration: 0.8 }}
                          className="h-full rounded-full bg-report-blue"
                        />
                      </div>
                      <span className="text-[10px] text-report-blue font-medium ml-2">{opt.savings} saved</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-hairline flex items-center gap-2 text-[10px] text-ink-muted">
                <Zap className="h-3 w-3 text-semantic-success" />
                <span>Total savings: 2.1 TB → 386 GB (85% reduction)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
