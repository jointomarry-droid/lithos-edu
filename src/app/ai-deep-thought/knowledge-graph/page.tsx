"use client";

import { useState } from "react";
import {
  DashboardSidebar,
  DashboardHeader,
} from "@/components/layout/DashboardSidebar";
import {
  Network,
  Users,
  BookOpen,
  GraduationCap,
  BarChart3,
  Filter,
  Download,
  RefreshCw,
  ZoomIn,
  ZoomOut,
  Maximize,
  Search,
  Eye,
  ChevronRight,
  Target,
  Link2,
  Sparkles,
} from "lucide-react";

const nodes = [
  { id: "student-1", type: "student", label: "Emma Wilson", x: 300, y: 200, size: 28, color: "#ff5600" },
  { id: "student-2", type: "student", label: "Liam Johnson", x: 450, y: 150, size: 24, color: "#ff5600" },
  { id: "student-3", type: "student", label: "Olivia Brown", x: 200, y: 300, size: 20, color: "#ff5600" },
  { id: "teacher-1", type: "teacher", label: "Mr. Chen", x: 550, y: 280, size: 30, color: "#65b5ff" },
  { id: "teacher-2", type: "teacher", label: "Ms. Park", x: 150, y: 180, size: 26, color: "#65b5ff" },
  { id: "subject-1", type: "subject", label: "Mathematics", x: 400, y: 350, size: 32, color: "#0bdf50" },
  { id: "subject-2", type: "subject", label: "Science", x: 250, y: 120, size: 28, color: "#0bdf50" },
  { id: "subject-3", type: "subject", label: "English", x: 500, y: 100, size: 26, color: "#0bdf50" },
  { id: "grade-1", type: "grade", label: "Grade 10-A", x: 350, y: 80, size: 35, color: "#b3e01c" },
  { id: "performance-1", type: "performance", label: "A- Average", x: 600, y: 200, size: 22, color: "#03b2cb" },
  { id: "performance-2", type: "performance", label: "B+ Average", x: 120, y: 280, size: 20, color: "#03b2cb" },
];

const edges = [
  { from: "student-1", to: "grade-1", label: "enrolled" },
  { from: "student-2", to: "grade-1", label: "enrolled" },
  { from: "student-3", to: "grade-1", label: "enrolled" },
  { from: "student-1", to: "subject-1", label: "takes" },
  { from: "student-1", to: "subject-2", label: "takes" },
  { from: "student-2", to: "subject-1", label: "takes" },
  { from: "student-2", to: "subject-3", label: "takes" },
  { from: "teacher-1", to: "subject-1", label: "teaches" },
  { from: "teacher-2", to: "subject-2", label: "teaches" },
  { from: "student-1", to: "performance-1", label: "achieves" },
  { from: "student-3", to: "performance-2", label: "achieves" },
];

const nodeTypes = [
  { type: "student", label: "Students", color: "#ff5600", count: 2847 },
  { type: "teacher", label: "Teachers", color: "#65b5ff", count: 60 },
  { type: "subject", label: "Subjects", color: "#0bdf50", count: 24 },
  { type: "grade", label: "Classes", color: "#b3e01c", count: 16 },
  { type: "performance", label: "Performance", color: "#03b2cb", count: 100 },
];

export default function KnowledgeGraphPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [filter, setFilter] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/knowledge-graph" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Knowledge Graph"
          subtitle="Visualize relationships between students, teachers, and subjects"
          actions={
            <div className="flex items-center gap-2">
              <button className="p-2 rounded-lg hover:bg-canvas text-ink-muted"><ZoomIn className="h-4 w-4" /></button>
              <button className="p-2 rounded-lg hover:bg-canvas text-ink-muted"><ZoomOut className="h-4 w-4" /></button>
              <button className="p-2 rounded-lg hover:bg-canvas text-ink-muted"><Maximize className="h-4 w-4" /></button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-canvas border border-hairline rounded-lg text-xs text-ink-muted">
                <Download className="h-3.5 w-3.5" />
                Export
              </button>
            </div>
          }
        />

        <div className="p-6">
          <div className="grid lg:grid-cols-4 gap-6">
            {/* Left sidebar - filters */}
            <div className="space-y-4">
              <div className="bg-surface rounded-xl border border-hairline p-4">
                <div className="relative mb-3">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-ink-tertiary" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search nodes..."
                    className="w-full pl-9 pr-3 py-2 bg-canvas border border-hairline rounded-lg text-xs focus:outline-none focus:border-fin-orange/50"
                  />
                </div>
                <h4 className="text-xs font-medium text-ink-muted mb-3 uppercase tracking-wider">Node Types</h4>
                <div className="space-y-2">
                  {nodeTypes.map((nt) => (
                    <button
                      key={nt.type}
                      onClick={() => setFilter(filter === nt.type ? null : nt.type)}
                      className={`w-full flex items-center justify-between p-2.5 rounded-lg text-xs transition-colors ${
                        filter === nt.type ? "bg-fin-orange/10 border border-fin-orange/30" : "bg-canvas hover:bg-surface-2 border border-transparent"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: nt.color }} />
                        <span className="font-medium text-ink">{nt.label}</span>
                      </div>
                      <span className="text-ink-muted">{nt.count}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-surface rounded-xl border border-hairline p-4">
                <h4 className="text-xs font-medium text-ink-muted mb-3">Graph Stats</h4>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between"><span className="text-ink-muted">Total Nodes</span><span className="font-medium text-ink">{nodes.length}</span></div>
                  <div className="flex justify-between"><span className="text-ink-muted">Total Edges</span><span className="font-medium text-ink">{edges.length}</span></div>
                  <div className="flex justify-between"><span className="text-ink-muted">Avg Connections</span><span className="font-medium text-ink">2.4</span></div>
                  <div className="flex justify-between"><span className="text-ink-muted">Density</span><span className="font-medium text-ink">0.18</span></div>
                </div>
              </div>
            </div>

            {/* Graph canvas */}
            <div className="lg:col-span-3">
              <div className="bg-surface rounded-xl border border-hairline overflow-hidden">
                <div className="relative bg-canvas/50" style={{ height: "600px" }}>
                  {/* SVG edges */}
                  <svg className="absolute inset-0 w-full h-full pointer-events-none">
                    {edges.map((edge, i) => {
                      const fromNode = nodes.find((n) => n.id === edge.from);
                      const toNode = nodes.find((n) => n.id === edge.to);
                      if (!fromNode || !toNode) return null;
                      return (
                        <line
                          key={i}
                          x1={fromNode.x}
                          y1={fromNode.y}
                          x2={toNode.x}
                          y2={toNode.y}
                          stroke="var(--color-hairline)"
                          strokeWidth="1.5"
                          strokeDasharray={edge.label === "enrolled" ? "4,4" : "none"}
                        />
                      );
                    })}
                  </svg>

                  {/* Nodes */}
                  {nodes
                    .filter((n) => !filter || n.type === filter)
                    .map((node) => (
                      <div
                        key={node.id}
                        onClick={() => setSelectedNode(selectedNode === node.id ? null : node.id)}
                        className={`absolute rounded-full flex items-center justify-center cursor-pointer transition-all hover:scale-110 hover:shadow-lg ${
                          selectedNode === node.id ? "ring-4 ring-white shadow-xl" : ""
                        }`}
                        style={{
                          left: node.x - node.size / 2,
                          top: node.y - node.size / 2,
                          width: node.size,
                          height: node.size,
                          backgroundColor: node.color,
                        }}
                        title={node.label}
                      >
                        <span className="text-white text-[8px] font-bold">
                          {node.label.split(" ").map((w) => w[0]).join("").slice(0, 2)}
                        </span>
                      </div>
                    ))}

                  {/* Legend */}
                  <div className="absolute bottom-4 left-4 bg-surface/90 backdrop-blur-sm rounded-lg p-3 border border-hairline">
                    <div className="text-[10px] font-medium text-ink-muted mb-2">Legend</div>
                    <div className="flex flex-wrap gap-3">
                      {nodeTypes.map((nt) => (
                        <div key={nt.type} className="flex items-center gap-1.5">
                          <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: nt.color }} />
                          <span className="text-[10px] text-ink-muted">{nt.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
