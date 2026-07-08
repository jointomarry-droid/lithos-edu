"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  DashboardSidebar,
  DashboardHeader,
} from "@/components/layout/DashboardSidebar";
import {
  Bot,
  Users,
  GraduationCap,
  BookOpen,
  DollarSign,
  Bus,
  Home,
  Library,
  Calendar,
  ClipboardCheck,
  MessageSquare,
  BarChart3,
  Shield,
  Settings,
  Play,
  Pause,
  CheckCircle,
  Clock,
  Activity,
  Zap,
  Sparkles,
  Brain,
  ChevronRight,
  ArrowUpRight,
} from "lucide-react";

const agents = [
  {
    id: "admissions",
    name: "Admissions Agent",
    description: "Manages student enrollment, processes applications, and sends acceptance letters.",
    icon: GraduationCap,
    color: "bg-report-blue/10 text-report-blue",
    status: "active",
    tasks: 1247,
    accuracy: 98.2,
    lastActive: "2 min ago",
    capabilities: ["Application Processing", "Student Screening", "Acceptance Letters", "Enrollment Analytics"],
  },
  {
    id: "teacher",
    name: "Teacher Agent",
    description: "Assists teachers with lesson planning, grading, and student performance tracking.",
    icon: BookOpen,
    color: "bg-fin-orange/10 text-fin-orange",
    status: "active",
    tasks: 3456,
    accuracy: 96.8,
    lastActive: "5 min ago",
    capabilities: ["Lesson Planning", "Auto Grading", "Performance Tracking", "Resource Recommendations"],
  },
  {
    id: "finance",
    name: "Finance Agent",
    description: "Handles fee collection, generates invoices, and manages scholarship allocations.",
    icon: DollarSign,
    color: "bg-report-green/10 text-report-green",
    status: "active",
    tasks: 892,
    accuracy: 99.1,
    lastActive: "15 min ago",
    capabilities: ["Fee Collection", "Invoice Generation", "Scholarship Management", "Financial Reporting"],
  },
  {
    id: "transport",
    name: "Transport Agent",
    description: "Optimizes bus routes, tracks vehicles, and manages driver schedules.",
    icon: Bus,
    color: "bg-purple-500/10 text-purple-500",
    status: "idle",
    tasks: 456,
    accuracy: 97.5,
    lastActive: "1 hour ago",
    capabilities: ["Route Optimization", "Vehicle Tracking", "Driver Scheduling", "Safety Monitoring"],
  },
  {
    id: "library",
    name: "Library Agent",
    description: "Manages book inventory, handles reservations, and tracks overdue items.",
    icon: Library,
    color: "bg-report-pink/10 text-report-pink",
    status: "active",
    tasks: 2134,
    accuracy: 99.4,
    lastActive: "30 min ago",
    capabilities: ["Inventory Management", "Book Reservations", "Overdue Tracking", "Reading Recommendations"],
  },
  {
    id: "examination",
    name: "Examination Agent",
    description: "Generates exam papers, manages scheduling, and auto-grades objective questions.",
    icon: ClipboardCheck,
    color: "bg-ink/10 text-ink",
    status: "active",
    tasks: 567,
    accuracy: 95.3,
    lastActive: "10 min ago",
    capabilities: ["Exam Generation", "Schedule Management", "Auto Grading", "Result Analysis"],
  },
  {
    id: "communication",
    name: "Communication Agent",
    description: "Sends automated notifications, emails, SMS, and WhatsApp messages.",
    icon: MessageSquare,
    color: "bg-report-cyan/10 text-report-cyan",
    status: "active",
    tasks: 15678,
    accuracy: 99.7,
    lastActive: "1 min ago",
    capabilities: ["Email Automation", "SMS Gateway", "WhatsApp Integration", "Push Notifications"],
  },
  {
    id: "analytics",
    name: "Analytics Agent",
    description: "Generates reports, dashboards, and provides predictive insights.",
    icon: BarChart3,
    color: "bg-report-lime/10 text-lime-600",
    status: "active",
    tasks: 2345,
    accuracy: 97.9,
    lastActive: "8 min ago",
    capabilities: ["Report Generation", "Dashboard Creation", "Predictive Analytics", "Data Visualization"],
  },
  {
    id: "compliance",
    name: "Compliance Agent",
    description: "Monitors regulatory compliance, manages audit logs, and generates compliance reports.",
    icon: Shield,
    color: "bg-semantic-error/10 text-semantic-error",
    status: "idle",
    tasks: 123,
    accuracy: 100,
    lastActive: "2 days ago",
    capabilities: ["Audit Logging", "Compliance Monitoring", "Report Generation", "Risk Assessment"],
  },
];

const activityLog = [
  { agent: "Communication Agent", action: "Sent 45 parent notifications", time: "2 min ago", status: "success" },
  { agent: "Teacher Agent", action: "Generated lesson plan for Biology", time: "5 min ago", status: "success" },
  { agent: "Finance Agent", action: "Processed 12 fee payments", time: "15 min ago", status: "success" },
  { agent: "Admissions Agent", action: "Reviewed 8 new applications", time: "20 min ago", status: "success" },
  { agent: "Examination Agent", action: "Generated Mathematics mid-term paper", time: "30 min ago", status: "success" },
  { agent: "Library Agent", action: "Sent 23 overdue reminders", time: "45 min ago", status: "success" },
  { agent: "Analytics Agent", action: "Generated weekly performance report", time: "1 hour ago", status: "success" },
];

const statusConfig: Record<string, { color: string; label: string }> = {
  active: { color: "bg-semantic-success", label: "Active" },
  idle: { color: "bg-ink-tertiary", label: "Idle" },
  error: { color: "bg-semantic-error", label: "Error" },
};

export default function AgentsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedAgent, setSelectedAgent] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/agents" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Agents"
          subtitle="Specialized autonomous agents for school operations"
          actions={
            <button className="flex items-center gap-2 px-3 py-1.5 bg-fin-orange/10 text-fin-orange rounded-lg text-xs font-medium">
              <Zap className="h-3.5 w-3.5" />
              Deploy New Agent
            </button>
          }
        />

        <div className="p-6">
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {[
              { label: "Active Agents", value: "7", icon: Bot, color: "bg-semantic-success/10 text-semantic-success" },
              { label: "Tasks Completed", value: "26,898", icon: CheckCircle, color: "bg-fin-orange/10 text-fin-orange" },
              { label: "Avg Accuracy", value: "98.1%", icon: Target, color: "bg-report-blue/10 text-report-blue" },
              { label: "Uptime", value: "99.9%", icon: Activity, color: "bg-report-green/10 text-report-green" },
            ].map((stat) => (
              <div key={stat.label} className="bg-surface rounded-xl p-4 border border-hairline">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg ${stat.color} flex items-center justify-center`}>
                    <stat.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs text-ink-muted">{stat.label}</div>
                    <div className="text-lg font-medium text-ink">{stat.value}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Agents grid */}
            <div className="lg:col-span-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {agents.map((agent) => {
                  const status = statusConfig[agent.status];
                  return (
                    <motion.div
                      key={agent.id}
                      whileHover={{ scale: 1.02 }}
                      onClick={() => setSelectedAgent(selectedAgent === agent.id ? null : agent.id)}
                      className={`bg-surface rounded-xl p-5 border cursor-pointer transition-all ${
                        selectedAgent === agent.id
                          ? "border-fin-orange ring-2 ring-fin-orange/20"
                          : "border-hairline hover:border-ink/10"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className={`w-10 h-10 rounded-lg ${agent.color} flex items-center justify-center`}>
                          <agent.icon className="h-5 w-5" />
                        </div>
                        <div className="flex items-center gap-1.5">
                          <div className={`w-2 h-2 rounded-full ${status.color}`} />
                          <span className="text-[10px] text-ink-muted">{status.label}</span>
                        </div>
                      </div>
                      <h4 className="text-sm font-medium text-ink mb-1">{agent.name}</h4>
                      <p className="text-xs text-ink-muted leading-relaxed mb-3 line-clamp-2">{agent.description}</p>
                      <div className="flex items-center justify-between text-[10px] text-ink-tertiary">
                        <span>{agent.tasks.toLocaleString()} tasks</span>
                        <span>{agent.accuracy}% accuracy</span>
                      </div>
                      <div className="text-[10px] text-ink-tertiary mt-1">Last active: {agent.lastActive}</div>

                      {/* Expanded capabilities */}
                      <AnimatePresence>
                        {selectedAgent === agent.id && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mt-3 pt-3 border-t border-hairline"
                          >
                            <div className="text-xs font-medium text-ink-muted mb-2">Capabilities</div>
                            <div className="flex flex-wrap gap-1">
                              {agent.capabilities.map((cap) => (
                                <span key={cap} className="px-2 py-1 bg-canvas rounded text-[10px] text-ink-muted">
                                  {cap}
                                </span>
                              ))}
                            </div>
                            <div className="flex items-center gap-2 mt-3">
                              <button className="flex-1 flex items-center justify-center gap-1.5 py-1.5 bg-ink text-white rounded-lg text-xs font-medium">
                                <Play className="h-3 w-3" />
                                Run
                              </button>
                              <button className="flex-1 flex items-center justify-center gap-1.5 py-1.5 bg-canvas border border-hairline rounded-lg text-xs font-medium text-ink-muted">
                                <Settings className="h-3 w-3" />
                                Configure
                              </button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Activity log */}
            <div className="bg-surface rounded-xl border border-hairline">
              <div className="px-5 py-4 border-b border-hairline flex items-center justify-between">
                <h3 className="font-medium text-ink">Agent Activity</h3>
                <button className="text-xs text-fin-orange hover:underline">View All</button>
              </div>
              <div className="divide-y divide-hairline/50">
                {activityLog.map((log, i) => (
                  <div key={i} className="px-5 py-3 hover:bg-canvas/50 transition-colors">
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-semantic-success mt-1.5 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-medium text-ink">{log.agent}</div>
                        <div className="text-xs text-ink-muted mt-0.5">{log.action}</div>
                        <div className="text-[10px] text-ink-tertiary mt-1 flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {log.time}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Target({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  );
}
