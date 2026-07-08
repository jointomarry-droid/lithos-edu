"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  DashboardSidebar,
  DashboardHeader,
} from "@/components/layout/DashboardSidebar";
import {
  Zap,
  Play,
  Pause,
  Settings,
  Plus,
  Filter,
  Download,
  Clock,
  CheckCircle,
  AlertTriangle,
  MoreHorizontal,
  Workflow,
  Bell,
  MessageSquare,
  FileText,
  Users,
  Calendar,
  Mail,
  BarChart3,
  Shield,
  Search,
  Sparkles,
  ArrowRight,
  ToggleLeft,
  ToggleRight,
} from "lucide-react";

const automationWorkflows = [
  {
    id: "wf-1",
    name: "Attendance Alert",
    description: "Notify parents when student is marked absent",
    trigger: "Student marked absent",
    action: "Send SMS + Email to parent",
    status: "active",
    runs: 342,
    lastRun: "2 hours ago",
    successRate: 99.8,
    category: "Attendance",
    icon: Users,
  },
  {
    id: "wf-2",
    name: "Fee Payment Reminder",
    description: "Send reminders 7 days before due date",
    trigger: "7 days before fee due date",
    action: "Send notification + email",
    status: "active",
    runs: 1204,
    lastRun: "6 hours ago",
    successRate: 98.5,
    category: "Finance",
    icon: Bell,
  },
  {
    id: "wf-3",
    name: "Performance Report",
    description: "Generate and send report cards after exams",
    trigger: "Exam results published",
    action: "Generate report + notify parent",
    status: "active",
    runs: 48,
    lastRun: "3 days ago",
    successRate: 100,
    category: "Academics",
    icon: FileText,
  },
  {
    id: "wf-4",
    name: "New Admission Welcome",
    description: "Onboard new students with welcome kit",
    trigger: "New admission confirmed",
    action: "Send welcome email + assign resources",
    status: "active",
    runs: 89,
    lastRun: "1 day ago",
    successRate: 97.8,
    category: "Admissions",
    icon: Users,
  },
  {
    id: "wf-5",
    name: "Bus Location Alert",
    description: "Notify parents when bus is 5 min away",
    trigger: "Bus GPS within 1km radius",
    action: "Send push notification",
    status: "active",
    runs: 2847,
    lastRun: "45 min ago",
    successRate: 99.2,
    category: "Transport",
    icon: Bell,
  },
  {
    id: "wf-6",
    name: "Library Overdue Notice",
    description: "Send reminder for overdue books",
    trigger: "Book due date + 3 days",
    action: "Send email + in-app notification",
    status: "paused",
    runs: 567,
    lastRun: "5 days ago",
    successRate: 96.1,
    category: "Library",
    icon: FileText,
  },
  {
    id: "wf-7",
    name: "Exam Schedule Alert",
    description: "Remind students 48 hours before exams",
    trigger: "48 hours before exam",
    action: "Send push notification + calendar",
    status: "active",
    runs: 1200,
    lastRun: "12 hours ago",
    successRate: 99.9,
    category: "Exams",
    icon: Calendar,
  },
  {
    id: "wf-8",
    name: "Incident Escalation",
    description: "Escalate safety incidents to principal",
    trigger: "Safety incident reported",
    action: "Notify principal + log + call",
    status: "active",
    runs: 23,
    lastRun: "2 weeks ago",
    successRate: 100,
    category: "Safety",
    icon: Shield,
  },
];

const categories = [
  { name: "All", count: automationWorkflows.length },
  { name: "Attendance", count: 1 },
  { name: "Finance", count: 1 },
  { name: "Academics", count: 1 },
  { name: "Transport", count: 1 },
  { name: "Library", count: 1 },
  { name: "Safety", count: 1 },
];

const eventLog = [
  { event: "Attendance Alert triggered for Emma Wilson", time: "2 min ago", status: "success" },
  { event: "Fee Reminder sent to 14 parents", time: "6 hours ago", status: "success" },
  { event: "Bus Location Alert sent to 23 parents", time: "45 min ago", status: "success" },
  { event: "Exam Schedule Alert queued for 284 students", time: "12 hours ago", status: "pending" },
  { event: "Library Overdue Notice skipped (paused)", time: "5 days ago", status: "skipped" },
];

export default function AutomationHubPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");
  const [toggleStates, setToggleStates] = useState<Record<string, boolean>>(
    Object.fromEntries(automationWorkflows.map((wf) => [wf.id, wf.status === "active"]))
  );

  const toggleWorkflow = (id: string) => {
    setToggleStates((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredWorkflows = activeCategory === "All"
    ? automationWorkflows
    : automationWorkflows.filter((wf) => wf.category === activeCategory);

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/automation-hub" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Automation Hub"
          subtitle="Event-driven AI automations that work while you sleep"
          actions={
            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-fin-orange text-white rounded-lg text-xs font-medium">
              <Plus className="h-3.5 w-3.5" />
              New Workflow
            </button>
          }
        />

        <div className="p-6">
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {[
              { label: "Active Workflows", value: "7", icon: Zap, color: "text-fin-orange" },
              { label: "Total Runs (30d)", value: "6,320", icon: Play, color: "text-report-blue" },
              { label: "Avg Success Rate", value: "99.0%", icon: CheckCircle, color: "text-semantic-success" },
              { label: "Time Saved", value: "127 hrs", icon: Clock, color: "text-purple-500" },
            ].map((stat) => (
              <div key={stat.label} className="bg-surface rounded-xl p-5 border border-hairline">
                <stat.icon className={`h-5 w-5 ${stat.color} mb-2`} />
                <div className="text-2xl font-semibold text-ink">{stat.value}</div>
                <div className="text-[10px] text-ink-muted">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Workflows */}
            <div className="lg:col-span-2 space-y-6">
              {/* Category filter */}
              <div className="flex items-center gap-2 overflow-x-auto pb-2">
                {categories.map((cat) => (
                  <button
                    key={cat.name}
                    onClick={() => setActiveCategory(cat.name)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs whitespace-nowrap transition-colors ${
                      activeCategory === cat.name
                        ? "bg-ink text-white font-medium"
                        : "bg-surface border border-hairline text-ink-muted hover:bg-canvas"
                    }`}
                  >
                    {cat.name}
                    <span className="text-[10px] opacity-60">({cat.count})</span>
                  </button>
                ))}
              </div>

              {/* Workflow cards */}
              <div className="space-y-3">
                {filteredWorkflows.map((wf) => (
                  <motion.div
                    key={wf.id}
                    layout
                    className="bg-surface rounded-xl border border-hairline p-5 hover:shadow-sm transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-fin-orange/10 flex items-center justify-center">
                          <wf.icon className="h-5 w-5 text-fin-orange" />
                        </div>
                        <div>
                          <h4 className="font-medium text-ink text-sm">{wf.name}</h4>
                          <p className="text-xs text-ink-muted">{wf.description}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => toggleWorkflow(wf.id)}
                        className="flex-shrink-0"
                      >
                        {toggleStates[wf.id] ? (
                          <ToggleRight className="h-7 w-7 text-semantic-success" />
                        ) : (
                          <ToggleLeft className="h-7 w-7 text-ink-tertiary" />
                        )}
                      </button>
                    </div>

                    <div className="grid grid-cols-3 gap-3 mb-3">
                      <div className="bg-canvas rounded-lg p-2.5">
                        <div className="text-[10px] text-ink-muted mb-1">Trigger</div>
                        <div className="text-xs text-ink font-medium">{wf.trigger}</div>
                      </div>
                      <div className="bg-canvas rounded-lg p-2.5">
                        <div className="text-[10px] text-ink-muted mb-1">Action</div>
                        <div className="text-xs text-ink font-medium">{wf.action}</div>
                      </div>
                      <div className="bg-canvas rounded-lg p-2.5">
                        <div className="text-[10px] text-ink-muted mb-1">Performance</div>
                        <div className="text-xs font-medium text-ink">{wf.runs} runs</div>
                        <div className="text-[10px] text-semantic-success">{wf.successRate}% success</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-ink-muted">Last run: {wf.lastRun}</span>
                      <div className="flex items-center gap-1.5">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                          toggleStates[wf.id] ? "bg-semantic-success/10 text-semantic-success" : "bg-ink-tertiary/10 text-ink-tertiary"
                        }`}>
                          {toggleStates[wf.id] ? "Active" : "Paused"}
                        </span>
                        <button className="p-1.5 rounded-md hover:bg-canvas text-ink-muted">
                          <Settings className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right sidebar */}
            <div className="space-y-6">
              {/* Event log */}
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-medium text-ink">Event Log</h3>
                  <div className="flex items-center gap-1.5 text-[10px] text-ink-muted">
                    <div className="w-1.5 h-1.5 rounded-full bg-semantic-success animate-pulse" />
                    Live
                  </div>
                </div>
                <div className="space-y-2">
                  {eventLog.map((log, i) => (
                    <div key={i} className="p-3 bg-canvas rounded-lg">
                      <div className="flex items-start gap-2">
                        <div className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 ${
                          log.status === "success" ? "bg-semantic-success" :
                          log.status === "pending" ? "bg-report-yellow" : "bg-ink-tertiary"
                        }`} />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-ink leading-snug">{log.event}</p>
                          <span className="text-[10px] text-ink-muted">{log.time}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick templates */}
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4">Quick Templates</h3>
                <div className="space-y-2">
                  {[
                    { name: "Absence Notification", desc: "Alert parent on absence" },
                    { name: "Grade Alert", desc: "Notify when grade drops" },
                    { name: "Fee Overdue", desc: "Send payment reminder" },
                    { name: "Event RSVP", desc: "Collect event responses" },
                  ].map((tpl) => (
                    <button
                      key={tpl.name}
                      className="w-full p-3 bg-canvas rounded-lg text-left hover:bg-surface-2 transition-colors"
                    >
                      <div className="text-xs font-medium text-ink">{tpl.name}</div>
                      <div className="text-[10px] text-ink-muted">{tpl.desc}</div>
                    </button>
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
