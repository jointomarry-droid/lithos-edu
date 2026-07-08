"use client";

import { useState } from "react";
import Link from "next/link";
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
  Brain,
  FileText,
  MessageSquare,
  Plus,
  Filter,
  Download,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

const sidebarItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: Users, label: "Students", href: "/dashboard/students", active: true },
  { icon: BookOpen, label: "Teachers", href: "/dashboard/teachers" },
  { icon: Calendar, label: "Attendance", href: "/dashboard/attendance" },
  { icon: DollarSign, label: "Finance", href: "/dashboard/finance" },
  { icon: BarChart3, label: "Analytics", href: "/dashboard/analytics" },
  { icon: Brain, label: "AI Insights", href: "/ai-deep-thought", accent: true },
  { icon: MessageSquare, label: "Messages", href: "/dashboard/messages" },
  { icon: FileText, label: "Reports", href: "/dashboard/reports" },
  { icon: Settings, label: "Settings", href: "/dashboard/settings" },
];

const students = [
  { id: "STU-001", name: "Emma Wilson", grade: "10-A", gpa: 3.9, attendance: 96, status: "excellent", trend: "up" },
  { id: "STU-002", name: "Liam Johnson", grade: "10-A", gpa: 3.7, attendance: 94, status: "good", trend: "up" },
  { id: "STU-003", name: "Olivia Brown", grade: "10-B", gpa: 3.2, attendance: 78, status: "at-risk", trend: "down" },
  { id: "STU-004", name: "Noah Davis", grade: "11-A", gpa: 3.8, attendance: 98, status: "excellent", trend: "up" },
  { id: "STU-005", name: "Sophia Miller", grade: "11-A", gpa: 3.5, attendance: 91, status: "good", trend: "stable" },
  { id: "STU-006", name: "James Garcia", grade: "11-B", gpa: 2.9, attendance: 82, status: "at-risk", trend: "down" },
  { id: "STU-007", name: "Isabella Martinez", grade: "12-A", gpa: 4.0, attendance: 99, status: "excellent", trend: "up" },
  { id: "STU-008", name: "William Anderson", grade: "12-A", gpa: 3.6, attendance: 89, status: "good", trend: "stable" },
  { id: "STU-009", name: "Mia Thomas", grade: "12-B", gpa: 3.1, attendance: 85, status: "average", trend: "up" },
  { id: "STU-010", name: "Benjamin Taylor", grade: "9-A", gpa: 3.4, attendance: 92, status: "good", trend: "up" },
];

const statusColors: Record<string, string> = {
  "excellent": "bg-semantic-success/10 text-semantic-success",
  "good": "bg-report-blue/10 text-report-blue",
  "average": "bg-fin-orange/10 text-fin-orange",
  "at-risk": "bg-semantic-error/10 text-semantic-error",
};

export default function StudentsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-canvas flex">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 bg-surface border-r border-hairline transition-all duration-300 ${sidebarOpen ? "w-64" : "w-[72px]"}`}>
        <div className="h-16 flex items-center px-4 border-b border-hairline">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-ink flex items-center justify-center flex-shrink-0">
              <GraduationCap className="h-5 w-5 text-white" />
            </div>
            {sidebarOpen && <span className="text-lg font-medium tracking-tight text-ink">Lithos</span>}
          </Link>
        </div>
        <nav className="p-3 space-y-1">
          {sidebarItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                item.active ? "bg-ink text-white" : item.accent ? "text-fin-orange hover:bg-fin-orange/10" : "text-ink-muted hover:text-ink hover:bg-canvas"
              }`}
            >
              <item.icon className="h-5 w-5 flex-shrink-0" />
              {sidebarOpen && <span>{item.label}</span>}
            </Link>
          ))}
        </nav>
      </aside>

      {/* Main */}
      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <header className="h-16 bg-surface border-b border-hairline flex items-center justify-between px-6 sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 rounded-lg hover:bg-canvas transition-colors text-ink-muted">
              <LayoutDashboard className="h-5 w-5" />
            </button>
            <h1 className="text-lg font-medium text-ink">Students</h1>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 rounded-lg hover:bg-canvas transition-colors text-ink-muted">
              <Bell className="h-5 w-5" />
            </button>
            <div className="w-9 h-9 rounded-full bg-ink flex items-center justify-center text-white text-sm font-medium">AD</div>
          </div>
        </header>

        <div className="p-6">
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {[
              { label: "Total Students", value: "2,847", change: "+12%", up: true },
              { label: "Average GPA", value: "3.52", change: "+0.3", up: true },
              { label: "Attendance Rate", value: "94.2%", change: "+2.1%", up: true },
              { label: "At-Risk", value: "23", change: "-12%", up: false },
            ].map((stat) => (
              <div key={stat.label} className="bg-surface rounded-xl p-4 border border-hairline">
                <div className="text-xs text-ink-muted mb-1">{stat.label}</div>
                <div className="flex items-end justify-between">
                  <div className="text-2xl font-medium text-ink">{stat.value}</div>
                  <div className={`flex items-center gap-1 text-xs font-medium ${stat.up ? "text-semantic-success" : "text-semantic-error"}`}>
                    {stat.up ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                    {stat.change}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Table */}
          <div className="bg-surface rounded-xl border border-hairline">
            <div className="px-5 py-4 border-b border-hairline flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-tertiary" />
                  <input
                    type="text"
                    placeholder="Search students..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-2 bg-canvas border border-hairline rounded-lg text-sm w-64 focus:outline-none focus:border-ink/20 transition-colors"
                  />
                </div>
                <button className="flex items-center gap-2 px-3 py-2 bg-canvas border border-hairline rounded-lg text-sm text-ink-muted hover:text-ink transition-colors">
                  <Filter className="h-4 w-4" />
                  Filter
                </button>
              </div>
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-2 px-3 py-2 bg-canvas border border-hairline rounded-lg text-sm text-ink-muted hover:text-ink transition-colors">
                  <Download className="h-4 w-4" />
                  Export
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-ink text-white rounded-lg text-sm font-medium hover:bg-ink/90 transition-colors">
                  <Plus className="h-4 w-4" />
                  Add Student
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-hairline">
                    <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Student</th>
                    <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">ID</th>
                    <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Grade</th>
                    <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">GPA</th>
                    <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Attendance</th>
                    <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Status</th>
                    <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">AI Risk</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.map((student) => (
                    <tr key={student.id} className="border-b border-hairline/50 hover:bg-canvas/50 transition-colors cursor-pointer">
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-canvas flex items-center justify-center text-xs font-medium text-ink-muted">
                            {student.name.split(" ").map(n => n[0]).join("")}
                          </div>
                          <span className="text-sm font-medium text-ink">{student.name}</span>
                        </div>
                      </td>
                      <td className="px-5 py-3 text-sm text-ink-muted font-mono">{student.id}</td>
                      <td className="px-5 py-3 text-sm text-ink-muted">{student.grade}</td>
                      <td className="px-5 py-3 text-sm font-medium text-ink">{student.gpa.toFixed(1)}</td>
                      <td className="px-5 py-3 text-sm text-ink-muted">{student.attendance}%</td>
                      <td className="px-5 py-3">
                        <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium capitalize ${statusColors[student.status]}`}>
                          {student.status.replace("-", " ")}
                        </span>
                      </td>
                      <td className="px-5 py-3">
                        {student.trend === "down" ? (
                          <span className="text-xs text-semantic-error font-medium flex items-center gap-1">
                            <Brain className="h-3 w-3" />
                            High Risk
                          </span>
                        ) : student.trend === "up" ? (
                          <span className="text-xs text-semantic-success font-medium">Low Risk</span>
                        ) : (
                          <span className="text-xs text-ink-tertiary">Stable</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="px-5 py-3 border-t border-hairline flex items-center justify-between">
              <p className="text-xs text-ink-muted">Showing {filteredStudents.length} of {students.length} students</p>
              <div className="flex items-center gap-1">
                <button className="p-1.5 rounded-md hover:bg-canvas transition-colors text-ink-muted">
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button className="w-8 h-8 rounded-md bg-ink text-white text-xs font-medium">1</button>
                <button className="w-8 h-8 rounded-md hover:bg-canvas text-ink-muted text-xs font-medium">2</button>
                <button className="w-8 h-8 rounded-md hover:bg-canvas text-ink-muted text-xs font-medium">3</button>
                <button className="p-1.5 rounded-md hover:bg-canvas transition-colors text-ink-muted">
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
