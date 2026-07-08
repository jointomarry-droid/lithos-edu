"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  DashboardSidebar,
  DashboardHeader,
} from "@/components/layout/DashboardSidebar";
import {
  Network,
  Users,
  Brain,
  Activity,
  Zap,
  Target,
  GitMerge,
  Share2,
  Layers,
  RefreshCw,
  Download,
  Filter,
  Search,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  Play,
  Pause,
  CheckCircle,
  Clock,
  BarChart3,
  TrendingUp,
  ArrowUpRight,
  Eye,
  Settings,
  Sparkles,
  Cpu,
  Database,
  GitBranch,
  RotateCcw,
  Shuffle,
  GitPullRequest,
  GitCommit,
  Workflow,
  Share,
  Link,
  Unlink,
  Lock,
  Unlock,
  Shield,
  ShieldCheck,
  ShieldAlert,
  ShieldX,
  ClipboardCheck,
  FileSearch,
  LockOpen,
  Flag,
  AlertTriangle,
  Scale,
  FileText,
} from "lucide-react";

const agentSwarm = [
  { id: 1, name: "Admissions Agent", role: "Specialist", status: "active", currentTask: "Processing 23 new applications", performance: 98.2, connections: 5, lastActive: "2 min ago" },
  { id: 2, name: "Teacher Agent", role: "Generalist", status: "active", currentTask: "Generating lesson plans for Grade 10", performance: 96.8, connections: 7, lastActive: "5 min ago" },
  { id: 3, name: "Finance Agent", role: "Specialist", status: "active", currentTask: "Reconciling monthly accounts", performance: 99.1, connections: 4, lastActive: "15 min ago" },
  { id: 4, name: "Transport Agent", role: "Coordinator", status: "idle", currentTask: "Awaiting route optimization request", performance: 97.5, connections: 3, lastActive: "1 hour ago" },
  { id: 5, name: "Library Agent", role: "Specialist", status: "active", currentTask: "Managing book reservations", performance: 99.4, connections: 4, lastActive: "30 min ago" },
  { id: 6, name: "Examination Agent", role: "Validator", status: "active", currentTask: "Validating exam paper difficulty", performance: 98.7, connections: 6, lastActive: "10 min ago" },
  { id: 7, name: "Parent Communication Agent", role: "Generalist", status: "active", currentTask: "Sending progress reports", performance: 97.9, connections: 8, lastActive: "20 min ago" },
  { id: 8, name: "Student Support Agent", role: "Explorer", status: "active", currentTask: "Identifying at-risk students", performance: 96.4, connections: 5, lastActive: "8 min ago" },
  { id: 9, name: "Curriculum Agent", role: "Specialist", status: "idle", currentTask: "Awaiting curriculum review", performance: 98.1, connections: 4, lastActive: "2 hours ago" },
  { id: 10, name: "Timetable Agent", role: "Coordinator", status: "active", currentTask: "Optimizing weekly schedule", performance: 97.3, connections: 6, lastActive: "12 min ago" },
  { id: 11, name: "Attendance Agent", role: "Validator", status: "active", currentTask: "Validating attendance records", performance: 99.2, connections: 3, lastActive: "3 min ago" },
  { id: 12, name: "Behavior Agent", role: "Specialist", status: "active", currentTask: "Analyzing behavior patterns", performance: 96.9, connections: 5, lastActive: "7 min ago" },
];

const collaborationGraph = [
  { from: "Admissions Agent", to: "Teacher Agent", type: "data-sharing", strength: 0.8 },
  { from: "Teacher Agent", to: "Parent Communication Agent", type: "report-generation", strength: 0.9 },
  { from: "Finance Agent", to: "Admissions Agent", type: "fee-processing", strength: 0.7 },
  { from: "Student Support Agent", to: "Teacher Agent", type: "alert-system", strength: 0.85 },
  { from: "Timetable Agent", to: "Teacher Agent", type: "schedule-sync", strength: 0.95 },
  { from: "Examination Agent", to: "Curriculum Agent", type: "assessment-alignment", strength: 0.8 },
  { from: "Attendance Agent", to: "Student Support Agent", type: "monitoring", strength: 0.9 },
  { from: "Behavior Agent", to: "Parent Communication Agent", type: "notification", strength: 0.75 },
];

const agentRoles = [
  { role: "Specialist", count: 6, description: "Deep expertise in specific domains", agents: ["Admissions", "Finance", "Library", "Curriculum", "Behavior", "Examination"] },
  { role: "Generalist", count: 2, description: "Broad capabilities across multiple areas", agents: ["Teacher", "Parent Communication"] },
  { role: "Coordinator", count: 2, description: "Orchestrate workflows across agents", agents: ["Transport", "Timetable"] },
  { role: "Validator", count: 2, description: "Ensure accuracy and compliance", agents: ["Examination", "Attendance"] },
  { role: "Explorer", count: 1, description: "Discover new patterns and insights", agents: ["Student Support"] },
];

const knowledgeTransfers = [
  { id: 1, from: "Teacher Agent", to: "Parent Communication Agent", knowledge: "Student performance metrics", timestamp: "5 min ago", type: "performance-data" },
  { id: 2, from: "Admissions Agent", to: "Finance Agent", knowledge: "Enrollment fee calculations", timestamp: "15 min ago", type: "fee-data" },
  { id: 3, from: "Student Support Agent", to: "Teacher Agent", knowledge: "At-risk student alerts", timestamp: "30 min ago", type: "alert-data" },
  { id: 4, from: "Attendance Agent", to: "Student Support Agent", knowledge: "Attendance pattern analysis", timestamp: "1 hour ago", type: "pattern-data" },
  { id: 5, from: "Timetable Agent", to: "Teacher Agent", knowledge: "Schedule optimization results", timestamp: "2 hours ago", type: "schedule-data" },
  { id: 6, from: "Examination Agent", to: "Curriculum Agent", knowledge: "Assessment performance trends", timestamp: "3 hours ago", type: "assessment-data" },
];

const emergentBehaviors = [
  { id: 1, discovery: "Cross-agent pattern recognition", description: "Agents identified correlation between attendance and academic performance across multiple data sources", impact: "high", timestamp: "2 days ago", agents: ["Attendance", "Teacher", "Student Support"] },
  { id: 2, discovery: "Predictive parent engagement", description: "Communication patterns predicted parent involvement needs before issues arose", impact: "medium", timestamp: "3 days ago", agents: ["Parent Communication", "Teacher"] },
  { id: 3, discovery: "Resource optimization synergy", description: "Finance and Transport agents collaborated to optimize bus routes based on fee payment patterns", impact: "medium", timestamp: "1 week ago", agents: ["Finance", "Transport"] },
  { id: 4, discovery: "Curriculum-adaptive scheduling", description: "Timetable agent adjusted schedules based on curriculum difficulty assessments", impact: "high", timestamp: "5 days ago", agents: ["Timetable", "Curriculum"] },
];

const consensusDecisions = [
  { id: 1, decision: "Student intervention priority", votes: 12, consensus: 100, method: "majority", timestamp: "2 hours ago", outcome: "Approved" },
  { id: 2, decision: "Resource allocation for new lab", votes: 8, consensus: 87.5, method: "weighted", timestamp: "1 day ago", outcome: "Approved" },
  { id: 3, decision: "Exam schedule adjustment", votes: 10, consensus: 90, method: "majority", timestamp: "2 days ago", outcome: "Approved" },
  { id: 4, decision: "Parent communication strategy", votes: 6, consensus: 100, method: "unanimous", timestamp: "3 days ago", outcome: "Approved" },
];

export default function CollectiveIntelligencePage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("swarm");
  const [expandedAgent, setExpandedAgent] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/collective-intelligence" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Collective Intelligence"
          subtitle="Multi-agent collaboration and swarm intelligence capabilities"
          actions={
            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-canvas border border-hairline rounded-lg text-xs text-ink-muted">
              <Download className="h-3.5 w-3.5" />
              Export Swarm Report
            </button>
          }
        />

        <div className="p-6">
          {/* Stats Overview */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
            <div className="bg-surface rounded-xl border border-hairline p-4">
              <div className="flex items-center gap-2 mb-2">
                <Users className="h-4 w-4 text-indigo-500" />
                <span className="text-xs text-ink-muted">Active Agents</span>
              </div>
              <div className="text-2xl font-medium text-ink">24</div>
              <div className="text-xs text-indigo-500">+2 this week</div>
            </div>
            <div className="bg-surface rounded-xl border border-hairline p-4">
              <div className="flex items-center gap-2 mb-2">
                <Network className="h-4 w-4 text-violet-500" />
                <span className="text-xs text-ink-muted">Collaborations Today</span>
              </div>
              <div className="text-2xl font-medium text-ink">1,847</div>
              <div className="text-xs text-indigo-500">+12% vs yesterday</div>
            </div>
            <div className="bg-surface rounded-xl border border-hairline p-4">
              <div className="flex items-center gap-2 mb-2">
                <Brain className="h-4 w-4 text-purple-500" />
                <span className="text-xs text-ink-muted">Collective IQ</span>
              </div>
              <div className="text-2xl font-medium text-ink">2,340</div>
              <div className="text-xs text-indigo-500">+180 this month</div>
            </div>
            <div className="bg-surface rounded-xl border border-hairline p-4">
              <div className="flex items-center gap-2 mb-2">
                <Share2 className="h-4 w-4 text-blue-500" />
                <span className="text-xs text-ink-muted">Knowledge Transfers</span>
              </div>
              <div className="text-2xl font-medium text-ink">892</div>
              <div className="text-xs text-indigo-500">+56 today</div>
            </div>
            <div className="bg-surface rounded-xl border border-hairline p-4">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="h-4 w-4 text-pink-500" />
                <span className="text-xs text-ink-muted">Emergent Discoveries</span>
              </div>
              <div className="text-2xl font-medium text-ink">17</div>
              <div className="text-xs text-indigo-500">+3 this week</div>
            </div>
            <div className="bg-surface rounded-xl border border-hairline p-4">
              <div className="flex items-center gap-2 mb-2">
                <Target className="h-4 w-4 text-emerald-500" />
                <span className="text-xs text-ink-muted">Consensus Rate</span>
              </div>
              <div className="text-2xl font-medium text-ink">94.8%</div>
              <div className="text-xs text-indigo-500">+2.1% this month</div>
            </div>
          </div>

          {/* Network Visualization */}
          <div className="bg-surface rounded-xl border border-hairline p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center">
                  <Network className="h-6 w-6 text-indigo-500" />
                </div>
                <div>
                  <h3 className="font-medium text-ink">Agent Network Visualization</h3>
                  <p className="text-xs text-ink-muted">Real-time agent communication and task sharing</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-1.5 px-3 py-1.5 bg-canvas border border-hairline rounded-lg text-xs text-ink-muted">
                  <RefreshCw className="h-3.5 w-3.5" />
                  Refresh
                </button>
                <button className="flex items-center gap-1.5 px-3 py-1.5 bg-canvas border border-hairline rounded-lg text-xs text-ink-muted">
                  <Settings className="h-3.5 w-3.5" />
                  Configure
                </button>
              </div>
            </div>
            
            {/* Simplified network visualization */}
            <div className="relative h-64 bg-canvas rounded-xl border border-hairline overflow-hidden">
              {/* Agent nodes */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-full h-full">
                  {/* Central coordinator */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-indigo-500/20 border-2 border-indigo-500 flex items-center justify-center">
                    <Brain className="h-8 w-8 text-indigo-500" />
                  </div>
                  
                  {/* Agent nodes in circle */}
                  {agentSwarm.slice(0, 8).map((agent, index) => {
                    const angle = (index * 45) * (Math.PI / 180);
                    const radius = 120;
                    const x = Math.cos(angle) * radius;
                    const y = Math.sin(angle) * radius;
                    
                    return (
                      <div
                        key={agent.id}
                        className="absolute w-10 h-10 rounded-full bg-violet-500/20 border border-violet-500 flex items-center justify-center transform -translate-x-1/2 -translate-y-1/2"
                        style={{
                          left: `calc(50% + ${x}px)`,
                          top: `calc(50% + ${y}px)`,
                        }}
                      >
                        <Users className="h-5 w-5 text-violet-500" />
                      </div>
                    );
                  })}
                  
                  {/* Connection lines (simplified) */}
                  <svg className="absolute inset-0 w-full h-full pointer-events-none">
                    {agentSwarm.slice(0, 8).map((agent, index) => {
                      const angle = (index * 45) * (Math.PI / 180);
                      const radius = 120;
                      const x = Math.cos(angle) * radius;
                      const y = Math.sin(angle) * radius;
                      
                      return (
                        <line
                          key={agent.id}
                          x1="50%"
                          y1="50%"
                          x2={`calc(50% + ${x}px)`}
                          y2={`calc(50% + ${y}px)`}
                          stroke="currentColor"
                          strokeWidth="1"
                          className="text-indigo-500/30"
                        />
                      );
                    })}
                  </svg>
                </div>
              </div>
              
              {/* Legend */}
              <div className="absolute bottom-4 left-4 flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-indigo-500" />
                  <span className="text-[10px] text-ink-muted">Coordinator</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-violet-500" />
                  <span className="text-[10px] text-ink-muted">Agent</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-0.5 bg-indigo-500/30" />
                  <span className="text-[10px] text-ink-muted">Connection</span>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-1 bg-surface rounded-xl border border-hairline p-1 mb-6 w-fit">
            {[
              { id: "swarm", label: "Agent Swarm" },
              { id: "collaboration", label: "Collaboration Graph" },
              { id: "performance", label: "Swarm Performance" },
              { id: "roles", label: "Agent Roles" },
              { id: "knowledge", label: "Knowledge Transfer" },
              { id: "emergent", label: "Emergent Behaviors" },
              { id: "consensus", label: "Collective Decisions" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors ${
                  activeTab === tab.id ? "bg-ink text-white" : "text-ink-muted hover:text-ink"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Agent Swarm Tab */}
          {activeTab === "swarm" && (
            <div className="space-y-3">
              {agentSwarm.map((agent) => (
                <div key={agent.id} className="bg-surface rounded-xl border border-hairline overflow-hidden">
                  <button
                    onClick={() => setExpandedAgent(expandedAgent === agent.id ? null : agent.id)}
                    className="w-full px-5 py-4 flex items-center justify-between hover:bg-canvas/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${agent.status === "active" ? "bg-emerald-500" : "bg-amber-500"}`} />
                      <div className="text-left">
                        <h4 className="text-sm font-medium text-ink">{agent.name}</h4>
                        <p className="text-xs text-ink-muted">{agent.role} &middot; {agent.currentTask}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <div className="text-sm font-medium text-ink">{agent.performance}%</div>
                        <div className="text-[10px] text-ink-muted">Performance</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-ink">{agent.connections}</div>
                        <div className="text-[10px] text-ink-muted">Connections</div>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-xs font-medium capitalize ${
                        agent.status === "active" ? "bg-emerald-500/10 text-emerald-500" : "bg-amber-500/10 text-amber-500"
                      }`}>
                        {agent.status}
                      </span>
                      {expandedAgent === agent.id ? <ChevronDown className="h-4 w-4 text-ink-muted" /> : <ChevronRight className="h-4 w-4 text-ink-muted" />}
                    </div>
                  </button>
                  {expandedAgent === agent.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="px-5 pb-4 border-t border-hairline"
                    >
                      <div className="grid grid-cols-2 gap-4 mt-3">
                        <div>
                          <p className="text-xs text-ink-muted mb-1">Current Task</p>
                          <p className="text-sm text-ink">{agent.currentTask}</p>
                        </div>
                        <div>
                          <p className="text-xs text-ink-muted mb-1">Last Active</p>
                          <p className="text-sm text-ink">{agent.lastActive}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 mt-3">
                        <button className="text-xs text-indigo-500 hover:underline">View Details</button>
                        <span className="text-ink-tertiary">&middot;</span>
                        <button className="text-xs text-indigo-500 hover:underline">View Connections</button>
                      </div>
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Collaboration Graph Tab */}
          {activeTab === "collaboration" && (
            <div className="bg-surface rounded-xl border border-hairline p-5">
              <div className="flex items-center gap-2 mb-4">
                <GitMerge className="h-5 w-5 text-indigo-500" />
                <h3 className="font-medium text-ink">Agent Collaboration Graph</h3>
              </div>
              <p className="text-sm text-ink-muted mb-4">Agent-to-agent communication and task sharing patterns.</p>
              <div className="space-y-3">
                {collaborationGraph.map((collab, index) => (
                  <div key={index} className="p-4 bg-canvas rounded-xl flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-ink">{collab.from}</span>
                        <ArrowUpRight className="h-4 w-4 text-indigo-500" />
                        <span className="text-sm font-medium text-ink">{collab.to}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="text-sm font-medium text-ink">{collab.type}</div>
                        <div className="text-[10px] text-ink-muted">Collaboration type</div>
                      </div>
                      <div className="w-20">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[10px] text-ink-muted">Strength</span>
                          <span className="text-[10px] text-ink-muted">{collab.strength * 100}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-surface rounded-full">
                          <div
                            className="h-full rounded-full bg-indigo-500"
                            style={{ width: `${collab.strength * 100}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Swarm Performance Tab */}
          {activeTab === "performance" && (
            <div className="bg-surface rounded-xl border border-hairline p-5">
              <div className="flex items-center gap-2 mb-4">
                <BarChart3 className="h-5 w-5 text-indigo-500" />
                <h3 className="font-medium text-ink">Swarm vs Individual Performance</h3>
              </div>
              <p className="text-sm text-ink-muted mb-4">Collective intelligence outperforms individual agent capabilities.</p>
              <div className="grid grid-cols-2 gap-6">
                <div className="p-4 bg-canvas rounded-xl">
                  <h4 className="text-sm font-medium text-ink mb-3">Collective Performance</h4>
                  <div className="space-y-3">
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-ink-muted">Task Completion Rate</span>
                        <span className="text-xs font-medium text-ink">97.8%</span>
                      </div>
                      <div className="w-full h-2 bg-surface rounded-full">
                        <div className="h-full rounded-full bg-indigo-500" style={{ width: "97.8%" }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-ink-muted">Accuracy</span>
                        <span className="text-xs font-medium text-ink">99.2%</span>
                      </div>
                      <div className="w-full h-2 bg-surface rounded-full">
                        <div className="h-full rounded-full bg-indigo-500" style={{ width: "99.2%" }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-ink-muted">Response Time</span>
                        <span className="text-xs font-medium text-ink">1.2s</span>
                      </div>
                      <div className="w-full h-2 bg-surface rounded-full">
                        <div className="h-full rounded-full bg-indigo-500" style={{ width: "88%" }} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-4 bg-canvas rounded-xl">
                  <h4 className="text-sm font-medium text-ink mb-3">Individual Agent Average</h4>
                  <div className="space-y-3">
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-ink-muted">Task Completion Rate</span>
                        <span className="text-xs font-medium text-ink">94.5%</span>
                      </div>
                      <div className="w-full h-2 bg-surface rounded-full">
                        <div className="h-full rounded-full bg-violet-500" style={{ width: "94.5%" }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-ink-muted">Accuracy</span>
                        <span className="text-xs font-medium text-ink">97.1%</span>
                      </div>
                      <div className="w-full h-2 bg-surface rounded-full">
                        <div className="h-full rounded-full bg-violet-500" style={{ width: "97.1%" }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-ink-muted">Response Time</span>
                        <span className="text-xs font-medium text-ink">2.4s</span>
                      </div>
                      <div className="w-full h-2 bg-surface rounded-full">
                        <div className="h-full rounded-full bg-violet-500" style={{ width: "76%" }} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-4 p-4 bg-indigo-500/10 rounded-xl">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-indigo-500" />
                  <span className="text-sm font-medium text-indigo-500">Collective Intelligence Advantage: +3.3% task completion, +2.1% accuracy, 50% faster response</span>
                </div>
              </div>
            </div>
          )}

          {/* Agent Roles Tab */}
          {activeTab === "roles" && (
            <div className="bg-surface rounded-xl border border-hairline p-5">
              <div className="flex items-center gap-2 mb-4">
                <Users className="h-5 w-5 text-indigo-500" />
                <h3 className="font-medium text-ink">Agent Roles & Distribution</h3>
              </div>
              <p className="text-sm text-ink-muted mb-4">Specialized roles enabling efficient swarm collaboration.</p>
              <div className="space-y-4">
                {agentRoles.map((role) => (
                  <div key={role.role} className="p-4 bg-canvas rounded-xl">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-ink">{role.role}</span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-indigo-500/10 text-indigo-500">
                          {role.count} agents
                        </span>
                      </div>
                    </div>
                    <p className="text-xs text-ink-muted mb-2">{role.description}</p>
                    <div className="flex flex-wrap gap-1">
                      {role.agents.map((agent) => (
                        <span key={agent} className="px-2 py-0.5 bg-surface rounded text-[10px] text-ink-muted">
                          {agent}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Knowledge Transfer Tab */}
          {activeTab === "knowledge" && (
            <div className="bg-surface rounded-xl border border-hairline">
              <div className="px-5 py-4 border-b border-hairline flex items-center justify-between">
                <h3 className="font-medium text-ink">Knowledge Transfer Log</h3>
                <div className="flex items-center gap-2">
                  <button className="flex items-center gap-1.5 px-3 py-1.5 bg-canvas border border-hairline rounded-lg text-xs text-ink-muted">
                    <Filter className="h-3.5 w-3.5" />
                    Filter
                  </button>
                  <button className="flex items-center gap-1.5 px-3 py-1.5 bg-canvas border border-hairline rounded-lg text-xs text-ink-muted">
                    <Download className="h-3.5 w-3.5" />
                    Export
                  </button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-hairline">
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">From</th>
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">To</th>
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Knowledge Type</th>
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Transfer Type</th>
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {knowledgeTransfers.map((transfer) => (
                      <tr key={transfer.id} className="border-b border-hairline/50 hover:bg-canvas/50">
                        <td className="px-5 py-3 text-sm font-medium text-ink">{transfer.from}</td>
                        <td className="px-5 py-3 text-sm text-ink-muted">{transfer.to}</td>
                        <td className="px-5 py-3 text-xs text-ink-muted">{transfer.knowledge}</td>
                        <td className="px-5 py-3">
                          <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-indigo-500/10 text-indigo-500">
                            {transfer.type}
                          </span>
                        </td>
                        <td className="px-5 py-3 text-xs text-ink-muted">{transfer.timestamp}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Emergent Behaviors Tab */}
          {activeTab === "emergent" && (
            <div className="space-y-4">
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="h-5 w-5 text-indigo-500" />
                  <h3 className="font-medium text-ink">Emergent Behaviors</h3>
                </div>
                <p className="text-sm text-ink-muted mb-4">Unexpected capabilities arising from agent collaboration.</p>
                <div className="space-y-4">
                  {emergentBehaviors.map((behavior) => (
                    <div key={behavior.id} className="p-4 bg-canvas rounded-xl">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-ink">{behavior.discovery}</span>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                            behavior.impact === "high" ? "bg-indigo-500/10 text-indigo-500" : "bg-violet-500/10 text-violet-500"
                          }`}>
                            {behavior.impact} impact
                          </span>
                        </div>
                        <span className="text-xs text-ink-muted">{behavior.timestamp}</span>
                      </div>
                      <p className="text-xs text-ink-muted mb-2">{behavior.description}</p>
                      <div className="flex flex-wrap gap-1">
                        {behavior.agents.map((agent) => (
                          <span key={agent} className="px-2 py-0.5 bg-surface rounded text-[10px] text-ink-muted">
                            {agent}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Consensus Decisions Tab */}
          {activeTab === "consensus" && (
            <div className="bg-surface rounded-xl border border-hairline">
              <div className="px-5 py-4 border-b border-hairline flex items-center justify-between">
                <h3 className="font-medium text-ink">Collective Decision Making</h3>
                <div className="flex items-center gap-2">
                  <button className="flex items-center gap-1.5 px-3 py-1.5 bg-canvas border border-hairline rounded-lg text-xs text-ink-muted">
                    <Filter className="h-3.5 w-3.5" />
                    Filter
                  </button>
                  <button className="flex items-center gap-1.5 px-3 py-1.5 bg-canvas border border-hairline rounded-lg text-xs text-ink-muted">
                    <Download className="h-3.5 w-3.5" />
                    Export
                  </button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-hairline">
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Decision</th>
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Votes</th>
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Consensus</th>
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Method</th>
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Time</th>
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Outcome</th>
                    </tr>
                  </thead>
                  <tbody>
                    {consensusDecisions.map((decision) => (
                      <tr key={decision.id} className="border-b border-hairline/50 hover:bg-canvas/50">
                        <td className="px-5 py-3 text-sm font-medium text-ink">{decision.decision}</td>
                        <td className="px-5 py-3 text-sm text-ink-muted">{decision.votes}</td>
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-2">
                            <div className="w-16 h-1.5 bg-canvas rounded-full">
                              <div
                                className="h-full rounded-full bg-indigo-500"
                                style={{ width: `${decision.consensus}%` }}
                              />
                            </div>
                            <span className="text-xs font-medium text-ink">{decision.consensus}%</span>
                          </div>
                        </td>
                        <td className="px-5 py-3">
                          <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-indigo-500/10 text-indigo-500">
                            {decision.method}
                          </span>
                        </td>
                        <td className="px-5 py-3 text-xs text-ink-muted">{decision.timestamp}</td>
                        <td className="px-5 py-3">
                          <CheckCircle className="h-4 w-4 text-emerald-500" />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}