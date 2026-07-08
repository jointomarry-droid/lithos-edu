"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  DashboardSidebar,
  DashboardHeader,
} from "@/components/layout/DashboardSidebar";
import {
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Brain,
  Target,
  Users,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  Sparkles,
  RefreshCw,
  Download,
  Filter,
  Eye,
} from "lucide-react";

const predictions = [
  {
    category: "Dropout Risk",
    icon: AlertTriangle,
    color: "semantic-error",
    total: 23,
    high: 8,
    medium: 15,
    trend: "down",
    change: "-12%",
    description: "Students identified with high probability of dropping out based on attendance, grades, and behavioral patterns.",
  },
  {
    category: "Performance Forecast",
    icon: TrendingUp,
    color: "semantic-success",
    total: 2847,
    high: 156,
    medium: 680,
    trend: "up",
    change: "+5.2%",
    description: "Predicted to improve academic performance next quarter based on current trajectory.",
  },
  {
    category: "Attendance Prediction",
    icon: Target,
    color: "report-blue",
    total: 94,
    high: 0,
    medium: 0,
    trend: "up",
    change: "+2.1%",
    description: "Expected attendance rate for next month based on seasonal patterns and current trends.",
  },
  {
    category: "Scholarship Eligibility",
    icon: CheckCircle,
    color: "report-green",
    total: 89,
    high: 0,
    medium: 0,
    trend: "up",
    change: "+8",
    description: "Students predicted to qualify for academic scholarships based on current performance.",
  },
];

const riskStudents = [
  { name: "Olivia Brown", grade: "10-B", risk: 87, factors: ["Attendance: 78%", "GPA: 3.2→2.8", "3 missing assignments"], avatar: "OB" },
  { name: "James Garcia", grade: "11-B", risk: 72, factors: ["Attendance: 82%", "GPA: 2.9→2.7", "Behavioral incident"], avatar: "JG" },
  { name: "Ava Wilson", grade: "9-A", risk: 65, factors: ["Attendance: 84%", "GPA: 3.0→2.8", "Parent not responding"], avatar: "AW" },
  { name: "Lucas Davis", grade: "12-B", risk: 58, factors: ["Attendance: 86%", "GPA: 2.6→2.5", "Missing homework"], avatar: "LD" },
  { name: "Ella Martinez", grade: "10-A", risk: 45, factors: ["Attendance: 88%", "GPA: 3.1→3.0", "Social withdrawal"], avatar: "EM" },
];

const performanceData = [
  { month: "Jan", actual: 72, predicted: 74 },
  { month: "Feb", actual: 75, predicted: 76 },
  { month: "Mar", actual: 73, predicted: 75 },
  { month: "Apr", actual: 78, predicted: 78 },
  { month: "May", actual: 80, predicted: 79 },
  { month: "Jun", actual: 82, predicted: 81 },
  { month: "Jul", actual: null, predicted: 83 },
  { month: "Aug", actual: null, predicted: 85 },
  { month: "Sep", actual: null, predicted: 86 },
  { month: "Oct", actual: null, predicted: 88 },
  { month: "Nov", actual: null, predicted: 89 },
  { month: "Dec", actual: null, predicted: 91 },
];

const gradePerformance = [
  { grade: "Grade 9", current: 82, predicted: 87, improvement: 5 },
  { grade: "Grade 10", current: 78, predicted: 84, improvement: 6 },
  { grade: "Grade 11", current: 85, predicted: 89, improvement: 4 },
  { grade: "Grade 12", current: 88, predicted: 92, improvement: 4 },
];

export default function PredictionsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState("quarter");

  const maxActual = Math.max(...performanceData.filter(d => d.actual !== null).map(d => d.actual!));
  const maxPredicted = Math.max(...performanceData.map(d => d.predicted));

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/predictions" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Predictions"
          subtitle="Machine learning-powered forecasting"
          actions={
            <button className="flex items-center gap-2 px-3 py-1.5 bg-fin-orange/10 text-fin-orange rounded-lg text-xs font-medium">
              <Sparkles className="h-3.5 w-3.5" />
              Refresh Predictions
            </button>
          }
        />

        <div className="p-6">
          {/* Prediction cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {predictions.map((pred) => {
              const ColorMap: Record<string, string> = {
                "semantic-error": "bg-semantic-error/10 text-semantic-error",
                "semantic-success": "bg-semantic-success/10 text-semantic-success",
                "report-blue": "bg-report-blue/10 text-report-blue",
                "report-green": "bg-report-green/10 text-report-green",
              };
              return (
                <div key={pred.category} className="bg-surface rounded-xl p-5 border border-hairline hover:border-ink/10 transition-colors">
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-10 h-10 rounded-lg ${ColorMap[pred.color]} flex items-center justify-center`}>
                      <pred.icon className="h-5 w-5" />
                    </div>
                    <div className={`flex items-center gap-1 text-xs font-medium ${
                      pred.trend === "up" ? "text-semantic-success" : "text-semantic-error"
                    }`}>
                      {pred.trend === "up" ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                      {pred.change}
                    </div>
                  </div>
                  <div className="text-3xl font-medium text-ink mb-1">{pred.total}{pred.category.includes("Rate") ? "%" : ""}</div>
                  <div className="text-xs text-ink-muted mb-2">{pred.category}</div>
                  <p className="text-[11px] text-ink-tertiary leading-relaxed">{pred.description}</p>
                </div>
              );
            })}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Performance forecast chart */}
            <div className="lg:col-span-2 bg-surface rounded-xl border border-hairline p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-medium text-ink">Performance Forecast</h3>
                  <p className="text-xs text-ink-muted mt-1">Actual vs AI-predicted student performance</p>
                </div>
                <div className="flex items-center gap-2">
                  {["month", "quarter", "year"].map((period) => (
                    <button
                      key={period}
                      onClick={() => setSelectedPeriod(period)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors ${
                        selectedPeriod === period ? "bg-ink text-white" : "text-ink-muted hover:bg-canvas"
                      }`}
                    >
                      {period}
                    </button>
                  ))}
                </div>
              </div>

              {/* Chart */}
              <div className="relative h-64">
                <div className="absolute inset-0 flex items-end gap-2">
                  {performanceData.map((d, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1 relative">
                      <div className="w-full flex flex-col items-center" style={{ height: "200px" }}>
                        {/* Predicted bar */}
                        <div className="absolute bottom-0 w-full flex justify-center">
                          <div
                            className="w-full max-w-[24px] rounded-t-sm"
                            style={{
                              height: `${(d.predicted / 100) * 200}px`,
                              backgroundColor: "var(--color-fin-orange)",
                              opacity: 0.2,
                            }}
                          />
                        </div>
                        {/* Actual bar */}
                        {d.actual && (
                          <div className="absolute bottom-0 w-full flex justify-center">
                            <div
                              className="w-full max-w-[24px] rounded-t-md"
                              style={{
                                height: `${(d.actual / 100) * 200}px`,
                                backgroundColor: "var(--color-ink)",
                              }}
                            />
                          </div>
                        )}
                      </div>
                      <span className="text-[10px] text-ink-tertiary">{d.month}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Legend */}
              <div className="flex items-center justify-center gap-6 mt-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-sm bg-ink" />
                  <span className="text-xs text-ink-muted">Actual</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-sm bg-fin-orange/30" />
                  <span className="text-xs text-ink-muted">AI Predicted</span>
                </div>
              </div>
            </div>

            {/* At-risk students */}
            <div className="bg-surface rounded-xl border border-hairline">
              <div className="px-5 py-4 border-b border-hairline flex items-center justify-between">
                <h3 className="font-medium text-ink">At-Risk Students</h3>
                <span className="text-xs text-semantic-error font-medium">8 High Risk</span>
              </div>
              <div className="divide-y divide-hairline/50">
                {riskStudents.map((student) => (
                  <div key={student.name} className="px-5 py-3 hover:bg-canvas/50 transition-colors">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 rounded-full bg-semantic-error/10 flex items-center justify-center text-xs font-medium text-semantic-error">
                        {student.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-ink">{student.name}</div>
                        <div className="text-xs text-ink-muted">{student.grade}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-semantic-error">{student.risk}%</div>
                        <div className="text-[10px] text-ink-muted">risk</div>
                      </div>
                    </div>
                    {/* Risk bar */}
                    <div className="w-full h-1.5 bg-canvas rounded-full mb-2">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${student.risk}%`,
                          backgroundColor: student.risk > 70 ? "var(--color-semantic-error)" : student.risk > 50 ? "var(--color-fin-orange)" : "var(--color-report-blue)",
                        }}
                      />
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {student.factors.map((factor, i) => (
                        <span key={i} className="text-[10px] text-ink-tertiary bg-canvas px-1.5 py-0.5 rounded">
                          {factor}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="px-5 py-3 border-t border-hairline">
                <button className="w-full text-xs text-fin-orange hover:underline font-medium">
                  View All At-Risk Students
                </button>
              </div>
            </div>
          </div>

          {/* Grade performance */}
          <div className="mt-6 bg-surface rounded-xl border border-hairline p-6">
            <h3 className="font-medium text-ink mb-6">Grade-Level Performance Predictions</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {gradePerformance.map((grade) => (
                <div key={grade.grade} className="bg-canvas rounded-xl p-4">
                  <div className="text-sm font-medium text-ink mb-3">{grade.grade}</div>
                  <div className="flex items-end gap-3 mb-3">
                    <div className="flex-1">
                      <div className="text-[10px] text-ink-muted mb-1">Current</div>
                      <div className="text-xl font-medium text-ink">{grade.current}%</div>
                    </div>
                    <div className="flex-1">
                      <div className="text-[10px] text-ink-muted mb-1">Predicted</div>
                      <div className="text-xl font-medium text-fin-orange">{grade.predicted}%</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-semantic-success font-medium">
                    <TrendingUp className="h-3 w-3" />
                    +{grade.improvement}% improvement
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
