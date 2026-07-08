"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  DashboardSidebar,
  DashboardHeader,
} from "@/components/layout/DashboardSidebar";
import {
  GitMerge,
  Play,
  Pause,
  RotateCcw,
  Download,
  Settings,
  Plus,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  GraduationCap,
  BarChart3,
  Clock,
  Zap,
  ChevronDown,
  Sliders,
  RefreshCw,
  AlertTriangle,
  CheckCircle,
  Target,
} from "lucide-react";

const scenarios = [
  {
    id: 1,
    name: "Enrollment Growth (+20%)",
    status: "completed",
    description: "What if enrollment increases by 20% next year?",
    results: {
      revenue: "+$340,000",
      staffing: "+12 teachers needed",
      capacity: "85% utilization",
      impact: "positive",
    },
    variables: { enrollment: 3416, fees: 17920, teachers: 72 },
  },
  {
    id: 2,
    name: "Fee Reduction (-10%)",
    status: "completed",
    description: "Impact of 10% fee reduction on school operations",
    results: {
      revenue: "-$179,200",
      staffing: "No change",
      capacity: "Same",
      impact: "negative",
    },
    variables: { enrollment: 2847, fees: 1613, teachers: 60 },
  },
  {
    id: 3,
    name: "New Campus Opening",
    status: "completed",
    description: "Simulation of opening a second campus with 500 students",
    results: {
      revenue: "+$896,000",
      staffing: "+25 teachers needed",
      capacity: "60% utilization",
      impact: "positive",
    },
    variables: { enrollment: 3347, fees: 1792, teachers: 85 },
  },
  {
    id: 4,
    name: "Teacher Salary Increase (+15%)",
    status: "running",
    description: "Impact of 15% salary increase on budget and retention",
    results: { revenue: "Calculating...", staffing: "Calculating...", capacity: "Calculating...", impact: "pending" },
    variables: { enrollment: 2847, fees: 1792, teachers: 60 },
  },
];

const sliders = [
  { label: "Student Enrollment", min: 2000, max: 5000, value: 2847, step: 50, unit: "students", icon: Users },
  { label: "Annual Fee", min: 10000, max: 30000, value: 17920, step: 100, unit: "$", icon: DollarSign },
  { label: "Teaching Staff", min: 40, max: 120, value: 60, step: 1, unit: "teachers", icon: GraduationCap },
  { label: "Operating Budget", min: 1000000, max: 5000000, value: 2500000, step: 50000, unit: "$", icon: BarChart3 },
];

const forecastData = [
  { year: "2024", revenue: 2400000, costs: 1800000, students: 2500 },
  { year: "2025", revenue: 2800000, costs: 2000000, students: 2847 },
  { year: "2026", revenue: 3200000, costs: 2200000, students: 3200, predicted: true },
  { year: "2027", revenue: 3700000, costs: 2500000, students: 3600, predicted: true },
  { year: "2028", revenue: 4200000, costs: 2800000, students: 4100, predicted: true },
];

export default function SimulationPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedScenario, setSelectedScenario] = useState<number | null>(1);
  const [sliderValues, setSliderValues] = useState({
    enrollment: 2847,
    fees: 17920,
    teachers: 60,
    budget: 2500000,
  });

  const updateSlider = (key: string, value: number) => {
    setSliderValues((prev) => ({ ...prev, [key]: value }));
  };

  const maxRevenue = Math.max(...forecastData.map((d) => d.revenue));

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/simulation" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Simulation Engine"
          subtitle="What-if scenario planning and financial forecasting"
          actions={
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-canvas border border-hairline rounded-lg text-xs text-ink-muted">
                <Download className="h-3.5 w-3.5" />
                Export
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-fin-orange text-white rounded-lg text-xs font-medium">
                <Plus className="h-3.5 w-3.5" />
                New Scenario
              </button>
            </div>
          }
        />

        <div className="p-6">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Left - Sliders */}
            <div className="space-y-6">
              {/* Variable sliders */}
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Sliders className="h-4 w-4 text-fin-orange" />
                  <h3 className="font-medium text-ink">Simulation Variables</h3>
                </div>
                <div className="space-y-5">
                  {sliders.map((slider) => (
                    <div key={slider.label}>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <slider.icon className="h-3.5 w-3.5 text-ink-muted" />
                          <span className="text-xs text-ink-muted">{slider.label}</span>
                        </div>
                        <span className="text-sm font-medium text-ink">
                          {slider.unit === "$" ? `$${sliderValues[slider.label === "Annual Fee" ? "fees" : slider.label === "Operating Budget" ? "budget" : "enrollment"].toLocaleString()}` : sliderValues[slider.label === "Student Enrollment" ? "enrollment" : slider.label === "Teaching Staff" ? "teachers" : "enrollment"].toLocaleString()} {slider.unit !== "$" ? slider.unit : ""}
                        </span>
                      </div>
                      <input
                        type="range"
                        min={slider.min}
                        max={slider.max}
                        step={slider.step}
                        value={sliderValues[slider.label === "Student Enrollment" ? "enrollment" : slider.label === "Annual Fee" ? "fees" : slider.label === "Teaching Staff" ? "teachers" : "budget"]}
                        onChange={(e) => {
                          const key = slider.label === "Student Enrollment" ? "enrollment" : slider.label === "Annual Fee" ? "fees" : slider.label === "Teaching Staff" ? "teachers" : "budget";
                          updateSlider(key, parseInt(e.target.value));
                        }}
                        className="w-full h-1.5 bg-canvas rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-fin-orange [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:shadow-md"
                      />
                      <div className="flex justify-between text-[10px] text-ink-tertiary mt-1">
                        <span>{slider.unit === "$" ? `$${slider.min.toLocaleString()}` : slider.min.toLocaleString()}</span>
                        <span>{slider.unit === "$" ? `$${slider.max.toLocaleString()}` : slider.max.toLocaleString()}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="w-full mt-4 flex items-center justify-center gap-2 py-2.5 bg-fin-orange hover:bg-fin-orange-dark text-white text-sm font-medium rounded-lg transition-colors">
                  <Zap className="h-4 w-4" />
                  Run Simulation
                </button>
              </div>

              {/* Saved scenarios */}
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4">Saved Scenarios</h3>
                <div className="space-y-2">
                  {scenarios.map((scenario) => (
                    <button
                      key={scenario.id}
                      onClick={() => setSelectedScenario(scenario.id)}
                      className={`w-full text-left p-3 rounded-lg transition-colors ${
                        selectedScenario === scenario.id ? "bg-fin-orange/10 border border-fin-orange/30" : "bg-canvas hover:bg-surface-2 border border-transparent"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-medium text-ink">{scenario.name}</span>
                        <div className={`w-1.5 h-1.5 rounded-full ${
                          scenario.status === "completed" ? "bg-semantic-success" : "bg-fin-orange animate-pulse"
                        }`} />
                      </div>
                      <p className="text-[10px] text-ink-muted">{scenario.description}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right - Results */}
            <div className="lg:col-span-2 space-y-6">
              {/* Scenario results */}
              {selectedScenario && (
                <div className="bg-surface rounded-xl border border-hairline p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="font-medium text-ink">{scenarios.find((s) => s.id === selectedScenario)?.name}</h3>
                      <p className="text-xs text-ink-muted mt-1">{scenarios.find((s) => s.id === selectedScenario)?.description}</p>
                    </div>
                    <span className={`px-2.5 py-1 rounded text-xs font-medium ${
                      scenarios.find((s) => s.id === selectedScenario)?.status === "completed"
                        ? "bg-semantic-success/10 text-semantic-success"
                        : "bg-fin-orange/10 text-fin-orange"
                    }`}>
                      {scenarios.find((s) => s.id === selectedScenario)?.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                      { label: "Revenue Impact", value: scenarios.find((s) => s.id === selectedScenario)?.results.revenue, icon: DollarSign, color: scenarios.find((s) => s.id === selectedScenario)?.results.impact === "positive" ? "text-semantic-success" : scenarios.find((s) => s.id === selectedScenario)?.results.impact === "negative" ? "text-semantic-error" : "text-ink" },
                      { label: "Staffing", value: scenarios.find((s) => s.id === selectedScenario)?.results.staffing, icon: Users, color: "text-ink" },
                      { label: "Capacity", value: scenarios.find((s) => s.id === selectedScenario)?.results.capacity, icon: Target, color: "text-ink" },
                      { label: "Overall Impact", value: scenarios.find((s) => s.id === selectedScenario)?.results.impact, icon: TrendingUp, color: scenarios.find((s) => s.id === selectedScenario)?.results.impact === "positive" ? "text-semantic-success" : scenarios.find((s) => s.id === selectedScenario)?.results.impact === "negative" ? "text-semantic-error" : "text-ink" },
                    ].map((result) => (
                      <div key={result.label} className="bg-canvas rounded-xl p-4">
                        <result.icon className={`h-5 w-5 ${result.color} mb-2`} />
                        <div className="text-xs text-ink-muted mb-1">{result.label}</div>
                        <div className={`text-sm font-medium capitalize ${result.color}`}>{result.value}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 5-year forecast chart */}
              <div className="bg-surface rounded-xl border border-hairline p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="font-medium text-ink">5-Year Financial Forecast</h3>
                    <p className="text-xs text-ink-muted mt-1">Revenue vs Costs projection based on current trends</p>
                  </div>
                </div>
                <div className="flex items-end gap-4 h-48">
                  {forecastData.map((year, i) => (
                    <div key={year.year} className="flex-1 flex flex-col items-center">
                      <div className="w-full flex gap-1 justify-center" style={{ height: "160px" }}>
                        <div
                          className="w-5 rounded-t-md bg-fin-orange"
                          style={{ height: `${(year.revenue / maxRevenue) * 160}px`, opacity: year.predicted ? 0.4 : 1 }}
                        />
                        <div
                          className="w-5 rounded-t-md bg-ink"
                          style={{ height: `${(year.costs / maxRevenue) * 160}px`, opacity: year.predicted ? 0.4 : 1 }}
                        />
                      </div>
                      <div className="text-[10px] text-ink-muted mt-2">{year.year}</div>
                      {year.predicted && <span className="text-[8px] text-fin-orange">predicted</span>}
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-center gap-6 mt-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-sm bg-fin-orange" />
                    <span className="text-xs text-ink-muted">Revenue</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-sm bg-ink" />
                    <span className="text-xs text-ink-muted">Costs</span>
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
