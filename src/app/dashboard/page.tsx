"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  GraduationCap,
  LayoutDashboard,
  Users,
  BookOpen,
  Calendar,
  DollarSign,
  BarChart3,
  Settings,
  Bell,
  Search,
  Sparkles,
  Brain,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  MessageSquare,
  FileText,
  TrendingDown,
} from "lucide-react";

const sidebarItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard", active: true },
  { icon: Users, label: "Students", href: "/dashboard/students" },
  { icon: BookOpen, label: "Teachers", href: "/dashboard/teachers" },
  { icon: Calendar, label: "Attendance", href: "/dashboard/attendance" },
  { icon: DollarSign, label: "Finance", href: "/dashboard/finance" },
  { icon: BarChart3, label: "Analytics", href: "/dashboard/analytics" },
  { icon: Brain, label: "AI Insights", href: "/ai-deep-thought", accent: true },
  { icon: MessageSquare, label: "Messages", href: "/dashboard/messages" },
  { icon: FileText, label: "Reports", href: "/dashboard/reports" },
  { icon: Settings, label: "Settings", href: "/dashboard/settings" },
];

const statsCards = [
  { label: "Total Students", value: "2,847", change: "+12%", up: true, icon: Users, color: "bg-report-blue/10 text-report-blue" },
  { label: "Attendance Today", value: "94.2%", change: "+2.1%", up: true, icon: CheckCircle, color: "bg-semantic-success/10 text-semantic-success" },
  { label: "Revenue (MTD)", value: "$124,500", change: "+8.3%", up: true, icon: DollarSign, color: "bg-fin-orange/10 text-fin-orange" },
  { label: "At-Risk Students", value: "23", change: "-12%", up: false, icon: AlertTriangle, color: "bg-semantic-error/10 text-semantic-error" },
];

const recentActivity = [
  { student: "Emma Wilson", action: "Submitted assignment", subject: "Mathematics", time: "2 min ago", avatar: "EW" },
  { student: "Liam Johnson", action: "Scored 95% on quiz", subject: "Physics", time: "15 min ago", avatar: "LJ" },
  { student: "Olivia Brown", action: "Absent today", subject: "N/A", time: "1 hour ago", avatar: "OB" },
  { student: "Noah Davis", action: "Fee payment received", subject: "$1,200", time: "2 hours ago", avatar: "ND" },
  { student: "Sophia Miller", action: "AI report generated", subject: "Quarterly", time: "3 hours ago", avatar: "SM" },
];

const aiInsights = [
  { type: "warning", title: "Dropout Risk Alert", description: "3 students identified with high dropout probability based on attendance and performance patterns.", action: "View Details" },
  { type: "success", title: "Performance Improvement", description: "Grade 10 class average improved by 8.5% this quarter after AI-recommended study plans.", action: "View Report" },
  { type: "info", title: "Timetable Optimization", description: "AI suggests rearranging Tuesday schedule to reduce teacher overlap and improve room utilization.", action: "Apply Changes" },
];

export default function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-canvas flex">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 bg-surface border-r border-hairline transition-all duration-300 ${
          sidebarOpen ? "w-64" : "w-[72px]"
        }`}
      >
        {/* Logo */}
        <div className="h-16 flex items-center px-4 border-b border-hairline">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-ink flex items-center justify-center flex-shrink-0">
              <GraduationCap className="h-5 w-5 text-white" />
            </div>
            {sidebarOpen && (
              <span className="text-lg font-medium tracking-tight text-ink">
                Lithos
              </span>
            )}
          </Link>
        </div>

        {/* Nav items */}
        <nav className="p-3 space-y-1">
          {sidebarItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                item.active
                  ? "bg-ink text-white"
                  : item.accent
                  ? "text-fin-orange hover:bg-fin-orange/10"
                  : "text-ink-muted hover:text-ink hover:bg-canvas"
              }`}
            >
              <item.icon className="h-5 w-5 flex-shrink-0" />
              {sidebarOpen && <span>{item.label}</span>}
            </Link>
          ))}
        </nav>
      </aside>

      {/* Main content */}
      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        {/* Top bar */}
        <header className="h-16 bg-surface border-b border-hairline flex items-center justify-between px-6 sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-lg hover:bg-canvas transition-colors text-ink-muted"
            >
              <LayoutDashboard className="h-5 w-5" />
            </button>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-tertiary" />
              <input
                type="text"
                placeholder="Search students, teachers, reports..."
                className="pl-10 pr-4 py-2 bg-canvas border border-hairline rounded-lg text-sm w-80 focus:outline-none focus:border-ink/20 transition-colors"
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/ai-deep-thought"
              className="flex items-center gap-2 px-3 py-2 bg-fin-orange/10 text-fin-orange rounded-lg text-sm font-medium hover:bg-fin-orange/20 transition-colors"
            >
              <Sparkles className="h-4 w-4" />
              AI Assistant
            </Link>
            <button className="relative p-2 rounded-lg hover:bg-canvas transition-colors text-ink-muted">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-fin-orange rounded-full" />
            </button>
            <div className="w-9 h-9 rounded-full bg-ink flex items-center justify-center text-white text-sm font-medium">
              AD
            </div>
          </div>
        </header>

        {/* Dashboard content */}
        <div className="p-6">
          {/* Welcome */}
          <div className="mb-8">
            <h1 className="text-2xl font-medium text-ink mb-1">
              Good morning, Admin
            </h1>
            <p className="text-sm text-ink-muted">
              Here&apos;s what&apos;s happening at your school today.
            </p>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {statsCards.map((stat) => (
              <div
                key={stat.label}
                className="bg-surface rounded-xl p-5 border border-hairline hover:border-ink/10 transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-10 h-10 rounded-lg ${stat.color} flex items-center justify-center`}>
                    <stat.icon className="h-5 w-5" />
                  </div>
                  <div className={`flex items-center gap-1 text-xs font-medium ${stat.up ? "text-semantic-success" : "text-semantic-error"}`}>
                    {stat.up ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                    {stat.change}
                  </div>
                </div>
                <div className="text-2xl font-medium text-ink mb-0.5">{stat.value}</div>
                <div className="text-xs text-ink-muted">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* AI Insights */}
            <div className="lg:col-span-2">
              <div className="bg-surface rounded-xl border border-hairline">
                <div className="px-5 py-4 border-b border-hairline flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Brain className="h-5 w-5 text-fin-orange" />
                    <h3 className="font-medium text-ink">AI Deep Thought Insights</h3>
                  </div>
                  <Link href="/ai-deep-thought" className="text-xs text-fin-orange hover:underline font-medium">
                    View All
                  </Link>
                </div>
                <div className="divide-y divide-hairline">
                  {aiInsights.map((insight, i) => (
                    <div key={i} className="px-5 py-4 hover:bg-canvas/50 transition-colors">
                      <div className="flex items-start gap-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                          insight.type === "warning" ? "bg-semantic-error/10" :
                          insight.type === "success" ? "bg-semantic-success/10" :
                          "bg-report-blue/10"
                        }`}>
                          {insight.type === "warning" ? <AlertTriangle className="h-4 w-4 text-semantic-error" /> :
                           insight.type === "success" ? <TrendingUp className="h-4 w-4 text-semantic-success" /> :
                           <Sparkles className="h-4 w-4 text-report-blue" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="text-sm font-medium text-ink">{insight.title}</h4>
                            <button className="text-xs text-fin-orange hover:underline font-medium flex items-center gap-1">
                              {insight.action}
                              <ArrowUpRight className="h-3 w-3" />
                            </button>
                          </div>
                          <p className="text-xs text-ink-muted leading-relaxed">{insight.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-surface rounded-xl border border-hairline">
              <div className="px-5 py-4 border-b border-hairline">
                <h3 className="font-medium text-ink">Recent Activity</h3>
              </div>
              <div className="divide-y divide-hairline">
                {recentActivity.map((activity, i) => (
                  <div key={i} className="px-5 py-3 hover:bg-canvas/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-canvas flex items-center justify-center text-xs font-medium text-ink-muted flex-shrink-0">
                        {activity.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-ink truncate">
                          {activity.student}
                        </div>
                        <div className="text-xs text-ink-muted truncate">
                          {activity.action} &middot; {activity.subject}
                        </div>
                      </div>
                      <div className="text-[10px] text-ink-tertiary flex items-center gap-1 flex-shrink-0">
                        <Clock className="h-3 w-3" />
                        {activity.time}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Performance Chart Placeholder */}
          <div className="mt-6 bg-surface rounded-xl border border-hairline p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-medium text-ink">Student Performance Overview</h3>
                <p className="text-xs text-ink-muted mt-1">AI-analyzed academic trends across all grades</p>
              </div>
              <div className="flex items-center gap-2">
                {["Week", "Month", "Quarter", "Year"].map((period, i) => (
                  <button
                    key={period}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      i === 1 ? "bg-ink text-white" : "text-ink-muted hover:bg-canvas"
                    }`}
                  >
                    {period}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-end gap-1.5 h-48">
              {[35, 45, 40, 55, 50, 65, 60, 75, 70, 85, 80, 92].map((height, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div
                    className="w-full rounded-t-md transition-all duration-500"
                    style={{
                      height: `${height}%`,
                      backgroundColor: i === 11 ? "var(--color-fin-orange)" : "var(--color-ink)",
                      opacity: i === 11 ? 1 : 0.12,
                    }}
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-3">
              <span className="text-[10px] text-ink-tertiary">Jan</span>
              <span className="text-[10px] text-ink-tertiary">Feb</span>
              <span className="text-[10px] text-ink-tertiary">Mar</span>
              <span className="text-[10px] text-ink-tertiary">Apr</span>
              <span className="text-[10px] text-ink-tertiary">May</span>
              <span className="text-[10px] text-ink-tertiary">Jun</span>
              <span className="text-[10px] text-ink-tertiary">Jul</span>
              <span className="text-[10px] text-ink-tertiary">Aug</span>
              <span className="text-[10px] text-ink-tertiary">Sep</span>
              <span className="text-[10px] text-ink-tertiary">Oct</span>
              <span className="text-[10px] text-ink-tertiary">Nov</span>
              <span className="text-[10px] text-ink-tertiary">Dec</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
