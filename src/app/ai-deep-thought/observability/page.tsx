"use client";

import { useState } from "react";
import {
  DashboardSidebar,
  DashboardHeader,
} from "@/components/layout/DashboardSidebar";
import {
  Activity,
  Clock,
  DollarSign,
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  TrendingDown,
  BarChart3,
  Zap,
  RefreshCw,
  Download,
  Filter,
  Eye,
  Server,
  Cpu,
  Database,
  Wifi,
} from "lucide-react";

const metrics = [
  { label: "Total Requests", value: "1.2M", change: "+18%", up: true, icon: Zap, color: "bg-fin-orange/10 text-fin-orange" },
  { label: "Avg Latency", value: "342ms", change: "-12%", up: false, icon: Clock, color: "bg-report-blue/10 text-report-blue" },
  { label: "Total Cost", value: "$4,280", change: "+8%", up: true, icon: DollarSign, color: "bg-report-green/10 text-report-green" },
  { label: "Error Rate", value: "0.03%", change: "-45%", up: false, icon: AlertTriangle, color: "bg-semantic-error/10 text-semantic-error" },
];

const providerStats = [
  { provider: "OpenAI", model: "GPT-4o", requests: 456789, tokens: "12.4M", cost: "$2,140", latency: "280ms", errorRate: "0.02%", status: "healthy" },
  { provider: "Anthropic", model: "Claude 3.5", requests: 234567, tokens: "8.2M", cost: "$1,230", latency: "310ms", errorRate: "0.01%", status: "healthy" },
  { provider: "Google", model: "Gemini Pro", requests: 123456, tokens: "4.1M", cost: "$520", latency: "290ms", errorRate: "0.04%", status: "healthy" },
  { provider: "Groq", model: "Llama 3", requests: 89012, tokens: "2.8M", cost: "$180", latency: "95ms", errorRate: "0.05%", status: "healthy" },
  { provider: "Ollama", model: "Mistral 7B", requests: 45678, tokens: "1.2M", cost: "$0", latency: "150ms", errorRate: "0.08%", status: "degraded" },
];

const hourlyTraffic = [
  { hour: "00", requests: 1200, errors: 2 },
  { hour: "01", requests: 800, errors: 1 },
  { hour: "02", requests: 400, errors: 0 },
  { hour: "03", requests: 300, errors: 0 },
  { hour: "04", requests: 250, errors: 0 },
  { hour: "05", requests: 400, errors: 1 },
  { hour: "06", requests: 1500, errors: 3 },
  { hour: "07", requests: 3200, errors: 5 },
  { hour: "08", requests: 5600, errors: 8 },
  { hour: "09", requests: 7800, errors: 12 },
  { hour: "10", requests: 8900, errors: 10 },
  { hour: "11", requests: 8200, errors: 9 },
  { hour: "12", requests: 6500, errors: 7 },
  { hour: "13", requests: 7200, errors: 8 },
  { hour: "14", requests: 8100, errors: 11 },
  { hour: "15", requests: 7600, errors: 9 },
  { hour: "16", requests: 5400, errors: 6 },
  { hour: "17", requests: 3800, errors: 4 },
  { hour: "18", requests: 2400, errors: 3 },
  { hour: "19", requests: 1800, errors: 2 },
  { hour: "20", requests: 1500, errors: 2 },
  { hour: "21", requests: 1300, errors: 1 },
  { hour: "22", requests: 1100, errors: 1 },
  { hour: "23", requests: 1000, errors: 1 },
];

const recentErrors = [
  { time: "10:23 AM", provider: "OpenAI", error: "Rate limit exceeded", status: "resolved", duration: "2s" },
  { time: "09:45 AM", provider: "Ollama", error: "Connection timeout", status: "resolved", duration: "5s" },
  { time: "09:12 AM", provider: "Google", error: "Invalid response format", status: "resolved", duration: "1s" },
  { time: "08:30 AM", provider: "OpenAI", error: "Token limit exceeded", status: "resolved", duration: "0s" },
  { time: "07:55 AM", provider: "Anthropic", error: "Request timeout", status: "resolved", duration: "8s" },
];

const costBreakdown = [
  { category: "AI Chat", cost: 1850, percentage: 43 },
  { category: "Report Generation", cost: 980, percentage: 23 },
  { category: "Predictions", cost: 720, percentage: 17 },
  { category: "Knowledge Base", cost: 450, percentage: 10 },
  { category: "Agents", cost: 280, percentage: 7 },
];

export default function ObservabilityPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [timeRange, setTimeRange] = useState("24h");

  const maxRequests = Math.max(...hourlyTraffic.map((h) => h.requests));

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/observability" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Observability"
          subtitle="Monitor AI performance, costs, and health"
          actions={
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 bg-canvas rounded-lg p-0.5">
                {["1h", "6h", "24h", "7d", "30d"].map((range) => (
                  <button
                    key={range}
                    onClick={() => setTimeRange(range)}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                      timeRange === range ? "bg-ink text-white" : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    {range}
                  </button>
                ))}
              </div>
              <button className="p-2 rounded-lg hover:bg-canvas text-ink-muted transition-colors">
                <RefreshCw className="h-4 w-4" />
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-canvas border border-hairline rounded-lg text-xs text-ink-muted hover:text-ink transition-colors">
                <Download className="h-3.5 w-3.5" />
                Export
              </button>
            </div>
          }
        />

        <div className="p-6">
          {/* Metrics row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {metrics.map((metric) => (
              <div key={metric.label} className="bg-surface rounded-xl p-5 border border-hairline">
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-10 h-10 rounded-lg ${metric.color} flex items-center justify-center`}>
                    <metric.icon className="h-5 w-5" />
                  </div>
                  <div className={`flex items-center gap-1 text-xs font-medium ${
                    metric.label === "Error Rate" || metric.label === "Avg Latency"
                      ? metric.up ? "text-semantic-error" : "text-semantic-success"
                      : metric.up ? "text-semantic-success" : "text-semantic-success"
                  }`}>
                    {metric.up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                    {metric.change}
                  </div>
                </div>
                <div className="text-2xl font-medium text-ink">{metric.value}</div>
                <div className="text-xs text-ink-muted mt-1">{metric.label}</div>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Traffic chart */}
            <div className="lg:col-span-2 bg-surface rounded-xl border border-hairline p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-medium text-ink">Request Traffic</h3>
                  <p className="text-xs text-ink-muted mt-1">API requests per hour with error overlay</p>
                </div>
              </div>
              <div className="relative h-48">
                <div className="absolute inset-0 flex items-end gap-1">
                  {hourlyTraffic.map((h, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center relative" style={{ height: "100%" }}>
                      <div className="absolute bottom-0 w-full flex justify-center">
                        <div
                          className="w-full rounded-t-sm transition-all duration-300"
                          style={{
                            height: `${(h.requests / maxRequests) * 180}px`,
                            backgroundColor: "var(--color-ink)",
                            opacity: 0.15,
                          }}
                        />
                      </div>
                      {h.errors > 0 && (
                        <div className="absolute bottom-0 w-full flex justify-center">
                          <div
                            className="w-full rounded-t-sm"
                            style={{
                              height: `${Math.max((h.errors / 12) * 180, 4)}px`,
                              backgroundColor: "var(--color-semantic-error)",
                              opacity: 0.8,
                            }}
                          />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex justify-between mt-2">
                <span className="text-[10px] text-ink-tertiary">12 AM</span>
                <span className="text-[10px] text-ink-tertiary">6 AM</span>
                <span className="text-[10px] text-ink-tertiary">12 PM</span>
                <span className="text-[10px] text-ink-tertiary">6 PM</span>
                <span className="text-[10px] text-ink-tertiary">12 AM</span>
              </div>
              <div className="flex items-center justify-center gap-6 mt-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-sm bg-ink opacity-20" />
                  <span className="text-xs text-ink-muted">Requests</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-sm bg-semantic-error" />
                  <span className="text-xs text-ink-muted">Errors</span>
                </div>
              </div>
            </div>

            {/* Cost breakdown */}
            <div className="bg-surface rounded-xl border border-hairline p-6">
              <h3 className="font-medium text-ink mb-4">Cost Breakdown</h3>
              <div className="space-y-3">
                {costBreakdown.map((item) => (
                  <div key={item.category}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-ink-muted">{item.category}</span>
                      <span className="text-xs font-medium text-ink">${item.cost}</span>
                    </div>
                    <div className="w-full h-2 bg-canvas rounded-full">
                      <div
                        className="h-full rounded-full bg-fin-orange transition-all duration-500"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-hairline flex items-center justify-between">
                <span className="text-sm font-medium text-ink">Total</span>
                <span className="text-lg font-medium text-ink">$4,280</span>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-6 mt-6">
            {/* Provider stats */}
            <div className="bg-surface rounded-xl border border-hairline">
              <div className="px-5 py-4 border-b border-hairline">
                <h3 className="font-medium text-ink">Provider Performance</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-hairline">
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Provider</th>
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Requests</th>
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Tokens</th>
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Cost</th>
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Latency</th>
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {providerStats.map((p) => (
                      <tr key={p.provider} className="border-b border-hairline/50 hover:bg-canvas/50">
                        <td className="px-5 py-3">
                          <div className="text-sm font-medium text-ink">{p.provider}</div>
                          <div className="text-xs text-ink-muted">{p.model}</div>
                        </td>
                        <td className="px-5 py-3 text-sm text-ink-muted">{p.requests.toLocaleString()}</td>
                        <td className="px-5 py-3 text-sm text-ink-muted">{p.tokens}</td>
                        <td className="px-5 py-3 text-sm font-medium text-ink">{p.cost}</td>
                        <td className="px-5 py-3 text-sm text-ink-muted">{p.latency}</td>
                        <td className="px-5 py-3">
                          <span className={`inline-flex items-center gap-1 text-xs font-medium ${
                            p.status === "healthy" ? "text-semantic-success" : "text-fin-orange"
                          }`}>
                            <div className={`w-1.5 h-1.5 rounded-full ${p.status === "healthy" ? "bg-semantic-success" : "bg-fin-orange"}`} />
                            {p.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Recent errors */}
            <div className="bg-surface rounded-xl border border-hairline">
              <div className="px-5 py-4 border-b border-hairline flex items-center justify-between">
                <h3 className="font-medium text-ink">Recent Errors</h3>
                <span className="text-xs text-semantic-success font-medium">All Resolved</span>
              </div>
              <div className="divide-y divide-hairline/50">
                {recentErrors.map((error, i) => (
                  <div key={i} className="px-5 py-3 hover:bg-canvas/50 transition-colors">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-ink">{error.error}</span>
                      <span className="text-[10px] text-ink-tertiary">{error.time}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-ink-muted">{error.provider}</span>
                      <div className="flex items-center gap-2 text-xs">
                        <span className="text-ink-muted">Duration: {error.duration}</span>
                        <span className="text-semantic-success flex items-center gap-1">
                          <CheckCircle className="h-3 w-3" />
                          {error.status}
                        </span>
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
