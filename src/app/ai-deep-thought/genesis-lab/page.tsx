"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  DashboardSidebar,
  DashboardHeader,
} from "@/components/layout/DashboardSidebar";
import {
  Hammer,
  Wrench,
  CheckCircle,
  Clock,
  Code,
  FileCode,
  GitBranch,
  Layers,
  Play,
  Box,
  Rocket,
  Archive,
  AlertTriangle,
  ArrowUpRight,
  TrendingUp,
  Download,
  RefreshCw,
  Eye,
  Zap,
  Settings,
  Cpu,
  Database,
  Shield,
  Lightbulb,
} from "lucide-react";

const activeProjects = [
  { id: "PROJ-001", name: "Smart Attendance Predictor", status: "testing", progress: 82, description: "ML model to predict attendance patterns from historical data", startDate: "3 days ago", filesChanged: 12 },
  { id: "PROJ-002", name: "Parent Notification Bot", status: "development", progress: 58, description: "Automated parent communication with personalized messages", startDate: "5 days ago", filesChanged: 8 },
  { id: "PROJ-003", name: "Grade Optimization Engine", status: "prototype", progress: 35, description: "AI-powered grade suggestion system with fairness constraints", startDate: "1 week ago", filesChanged: 5 },
  { id: "PROJ-004", name: "Schedule Conflict Resolver", status: "development", progress: 45, description: "Automatic detection and resolution of timetable conflicts", startDate: "4 days ago", filesChanged: 7 },
  { id: "PROJ-005", name: "Student Risk Profiler v2", status: "testing", progress: 91, description: "Enhanced risk assessment with multi-dimensional student profiles", startDate: "2 days ago", filesChanged: 15 },
  { id: "PROJ-006", name: "Exam Difficulty Calibrator", status: "design", progress: 20, description: "System to calibrate exam difficulty based on learning objectives", startDate: "1 week ago", filesChanged: 3 },
  { id: "PROJ-007", name: "Resource Allocator", status: "development", progress: 52, description: "Optimal allocation of teaching resources across departments", startDate: "6 days ago", filesChanged: 9 },
];

const completedCreations = [
  { id: "CR-001", name: "Attendance Alert System", deployed: "2 days ago", impact: "high", usage: "2,340 alerts/mo", rating: 4.8 },
  { id: "CR-002", name: "Report Card Generator", deployed: "1 week ago", impact: "high", usage: "1,200 reports/mo", rating: 4.6 },
  { id: "CR-003", name: "Fee Payment Tracker", deployed: "2 weeks ago", impact: "medium", usage: "890 lookups/mo", rating: 4.3 },
  { id: "CR-004", name: "Parent Email Composer", deployed: "3 weeks ago", impact: "high", usage: "3,400 emails/mo", rating: 4.7 },
  { id: "CR-005", name: "Schedule Optimizer", deployed: "1 month ago", impact: "medium", usage: "156 optimizations/mo", rating: 4.5 },
];

const pipeline = [
  { stage: "Ideation", count: 4, color: "bg-cyan-400", icon: Lightbulb },
  { stage: "Prototype", count: 3, color: "bg-cyan-500", icon: Box },
  { stage: "Testing", count: 2, color: "bg-cyan-600", icon: Play },
  { stage: "Deployment", count: 1, color: "bg-cyan-700", icon: Rocket },
  { stage: "Live", count: 5, color: "bg-semantic-success", icon: CheckCircle },
];

const toolRegistry = [
  { name: "AttendancePredictor", version: "2.1.0", type: "ML Model", status: "live", downloads: 342, rating: 4.8 },
  { name: "EmailComposer", version: "1.5.2", type: "Text Generator", status: "live", downloads: 891, rating: 4.7 },
  { name: "ReportGenerator", version: "3.0.1", type: "Document Gen", status: "live", downloads: 1203, rating: 4.9 },
  { name: "RiskProfiler", version: "2.0.0", type: "Analytics", status: "beta", downloads: 156, rating: 4.3 },
  { name: "ScheduleOptimizer", version: "1.2.0", type: "Optimizer", status: "live", downloads: 678, rating: 4.5 },
  { name: "FeeTracker", version: "1.0.3", type: "Data Tool", status: "live", downloads: 445, rating: 4.2 },
];

const codeGenerationLog = [
  { id: "GEN-001", file: "src/tools/attendance-predictor.py", lines: 342, time: "4m 12s", status: "completed", quality: 94 },
  { id: "GEN-002", file: "src/tools/parent-notifier.ts", lines: 187, time: "2m 38s", status: "completed", quality: 91 },
  { id: "GEN-003", file: "src/utils/schedule-optimizer.py", lines: 256, time: "3m 45s", status: "completed", quality: 89 },
  { id: "GEN-004", file: "src/models/risk-profiler-v2.py", lines: 428, time: "5m 20s", status: "completed", quality: 92 },
  { id: "GEN-005", file: "src/tools/exam-calibrator.py", lines: 156, time: "1m 58s", status: "in-progress", quality: 0 },
];

const selfModificationHistory = [
  { id: "MOD-001", target: "Core Reasoning Engine", change: "Added temporal decay weighting to prediction models", date: "2 days ago", impact: "+12% accuracy", risk: "low" },
  { id: "MOD-002", target: "Memory System", change: "Extended context window from 2K to 8K tokens", date: "5 days ago", impact: "+31% context retention", risk: "medium" },
  { id: "MOD-003", target: "Response Generator", change: "Fine-tuned prompt templates on 500 corrected examples", date: "1 week ago", impact: "+18% tone consistency", risk: "low" },
  { id: "MOD-004", target: "Risk Assessment Module", change: "Ensembled 3 specialized models for edge case detection", date: "2 weeks ago", impact: "+23% edge case recall", risk: "high" },
];

const sandboxTests = [
  { id: "TEST-001", creation: "Attendance Predictor", tests: 456, passed: 448, failed: 8, coverage: 94.2, status: "passed" },
  { id: "TEST-002", creation: "Parent Notifier", tests: 234, passed: 231, failed: 3, coverage: 91.7, status: "passed" },
  { id: "TEST-003", creation: "Schedule Optimizer", tests: 312, passed: 298, failed: 14, coverage: 88.5, status: "failed" },
  { id: "TEST-004", creation: "Grade Optimizer", tests: 178, passed: 176, failed: 2, coverage: 96.1, status: "passed" },
];

const genesisArchive = [
  { year: "2026", creations: 89, major: 12, minor: 54, patch: 23 },
  { year: "2025", creations: 67, major: 8, minor: 38, patch: 21 },
];

const stats = [
  { label: "Active Projects", value: "7", icon: Hammer, color: "bg-cyan-500/10 text-cyan-600" },
  { label: "Completed Creations", value: "156", icon: CheckCircle, color: "bg-semantic-success/10 text-semantic-success" },
  { label: "Tools Generated", value: "42", icon: Wrench, color: "bg-fin-purple/10 text-fin-purple" },
  { label: "Code Lines Written", value: "12,450", icon: Code, color: "bg-fin-orange/10 text-fin-orange" },
  { label: "Success Rate", value: "89.3%", icon: TrendingUp, color: "bg-cyan-500/10 text-cyan-600" },
  { label: "Sandbox Tests", value: "2,340", icon: Play, color: "bg-report-blue/10 text-report-blue" },
];

export default function GenesisLabPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("projects");

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/genesis-lab" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Genesis Lab"
          subtitle="Creation Workshop — Building new capabilities & tools"
          actions={
            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-cyan-600 text-white rounded-lg text-xs font-medium">
              <Hammer className="h-3.5 w-3.5" />
              New Creation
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
                  <ArrowUpRight className="h-4 w-4 text-cyan-600" />
                </div>
                <div className="text-2xl font-medium text-ink">{stat.value}</div>
                <div className="text-xs text-ink-muted mt-1">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-1 bg-surface rounded-xl border border-hairline p-1 mb-6 w-fit flex-wrap">
            {[
              { id: "projects", label: "Active Projects" },
              { id: "completed", label: "Completed Creations" },
              { id: "pipeline", label: "Creation Pipeline" },
              { id: "registry", label: "Tool Registry" },
              { id: "code", label: "Code Generation" },
              { id: "modifications", label: "Self-Modification" },
              { id: "sandbox", label: "Sandbox" },
              { id: "archive", label: "Genesis Archive" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors ${
                  activeTab === tab.id ? "bg-cyan-600 text-white" : "text-ink-muted hover:text-ink"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Active Projects */}
          {activeTab === "projects" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {activeProjects.map((project) => (
                <div key={project.id} className="bg-surface rounded-xl border border-hairline p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center">
                        <Hammer className="h-5 w-5 text-cyan-600" />
                      </div>
                      <div>
                        <h3 className="text-sm font-medium text-ink">{project.name}</h3>
                        <p className="text-xs text-ink-muted">{project.id}</p>
                      </div>
                    </div>
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                      project.status === "testing" ? "bg-semantic-success/10 text-semantic-success" :
                      project.status === "development" ? "bg-cyan-500/10 text-cyan-600" :
                      project.status === "prototype" ? "bg-fin-orange/10 text-fin-orange" :
                      "bg-canvas text-ink-muted"
                    }`}>
                      {project.status}
                    </span>
                  </div>
                  <p className="text-xs text-ink-muted mb-4 leading-relaxed">{project.description}</p>
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    <div className="bg-canvas rounded-lg p-2.5">
                      <div className="text-[10px] text-ink-muted">Started</div>
                      <div className="text-xs font-medium text-ink">{project.startDate}</div>
                    </div>
                    <div className="bg-canvas rounded-lg p-2.5">
                      <div className="text-[10px] text-ink-muted">Files</div>
                      <div className="text-xs font-medium text-ink">{project.filesChanged}</div>
                    </div>
                    <div className="bg-canvas rounded-lg p-2.5">
                      <div className="text-[10px] text-ink-muted">Progress</div>
                      <div className="text-xs font-medium text-cyan-600">{project.progress}%</div>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-ink-muted">Progress</span>
                      <span className="text-xs font-medium text-ink">{project.progress}%</span>
                    </div>
                    <div className="w-full h-2 bg-canvas rounded-full">
                      <motion.div
                        className="h-full rounded-full bg-cyan-500"
                        initial={{ width: 0 }}
                        animate={{ width: `${project.progress}%` }}
                        transition={{ duration: 1 }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Completed Creations */}
          {activeTab === "completed" && (
            <div className="bg-surface rounded-xl border border-hairline">
              <div className="px-5 py-4 border-b border-hairline flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-semantic-success" />
                <h3 className="font-medium text-ink">Completed Creations</h3>
              </div>
              <div className="divide-y divide-hairline/50">
                {completedCreations.map((c) => (
                  <div key={c.id} className="px-5 py-4 hover:bg-canvas/50 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-semantic-success/10 flex items-center justify-center">
                          <CheckCircle className="h-4 w-4 text-semantic-success" />
                        </div>
                        <div>
                          <span className="text-sm font-medium text-ink">{c.name}</span>
                          <span className="text-xs text-ink-muted ml-2">{c.id}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                          c.impact === "high" ? "bg-semantic-success/10 text-semantic-success" : "bg-fin-orange/10 text-fin-orange"
                        }`}>
                          {c.impact} impact
                        </span>
                        <div className="text-right">
                          <div className="text-sm font-medium text-fin-purple">{c.rating}</div>
                          <div className="text-[10px] text-ink-muted">rating</div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-ink-muted">Deployed {c.deployed}</span>
                      <span className="text-xs text-ink-muted">{c.usage}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Creation Pipeline */}
          {activeTab === "pipeline" && (
            <div className="bg-surface rounded-xl border border-hairline p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-medium text-ink">Creation Pipeline</h3>
                  <p className="text-xs text-ink-muted mt-1">Ideation → Prototype → Testing → Deployment → Live</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
                  <span className="text-xs text-cyan-600 font-medium">15 items in pipeline</span>
                </div>
              </div>
              <div className="flex items-center gap-2 mb-8">
                {pipeline.map((stage, i) => (
                  <div key={stage.stage} className="flex-1 flex items-center">
                    <div className="flex-1">
                      <div className={`h-3 rounded-full ${stage.color} opacity-80`} />
                      <div className="mt-2 text-center">
                        <div className="text-xs font-medium text-ink">{stage.stage}</div>
                        <div className="text-lg font-medium text-ink">{stage.count}</div>
                      </div>
                    </div>
                    {i < pipeline.length - 1 && (
                      <div className="w-4 h-0.5 bg-hairline mx-1" />
                    )}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-5 gap-3">
                {pipeline.map((stage) => (
                  <div key={stage.stage} className="bg-canvas rounded-lg p-3 text-center">
                    <div className="text-xs text-ink-muted mb-1">{stage.stage}</div>
                    <div className={`text-xl font-medium ${
                      stage.stage === "Live" ? "text-semantic-success" : "text-ink"
                    }`}>
                      {stage.count}
                    </div>
                    <div className="text-[10px] text-ink-muted">items</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tool Registry */}
          {activeTab === "registry" && (
            <div className="bg-surface rounded-xl border border-hairline">
              <div className="px-5 py-4 border-b border-hairline flex items-center gap-2">
                <Wrench className="h-5 w-5 text-cyan-600" />
                <h3 className="font-medium text-ink">Tool Registry</h3>
              </div>
              <div className="divide-y divide-hairline/50">
                {toolRegistry.map((tool) => (
                  <div key={tool.name} className="px-5 py-4 hover:bg-canvas/50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center">
                          <Cpu className="h-5 w-5 text-cyan-600" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-ink font-mono">{tool.name}</div>
                          <div className="text-xs text-ink-muted">{tool.type} • v{tool.version}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className="text-xs text-ink-muted">Downloads</div>
                          <div className="text-sm font-medium text-ink">{tool.downloads.toLocaleString()}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-xs text-ink-muted">Rating</div>
                          <div className="text-sm font-medium text-fin-purple">{tool.rating}</div>
                        </div>
                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                          tool.status === "live" ? "bg-semantic-success/10 text-semantic-success" : "bg-fin-orange/10 text-fin-orange"
                        }`}>
                          {tool.status}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Code Generation Log */}
          {activeTab === "code" && (
            <div className="bg-surface rounded-xl border border-hairline">
              <div className="px-5 py-4 border-b border-hairline flex items-center gap-2">
                <Code className="h-5 w-5 text-cyan-600" />
                <h3 className="font-medium text-ink">Code Generation Log</h3>
              </div>
              <div className="divide-y divide-hairline/50">
                {codeGenerationLog.map((log) => (
                  <div key={log.id} className="px-5 py-4 hover:bg-canvas/50 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full ${
                          log.status === "completed" ? "bg-semantic-success" : "bg-cyan-500 animate-pulse"
                        }`} />
                        <div>
                          <span className="text-sm font-medium text-ink font-mono">{log.file}</span>
                          <span className="text-xs text-ink-muted ml-2">{log.id}</span>
                        </div>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                        log.status === "completed" ? "bg-semantic-success/10 text-semantic-success" : "bg-cyan-500/10 text-cyan-600"
                      }`}>
                        {log.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-xs text-ink-muted">{log.lines} lines</span>
                      <span className="text-xs text-ink-muted">{log.time}</span>
                      {log.quality > 0 && (
                        <span className="text-xs text-cyan-600 font-medium">Quality: {log.quality}%</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Self-Modification History */}
          {activeTab === "modifications" && (
            <div className="bg-surface rounded-xl border border-hairline">
              <div className="px-5 py-4 border-b border-hairline flex items-center gap-2">
                <Settings className="h-5 w-5 text-cyan-600" />
                <h3 className="font-medium text-ink">Self-Modification History</h3>
              </div>
              <div className="divide-y divide-hairline/50">
                {selfModificationHistory.map((mod) => (
                  <div key={mod.id} className="px-5 py-4 hover:bg-canvas/50 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full ${
                          mod.risk === "low" ? "bg-semantic-success" :
                          mod.risk === "medium" ? "bg-fin-orange" : "bg-semantic-error"
                        }`} />
                        <div>
                          <span className="text-sm font-medium text-ink">{mod.target}</span>
                          <span className="text-xs text-ink-muted ml-2">{mod.id}</span>
                        </div>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                        mod.risk === "low" ? "bg-semantic-success/10 text-semantic-success" :
                        mod.risk === "medium" ? "bg-fin-orange/10 text-fin-orange" :
                        "bg-semantic-error/10 text-semantic-error"
                      }`}>
                        {mod.risk} risk
                      </span>
                    </div>
                    <p className="text-sm text-ink leading-relaxed mb-2">{mod.change}</p>
                    <div className="flex items-center gap-4">
                      <span className="text-xs text-ink-muted">{mod.date}</span>
                      <span className="text-xs font-medium text-semantic-success">{mod.impact}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Sandbox */}
          {activeTab === "sandbox" && (
            <div className="bg-surface rounded-xl border border-hairline">
              <div className="px-5 py-4 border-b border-hairline flex items-center gap-2">
                <Shield className="h-5 w-5 text-cyan-600" />
                <h3 className="font-medium text-ink">Sandbox Environment</h3>
              </div>
              <div className="divide-y divide-hairline/50">
                {sandboxTests.map((test) => (
                  <div key={test.id} className="px-5 py-4 hover:bg-canvas/50 transition-colors">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full ${
                          test.status === "passed" ? "bg-semantic-success" : "bg-semantic-error"
                        }`} />
                        <div>
                          <span className="text-sm font-medium text-ink">{test.creation}</span>
                          <span className="text-xs text-ink-muted ml-2">{test.id}</span>
                        </div>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                        test.status === "passed" ? "bg-semantic-success/10 text-semantic-success" : "bg-semantic-error/10 text-semantic-error"
                      }`}>
                        {test.status}
                      </span>
                    </div>
                    <div className="grid grid-cols-4 gap-3">
                      <div className="bg-canvas rounded-lg p-2.5">
                        <div className="text-[10px] text-ink-muted">Total Tests</div>
                        <div className="text-sm font-medium text-ink">{test.tests}</div>
                      </div>
                      <div className="bg-canvas rounded-lg p-2.5">
                        <div className="text-[10px] text-ink-muted">Passed</div>
                        <div className="text-sm font-medium text-semantic-success">{test.passed}</div>
                      </div>
                      <div className="bg-canvas rounded-lg p-2.5">
                        <div className="text-[10px] text-ink-muted">Failed</div>
                        <div className="text-sm font-medium text-semantic-error">{test.failed}</div>
                      </div>
                      <div className="bg-canvas rounded-lg p-2.5">
                        <div className="text-[10px] text-ink-muted">Coverage</div>
                        <div className="text-sm font-medium text-cyan-600">{test.coverage}%</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Genesis Archive */}
          {activeTab === "archive" && (
            <div className="bg-surface rounded-xl border border-hairline p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-medium text-ink">Genesis Archive</h3>
                  <p className="text-xs text-ink-muted mt-1">Historical record of all creations</p>
                </div>
                <Archive className="h-5 w-5 text-cyan-600" />
              </div>
              <div className="space-y-4">
                {genesisArchive.map((year) => (
                  <div key={year.year} className="bg-canvas rounded-xl p-5">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-lg font-medium text-ink">{year.year}</span>
                      <span className="text-sm font-medium text-cyan-600">{year.creations} creations</span>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      <div className="bg-surface rounded-lg p-3 text-center">
                        <div className="text-xs text-ink-muted">Major</div>
                        <div className="text-lg font-medium text-fin-purple">{year.major}</div>
                      </div>
                      <div className="bg-surface rounded-lg p-3 text-center">
                        <div className="text-xs text-ink-muted">Minor</div>
                        <div className="text-lg font-medium text-cyan-600">{year.minor}</div>
                      </div>
                      <div className="bg-surface rounded-lg p-3 text-center">
                        <div className="text-xs text-ink-muted">Patch</div>
                        <div className="text-lg font-medium text-ink">{year.patch}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
