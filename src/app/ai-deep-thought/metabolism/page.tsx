"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  DashboardSidebar,
  DashboardHeader,
} from "@/components/layout/DashboardSidebar";
import {
  Zap,
  DollarSign,
  Gauge,
  PieChart,
  Trash2,
  Ratio,
  Leaf,
  Lightbulb,
  RefreshCw,
  Download,
  TrendingDown,
  Activity,
  BarChart3,
  Filter,
  Target,
  ArrowDown,
  CheckCircle,
} from "lucide-react";

const energyHistory = [
  { hour: "00:00", kwh: 120 },
  { hour: "04:00", kwh: 85 },
  { hour: "08:00", kwh: 210 },
  { hour: "12:00", kwh: 340 },
  { hour: "16:00", kwh: 290 },
  { hour: "20:00", kwh: 180 },
];

const costBreakdown = [
  { category: "API Calls", amount: 520, percent: 42, icon: Zap, color: "bg-semantic-success" },
  { category: "Compute", amount: 380, percent: 30, icon: Gauge, color: "bg-report-blue" },
  { category: "Storage", amount: 210, percent: 17, icon: PieChart, color: "bg-fin-purple" },
  { category: "Bandwidth", amount: 137, percent: 11, icon: Activity, color: "bg-fin-orange" },
];

const wasteDetections = [
  { id: 1, description: "Redundant model inference on cached queries", saved: "$47/mo", severity: "high", eliminated: true },
  { id: 2, description: "Over-provisioned GPU allocation during off-peak", saved: "$89/mo", severity: "high", eliminated: true },
  { id: 3, description: "Duplicate embedding generation for same documents", saved: "$23/mo", severity: "medium", eliminated: true },
  { id: 4, description: "Unoptimized batch processing scheduling", saved: "$34/mo", severity: "medium", eliminated: false },
  { id: 5, description: "Excessive logging in production pipelines", saved: "$12/mo", severity: "low", eliminated: false },
];

const optimizations = [
  { title: "Implement query result caching", savings: "$120/mo", confidence: 92, effort: "Low" },
  { title: "Right-size GPU instances by time-of-day", savings: "$89/mo", confidence: 88, effort: "Medium" },
  { title: "Consolidate redundant embedding pipelines", savings: "$45/mo", confidence: 95, effort: "Low" },
  { title: "Archive cold data to cheaper storage tier", savings: "$67/mo", confidence: 84, effort: "Medium" },
  { title: "Batch API calls with request coalescing", savings: "$34/mo", confidence: 79, effort: "High" },
];

const resourceAllocation = [
  { feature: "Student Analytics", energy: 34, cost: 180, efficiency: 91 },
  { feature: "Predictive Modeling", energy: 28, cost: 150, efficiency: 87 },
  { feature: "NLP Processing", energy: 18, cost: 95, efficiency: 82 },
  { feature: "Image Recognition", energy: 12, cost: 65, efficiency: 78 },
  { feature: "Report Generation", energy: 8, cost: 42, efficiency: 94 },
];

const stats = [
  { label: "Total Energy", value: "2,847 kWh", icon: Zap, color: "bg-semantic-success/10 text-semantic-success" },
  { label: "Cost This Month", value: "$1,247", icon: DollarSign, color: "bg-report-blue/10 text-report-blue" },
  { label: "Efficiency Score", value: "87.3/100", icon: Gauge, color: "bg-fin-purple/10 text-fin-purple" },
  { label: "Waste Eliminated", value: "23%", icon: Trash2, color: "bg-fin-orange/10 text-fin-orange" },
  { label: "Carbon Offset", value: "12 kg", icon: Leaf, color: "bg-semantic-success/10 text-semantic-success" },
  { label: "Cost Savings", value: "$342", icon: TrendingDown, color: "bg-semantic-success/10 text-semantic-success" },
];

export default function MetabolismPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");

  const maxKwh = Math.max(...energyHistory.map((d) => d.kwh));

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/metabolism" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Metabolism"
          subtitle="Resource efficiency & cost optimization dashboard"
          actions={
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-canvas border border-hairline rounded-lg text-xs text-ink-muted">
                <Download className="h-3.5 w-3.5" />
                Export
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-semantic-success text-white rounded-lg text-xs font-medium">
                <Zap className="h-3.5 w-3.5" />
                Optimize Now
              </button>
            </div>
          }
        />

        <div className="p-6">
          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-surface rounded-xl p-4 border border-hairline">
                <div className={`w-9 h-9 rounded-lg ${stat.color} flex items-center justify-center mb-2`}>
                  <stat.icon className="h-4 w-4" />
                </div>
                <div className="text-xl font-medium text-ink">{stat.value}</div>
                <div className="text-[10px] text-ink-muted mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-1 bg-surface rounded-xl border border-hairline p-1 mb-6 w-fit">
            {[
              { id: "overview", label: "Overview" },
              { id: "costs", label: "Cost Breakdown" },
              { id: "waste", label: "Waste Detection" },
              { id: "optimize", label: "Optimizations" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors ${
                  activeTab === tab.id ? "bg-semantic-success text-white" : "text-ink-muted hover:text-ink"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Overview Tab */}
          {activeTab === "overview" && (
            <div className="grid lg:grid-cols-3 gap-6 mb-6">
              {/* Energy Usage Chart */}
              <div className="lg:col-span-2 bg-surface rounded-xl border border-hairline p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="font-medium text-ink">Computational Energy Usage</h3>
                    <p className="text-xs text-ink-muted mt-1">Energy consumption over time (kWh)</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-semantic-success animate-pulse" />
                    <span className="text-xs text-semantic-success font-medium">Optimized</span>
                  </div>
                </div>
                <div className="flex items-end gap-3 h-44">
                  {energyHistory.map((d) => (
                    <div key={d.hour} className="flex-1 flex flex-col items-center">
                      <div className="w-full bg-semantic-success/20 rounded-t-md relative" style={{ height: "140px" }}>
                        <motion.div
                          className="absolute bottom-0 w-full rounded-t-md bg-semantic-success"
                          initial={{ height: 0 }}
                          animate={{ height: `${(d.kwh / maxKwh) * 140}px` }}
                          transition={{ duration: 0.8, delay: 0.1 }}
                        />
                      </div>
                      <span className="text-[10px] text-ink-muted mt-2">{d.hour}</span>
                      <span className="text-[9px] text-ink-tertiary">{d.kwh}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Efficiency Gauge */}
              <div className="bg-surface rounded-xl border border-hairline p-6">
                <h3 className="font-medium text-ink mb-4">Efficiency Score</h3>
                <div className="relative flex items-center justify-center h-40">
                  <svg viewBox="0 0 200 200" className="w-40 h-40">
                    <circle cx="100" cy="100" r="80" fill="none" stroke="var(--color-canvas)" strokeWidth="16" />
                    <circle
                      cx="100" cy="100" r="80" fill="none"
                      stroke="var(--color-semantic-success)"
                      strokeWidth="16"
                      strokeLinecap="round"
                      strokeDasharray={`${87.3 * 5.02} ${502 - 87.3 * 5.02}`}
                      strokeDashoffset="125"
                      transform="rotate(-90 100 100)"
                    />
                  </svg>
                  <div className="absolute text-center">
                    <div className="text-3xl font-medium text-semantic-success">87.3</div>
                    <div className="text-[10px] text-ink-muted">/ 100</div>
                  </div>
                </div>
                <div className="mt-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-ink-muted">Output Quality</span>
                    <span className="text-xs font-medium text-ink">92%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-ink-muted">Resource Utilization</span>
                    <span className="text-xs font-medium text-ink">85%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-ink-muted">Token Efficiency</span>
                    <span className="text-xs font-medium text-ink">84%</span>
                  </div>
                </div>
              </div>

              {/* Performance/Token Ratio */}
              <div className="bg-surface rounded-xl border border-hairline p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Ratio className="h-4 w-4 text-semantic-success" />
                  <h3 className="font-medium text-ink">Performance/Token Ratio</h3>
                </div>
                <div className="space-y-3">
                  {[
                    { feature: "Student Analytics", ratio: "0.94", trend: "up" },
                    { feature: "Predictions", ratio: "0.87", trend: "up" },
                    { feature: "NLP Tasks", ratio: "0.82", trend: "stable" },
                    { feature: "Report Gen", ratio: "0.91", trend: "up" },
                  ].map((item) => (
                    <div key={item.feature} className="flex items-center justify-between p-2 bg-canvas rounded-lg">
                      <span className="text-xs text-ink">{item.feature}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-medium text-semantic-success">{item.ratio}</span>
                        <div className={`w-1.5 h-1.5 rounded-full ${item.trend === "up" ? "bg-semantic-success" : "bg-ink-muted"}`} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Carbon Footprint */}
              <div className="lg:col-span-2 bg-surface rounded-xl border border-hairline p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Leaf className="h-4 w-4 text-semantic-success" />
                  <h3 className="font-medium text-ink">Carbon Footprint</h3>
                </div>
                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div className="bg-canvas rounded-xl p-4 text-center">
                    <div className="text-2xl font-medium text-ink">47 kg</div>
                    <div className="text-[10px] text-ink-muted mt-1">Total CO2 Emitted</div>
                  </div>
                  <div className="bg-canvas rounded-xl p-4 text-center">
                    <div className="text-2xl font-medium text-semantic-success">12 kg</div>
                    <div className="text-[10px] text-ink-muted mt-1">Carbon Offset</div>
                  </div>
                  <div className="bg-canvas rounded-xl p-4 text-center">
                    <div className="text-2xl font-medium text-semantic-success">74%</div>
                    <div className="text-[10px] text-ink-muted mt-1">Green Energy</div>
                  </div>
                </div>
                <div className="w-full h-3 bg-canvas rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-semantic-success to-semantic-success/60"
                    initial={{ width: 0 }}
                    animate={{ width: "74%" }}
                    transition={{ duration: 1 }}
                  />
                </div>
                <div className="flex justify-between text-[10px] text-ink-muted mt-1">
                  <span>0%</span>
                  <span>Green Energy Mix</span>
                  <span>100%</span>
                </div>
              </div>
            </div>
          )}

          {/* Cost Breakdown Tab */}
          {activeTab === "costs" && (
            <div className="grid lg:grid-cols-2 gap-6">
              <div className="bg-surface rounded-xl border border-hairline p-6">
                <h3 className="font-medium text-ink mb-6">Monthly Cost Breakdown</h3>
                <div className="space-y-4">
                  {costBreakdown.map((item) => (
                    <div key={item.category}>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <item.icon className="h-4 w-4 text-ink-muted" />
                          <span className="text-sm font-medium text-ink">{item.category}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-medium text-ink">${item.amount}</span>
                          <span className="text-xs text-ink-muted">{item.percent}%</span>
                        </div>
                      </div>
                      <div className="w-full h-2 bg-canvas rounded-full overflow-hidden">
                        <motion.div
                          className={`h-full rounded-full ${item.color}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${item.percent}%` }}
                          transition={{ duration: 0.8 }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 pt-4 border-t border-hairline flex items-center justify-between">
                  <span className="text-sm font-medium text-ink">Total Monthly Cost</span>
                  <span className="text-lg font-medium text-ink">$1,247</span>
                </div>
              </div>

              <div className="bg-surface rounded-xl border border-hairline p-6">
                <h3 className="font-medium text-ink mb-6">Resource Allocation by Feature</h3>
                <div className="space-y-4">
                  {resourceAllocation.map((item) => (
                    <div key={item.feature} className="p-3 bg-canvas rounded-xl">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-ink">{item.feature}</span>
                        <span className={`text-xs font-medium ${item.efficiency >= 90 ? "text-semantic-success" : item.efficiency >= 80 ? "text-fin-orange" : "text-semantic-error"}`}>
                          {item.efficiency}% eff
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="text-[10px] text-ink-muted">
                          Energy: <span className="font-medium text-ink">{item.energy}%</span>
                        </div>
                        <div className="text-[10px] text-ink-muted">
                          Cost: <span className="font-medium text-ink">${item.cost}/mo</span>
                        </div>
                      </div>
                      <div className="w-full h-1.5 bg-surface rounded-full mt-2 overflow-hidden">
                        <motion.div
                          className={`h-full rounded-full ${item.efficiency >= 90 ? "bg-semantic-success" : item.efficiency >= 80 ? "bg-fin-orange" : "bg-semantic-error"}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${item.efficiency}%` }}
                          transition={{ duration: 0.8 }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Waste Detection Tab */}
          {activeTab === "waste" && (
            <div className="bg-surface rounded-xl border border-hairline">
              <div className="px-5 py-4 border-b border-hairline flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Trash2 className="h-5 w-5 text-fin-orange" />
                  <h3 className="font-medium text-ink">Waste Detection & Elimination</h3>
                </div>
                <span className="text-xs text-ink-muted">{wasteDetections.filter((w) => w.eliminated).length}/{wasteDetections.length} eliminated</span>
              </div>
              <div className="divide-y divide-hairline/50">
                {wasteDetections.map((waste) => (
                  <div key={waste.id} className="px-5 py-4 hover:bg-canvas/50 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                          waste.eliminated ? "bg-semantic-success/10" : "bg-fin-orange/10"
                        }`}>
                          {waste.eliminated ? (
                            <CheckCircle className="h-4 w-4 text-semantic-success" />
                          ) : (
                            <Trash2 className="h-4 w-4 text-fin-orange" />
                          )}
                        </div>
                        <div>
                          <p className="text-sm text-ink">{waste.description}</p>
                          <div className="flex items-center gap-3 mt-1">
                            <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${
                              waste.severity === "high" ? "bg-semantic-error/10 text-semantic-error" :
                              waste.severity === "medium" ? "bg-fin-orange/10 text-fin-orange" :
                              "bg-canvas text-ink-muted"
                            }`}>
                              {waste.severity}
                            </span>
                            <span className="text-[10px] text-semantic-success font-medium">Saved: {waste.saved}</span>
                          </div>
                        </div>
                      </div>
                      <div className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                        waste.eliminated ? "bg-semantic-success/10 text-semantic-success" : "bg-fin-orange/10 text-fin-orange"
                      }`}>
                        {waste.eliminated ? "Eliminated" : "Pending"}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Optimizations Tab */}
          {activeTab === "optimize" && (
            <div className="space-y-4">
              {optimizations.map((opt, i) => (
                <div key={i} className="bg-surface rounded-xl border border-hairline p-5 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-semantic-success/10 flex items-center justify-center">
                      <Lightbulb className="h-5 w-5 text-semantic-success" />
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-ink">{opt.title}</h4>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-xs text-semantic-success font-medium">Saves {opt.savings}</span>
                        <span className="text-[10px] text-ink-muted">Confidence: {opt.confidence}%</span>
                        <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${
                          opt.effort === "Low" ? "bg-semantic-success/10 text-semantic-success" :
                          opt.effort === "Medium" ? "bg-fin-orange/10 text-fin-orange" :
                          "bg-semantic-error/10 text-semantic-error"
                        }`}>
                          {opt.effort} effort
                        </span>
                      </div>
                    </div>
                  </div>
                  <button className="px-3 py-1.5 bg-semantic-success/10 text-semantic-success rounded-lg text-xs font-medium hover:bg-semantic-success/20 transition-colors">
                    Apply
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
