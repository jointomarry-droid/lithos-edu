"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  DashboardSidebar,
  DashboardHeader,
} from "@/components/layout/DashboardSidebar";
import {
  GitBranch,
  Play,
  Pause,
  Plus,
  Trash2,
  Settings,
  Copy,
  Save,
  Zap,
  Brain,
  Database,
  FileText,
  Mail,
  MessageSquare,
  Clock,
  CheckCircle,
  ArrowRight,
  ChevronDown,
  GripVertical,
  Sparkles,
  AlertTriangle,
  Eye,
  Workflow,
} from "lucide-react";

const nodeTypes = [
  { type: "trigger", label: "Trigger", icon: Zap, color: "bg-fin-orange/10 text-fin-orange border-fin-orange/30" },
  { type: "ai", label: "AI Processing", icon: Brain, color: "bg-purple-500/10 text-purple-500 border-purple-500/30" },
  { type: "condition", label: "Condition", icon: GitBranch, color: "bg-report-blue/10 text-report-blue border-report-blue/30" },
  { type: "action", label: "Action", icon: FileText, color: "bg-report-green/10 text-report-green border-report-green/30" },
  { type: "output", label: "Output", icon: Mail, color: "bg-ink/10 text-ink border-ink/30" },
];

const savedWorkflows = [
  { id: 1, name: "Auto Report Card Generation", status: "active", nodes: 6, runs: 1247, lastRun: "2 hours ago", trigger: "Schedule (Quarterly)" },
  { id: 2, name: "Parent Notification Pipeline", status: "active", nodes: 4, runs: 8934, lastRun: "5 min ago", trigger: "Event (Attendance Alert)" },
  { id: 3, name: "Student Risk Assessment", status: "active", nodes: 8, runs: 567, lastRun: "1 day ago", trigger: "Schedule (Weekly)" },
  { id: 4, name: "New Admission Processing", status: "paused", nodes: 5, runs: 234, lastRun: "3 days ago", trigger: "Event (Form Submission)" },
  { id: 5, name: "Fee Reminder Workflow", status: "active", nodes: 3, runs: 4567, lastRun: "12 hours ago", trigger: "Schedule (Monthly)" },
];

const currentWorkflow = {
  name: "Auto Report Card Generation",
  nodes: [
    { id: "n1", type: "trigger", label: "Quarter Ends", x: 50, y: 100, config: "Every 3 months" },
    { id: "n2", type: "ai", label: "Analyze Performance", x: 250, y: 100, config: "GPT-4o | Student data" },
    { id: "n3", type: "condition", label: "GPA > 3.5?", x: 450, y: 100, config: "Branch on GPA" },
    { id: "n4", type: "ai", label: "Generate Comments", x: 650, y: 50, config: "Claude 3.5 | Honor track" },
    { id: "n5", type: "ai", label: "Generate Comments", x: 650, y: 180, config: "GPT-4o Mini | Standard" },
    { id: "n6", type: "action", label: "Format Report Card", x: 850, y: 100, config: "PDF Template" },
    { id: "n7", type: "output", label: "Email to Parents", x: 1050, y: 100, config: "SendGrid | Template" },
  ],
  connections: [
    { from: "n1", to: "n2" },
    { from: "n2", to: "n3" },
    { from: "n3", to: "n4", label: "Yes" },
    { from: "n3", to: "n5", label: "No" },
    { from: "n4", to: "n6" },
    { from: "n5", to: "n6" },
    { from: "n6", to: "n7" },
  ],
};

export default function WorkflowsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedWorkflow, setSelectedWorkflow] = useState<number | null>(1);
  const [showBuilder, setShowBuilder] = useState(true);
  const [draggedNode, setDraggedNode] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/workflows" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Workflow Builder"
          subtitle="Visual AI automation pipeline designer"
          actions={
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-canvas border border-hairline rounded-lg text-xs font-medium text-ink-muted">
                <Eye className="h-3.5 w-3.5" />
                Run History
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-fin-orange text-white rounded-lg text-xs font-medium">
                <Plus className="h-3.5 w-3.5" />
                New Workflow
              </button>
            </div>
          }
        />

        <div className="p-6">
          <div className="grid lg:grid-cols-4 gap-6">
            {/* Left panel - Workflow list */}
            <div className="space-y-4">
              <div className="bg-surface rounded-xl border border-hairline">
                <div className="px-4 py-3 border-b border-hairline">
                  <h3 className="text-sm font-medium text-ink">Workflows</h3>
                </div>
                <div className="divide-y divide-hairline/50">
                  {savedWorkflows.map((wf) => (
                    <button
                      key={wf.id}
                      onClick={() => setSelectedWorkflow(wf.id)}
                      className={`w-full text-left px-4 py-3 hover:bg-canvas/50 transition-colors ${
                        selectedWorkflow === wf.id ? "bg-fin-orange/5 border-l-2 border-fin-orange" : ""
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-medium text-ink line-clamp-1">{wf.name}</span>
                        <div className={`w-1.5 h-1.5 rounded-full ${wf.status === "active" ? "bg-semantic-success" : "bg-ink-tertiary"}`} />
                      </div>
                      <div className="flex items-center gap-2 text-[10px] text-ink-muted">
                        <span>{wf.nodes} nodes</span>
                        <span>&middot;</span>
                        <span>{wf.runs} runs</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Node palette */}
              <div className="bg-surface rounded-xl border border-hairline p-4">
                <h3 className="text-sm font-medium text-ink mb-3">Node Types</h3>
                <div className="space-y-2">
                  {nodeTypes.map((nodeType) => (
                    <div
                      key={nodeType.type}
                      draggable
                      onDragStart={() => setDraggedNode(nodeType.type)}
                      className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg border cursor-grab active:cursor-grabbing transition-colors hover:shadow-sm ${nodeType.color}`}
                    >
                      <GripVertical className="h-3.5 w-3.5 opacity-50" />
                      <nodeType.icon className="h-4 w-4" />
                      <span className="text-xs font-medium">{nodeType.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Center - Visual builder */}
            <div className="lg:col-span-3">
              <div className="bg-surface rounded-xl border border-hairline overflow-hidden">
                {/* Toolbar */}
                <div className="px-4 py-3 border-b border-hairline flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <h3 className="text-sm font-medium text-ink">{currentWorkflow.name}</h3>
                    <span className="px-2 py-0.5 bg-semantic-success/10 text-semantic-success text-[10px] font-medium rounded-full">Active</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="p-1.5 rounded-md hover:bg-canvas text-ink-muted">
                      <Copy className="h-4 w-4" />
                    </button>
                    <button className="p-1.5 rounded-md hover:bg-canvas text-ink-muted">
                      <Settings className="h-4 w-4" />
                    </button>
                    <button className="flex items-center gap-1.5 px-3 py-1.5 bg-canvas border border-hairline rounded-lg text-xs text-ink-muted">
                      <Save className="h-3.5 w-3.5" />
                      Save
                    </button>
                    <button className="flex items-center gap-1.5 px-3 py-1.5 bg-fin-orange text-white rounded-lg text-xs font-medium">
                      <Play className="h-3.5 w-3.5" />
                      Run
                    </button>
                  </div>
                </div>

                {/* Canvas */}
                <div className="relative bg-canvas/50 overflow-auto" style={{ height: "500px" }}>
                  <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ minWidth: "1200px" }}>
                    {/* Connections */}
                    {currentWorkflow.connections.map((conn, i) => {
                      const fromNode = currentWorkflow.nodes.find((n) => n.id === conn.from);
                      const toNode = currentWorkflow.nodes.find((n) => n.id === conn.to);
                      if (!fromNode || !toNode) return null;
                      const x1 = fromNode.x + 100;
                      const y1 = fromNode.y + 30;
                      const x2 = toNode.x;
                      const y2 = toNode.y + 30;
                      const midX = (x1 + x2) / 2;
                      return (
                        <g key={i}>
                          <path
                            d={`M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`}
                            fill="none"
                            stroke="var(--color-hairline)"
                            strokeWidth="2"
                            markerEnd="url(#arrowhead)"
                          />
                          {conn.label && (
                            <text x={midX} y={(y1 + y2) / 2 - 8} textAnchor="middle" className="text-[10px] fill-ink-muted">
                              {conn.label}
                            </text>
                          )}
                        </g>
                      );
                    })}
                    <defs>
                      <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="var(--color-hairline)" />
                      </marker>
                    </defs>
                  </svg>

                  {/* Nodes */}
                  {currentWorkflow.nodes.map((node) => {
                    const nodeType = nodeTypes.find((t) => t.type === node.type);
                    if (!nodeType) return null;
                    return (
                      <motion.div
                        key={node.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className={`absolute rounded-xl border p-3 cursor-pointer hover:shadow-lg transition-shadow ${nodeType.color}`}
                        style={{ left: node.x, top: node.y, minWidth: "160px" }}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <nodeType.icon className="h-4 w-4" />
                          <span className="text-xs font-medium">{node.label}</span>
                        </div>
                        <div className="text-[10px] text-ink-muted/70">{node.config}</div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Stats bar */}
                <div className="px-4 py-2.5 border-t border-hairline flex items-center justify-between text-[10px] text-ink-muted">
                  <div className="flex items-center gap-4">
                    <span>Nodes: {currentWorkflow.nodes.length}</span>
                    <span>Connections: {currentWorkflow.connections.length}</span>
                    <span>Total Runs: 1,247</span>
                  </div>
                  <span>Last run: 2 hours ago &middot; Avg duration: 45s</span>
                </div>
              </div>

              {/* Recent runs */}
              <div className="mt-6 bg-surface rounded-xl border border-hairline">
                <div className="px-5 py-4 border-b border-hairline">
                  <h3 className="font-medium text-ink">Recent Runs</h3>
                </div>
                <div className="divide-y divide-hairline/50">
                  {[
                    { id: "run-4521", status: "success", duration: "42s", nodes: 7, output: "245 report cards generated", time: "2 hours ago" },
                    { id: "run-4520", status: "success", duration: "38s", nodes: 7, output: "243 report cards generated", time: "3 months ago" },
                    { id: "run-4519", status: "failed", duration: "12s", nodes: 3, output: "Error at 'Generate Comments' node", time: "6 months ago" },
                  ].map((run) => (
                    <div key={run.id} className="px-5 py-3 flex items-center justify-between hover:bg-canvas/50">
                      <div className="flex items-center gap-3">
                        {run.status === "success" ? (
                          <CheckCircle className="h-4 w-4 text-semantic-success" />
                        ) : (
                          <AlertTriangle className="h-4 w-4 text-semantic-error" />
                        )}
                        <div>
                          <div className="text-sm font-medium text-ink">{run.id}</div>
                          <div className="text-xs text-ink-muted">{run.output}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-ink-muted">
                        <span>{run.duration}</span>
                        <span>{run.nodes} nodes</span>
                        <span>{run.time}</span>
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
