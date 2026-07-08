"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  DashboardSidebar,
  DashboardHeader,
} from "@/components/layout/DashboardSidebar";
import {
  Shield,
  ShieldCheck,
  ShieldAlert,
  ShieldX,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Eye,
  Lock,
  Brain,
  RefreshCw,
  Download,
  Filter,
  Search,
  ChevronDown,
  ChevronRight,
  Activity,
  Zap,
  Heart,
  Bug,
  ServerCrash,
  FileWarning,
  LockOpen,
  Network,
  BarChart3,
  TrendingUp,
  Clock,
  Flag,
  ExternalLink,
  Layers,
  Target,
  Scan,
} from "lucide-react";

const stats = [
  { label: "Threats Detected", value: "847", icon: ShieldAlert, color: "text-semantic-danger" },
  { label: "Self-Heals", value: "1,204", icon: RefreshCw, color: "text-semantic-success" },
  { label: "Error Recovery Rate", value: "98.7%", icon: Target, color: "text-fin-orange" },
  { label: "Anomalies Found", value: "23", icon: AlertTriangle, color: "text-report-yellow" },
  { label: "Resilience Score", value: "96.4/100", icon: Shield, color: "text-fin-green" },
  { label: "Defense Layers", value: "4 active", icon: Layers, color: "text-fin-cyan" },
];

const threatDetections = [
  {
    id: "THR-001",
    type: "Hallucination",
    severity: "high",
    description: "AI generated fabricated student enrollment statistics",
    detectedAt: "12 min ago",
    status: "mitigated",
    affected: "Report output",
    autoResponse: "Cross-referenced with database, flagged inaccurate data",
  },
  {
    id: "THR-002",
    type: "Data Corruption",
    severity: "critical",
    description: "Grade book entries showed garbled characters after import",
    detectedAt: "1 hr ago",
    status: "resolved",
    affected: "Grade records",
    autoResponse: "Restored from backup, notified admin team",
  },
  {
    id: "THR-003",
    type: "Model Drift",
    severity: "medium",
    description: "Attendance prediction accuracy dropped 12% over past week",
    detectedAt: "3 hrs ago",
    status: "recovering",
    affected: "Predictions",
    autoResponse: "Initiated retraining pipeline with recent data",
  },
  {
    id: "THR-004",
    type: "Adversarial Attack",
    severity: "high",
    description: "Malicious input attempted to extract private student data",
    detectedAt: "5 hrs ago",
    status: "blocked",
    affected: "Data security",
    autoResponse: "Input sanitized, access logged, user flagged",
  },
  {
    id: "THR-005",
    type: "Hallucination",
    severity: "low",
    description: "AI cited non-existent education policy in response",
    detectedAt: "1 day ago",
    status: "resolved",
    affected: "Response quality",
    autoResponse: "Response retracted, knowledge base updated",
  },
];

const selfHealingLog = [
  { timestamp: "12 min ago", event: "Hallucination detected in report", action: "Auto-corrected data from verified source", result: "Success", icon: RefreshCw },
  { timestamp: "1 hr ago", event: "Database connection timeout", action: "Failed over to read replica", result: "Success", icon: ServerCrash },
  { timestamp: "2 hrs ago", event: "API rate limit exceeded", action: "Queued requests, applied backoff", result: "Success", icon: Zap },
  { timestamp: "4 hrs ago", event: "Model confidence dropped below threshold", action: "Switched to fallback model", result: "Success", icon: Brain },
  { timestamp: "6 hrs ago", event: "Invalid input format detected", action: "Sanitized input, returned error message", result: "Success", icon: Shield },
  { timestamp: "8 hrs ago", event: "Memory usage spike", action: "Garbage collection triggered, cache cleared", result: "Success", icon: Activity },
];

const errorRecovery = [
  { error: "Null pointer in grade calculation", attempts: 3, recoveredAt: "2nd attempt", method: "Fallback algorithm", timeToRecover: "1.2s", status: "recovered" },
  { error: "Timeout on external API call", attempts: 2, recoveredAt: "2nd attempt", method: "Retry with exponential backoff", timeToRecover: "4.5s", status: "recovered" },
  { error: "Corrupted cache entry", attempts: 1, recoveredAt: "1st attempt", method: "Cache invalidation and rebuild", timeToRecover: "0.8s", status: "recovered" },
  { error: "Invalid JSON in config", attempts: 2, recoveredAt: "2nd attempt", method: "Default config loaded", timeToRecover: "0.3s", status: "recovered" },
  { error: "Database lock timeout", attempts: 4, recoveredAt: "4th attempt", method: "Connection pool rotation", timeToRecover: "8.2s", status: "recovered" },
];

const anomalyScans = [
  { pattern: "Response length spike (3x normal)", severity: "medium", detectedAt: "2 hrs ago", confidence: 87, status: "investigating" },
  { pattern: "Unusual API call frequency from single user", severity: "high", detectedAt: "5 hrs ago", confidence: 94, status: "flagged" },
  { pattern: "Output sentiment shift (-20% from baseline)", severity: "low", detectedAt: "1 day ago", confidence: 72, status: "monitoring" },
  { pattern: "Processing time increase 40% for specific query type", severity: "medium", detectedAt: "3 hrs ago", confidence: 89, status: "optimizing" },
  { pattern: "Error pattern matching known adversarial template", severity: "critical", detectedAt: "5 hrs ago", confidence: 98, status: "blocked" },
];

const defenseLayers = [
  { layer: "Input Firewall", status: "active", description: "Filters malicious inputs, sanitizes user data", strength: 98, icon: Shield, color: "text-semantic-danger" },
  { layer: "Validation Engine", status: "active", description: "Validates all outputs against business rules", strength: 96, icon: ShieldCheck, color: "text-fin-orange" },
  { layer: "Recovery Protocol", status: "active", description: "Automatic error correction and fallback systems", strength: 99, icon: RefreshCw, color: "text-semantic-success" },
  { layer: "Learning Loop", status: "active", description: "Learns from past errors to prevent recurrence", strength: 94, icon: Brain, color: "text-fin-purple" },
];

const quarantineZone = [
  { output: "Generated report with unverified statistics", type: "Hallucination", risk: "high", heldAt: "12 min ago", reviewStatus: "Pending review" },
  { output: "Student data query with elevated access pattern", type: "Security", risk: "critical", heldAt: "1 hr ago", reviewStatus: "Escalated to admin" },
  { output: "Response containing speculative grade predictions", type: "Accuracy", risk: "medium", heldAt: "3 hrs ago", reviewStatus: "Auto-corrected" },
  { output: "Email draft with inappropriate tone", type: "Content", risk: "low", heldAt: "5 hrs ago", reviewStatus: "Redrafted" },
];

const vaccinationRecords = [
  { lesson: "Hallucination about enrollment data", date: "1 week ago", effectiveness: 96, attacks: 23, status: "Immune" },
  { lesson: "Adversarial prompt injection attempt", date: "3 days ago", effectiveness: 94, attacks: 12, status: "Immune" },
  { lesson: "Data corruption during batch import", date: "5 days ago", effectiveness: 98, attacks: 8, status: "Immune" },
  { lesson: "Model drift from seasonal patterns", date: "2 weeks ago", effectiveness: 89, attacks: 34, status: "Partial" },
  { lesson: "Cache poisoning via malformed input", date: "4 days ago", effectiveness: 97, attacks: 6, status: "Immune" },
];

const resilienceGauge = {
  score: 96.4,
  uptime: "99.98%",
  mttr: "1.4s",
  incidents: 3,
  lastIncident: "12 min ago",
};

export default function ImmuneSystemPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("threats");

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/immune-system" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Immune System"
          subtitle="Self-healing, error recovery, anomaly detection, and system resilience"
          actions={
            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-semantic-danger/10 text-semantic-danger rounded-lg text-xs font-medium hover:bg-semantic-danger/20 transition-colors">
              <Shield className="h-3.5 w-3.5" />
              Run Full Scan
            </button>
          }
        />

        <div className="p-6">
          {/* Stats row */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-surface rounded-xl p-4 border border-hairline"
              >
                <div className="flex items-center gap-2 mb-2">
                  <stat.icon className={`h-4 w-4 ${stat.color}`} />
                  <span className="text-[10px] text-ink-muted">{stat.label}</span>
                </div>
                <div className="text-2xl font-semibold text-ink">{stat.value}</div>
              </motion.div>
            ))}
          </div>

          {/* Resilience Shield Visual */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-surface rounded-xl border border-hairline p-6 mb-6"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200 }}
                    className="w-20 h-20 rounded-2xl bg-gradient-to-br from-semantic-success/20 to-fin-green/20 border-2 border-semantic-success/40 flex items-center justify-center"
                  >
                    <ShieldCheck className="h-10 w-10 text-semantic-success" />
                  </motion.div>
                  {/* Pulse rings */}
                  <motion.div
                    animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 rounded-2xl border-2 border-semantic-success/30"
                  />
                  <motion.div
                    animate={{ scale: [1, 1.6, 1], opacity: [0.3, 0, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                    className="absolute inset-0 rounded-2xl border-2 border-semantic-success/20"
                  />
                </div>
                <div>
                  <h3 className="text-lg font-medium text-ink mb-1">System Resilience</h3>
                  <p className="text-sm text-ink-muted">All defense layers operational</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-4xl font-medium text-semantic-success">{resilienceGauge.score}</div>
                <div className="text-sm text-semantic-success font-medium flex items-center gap-1 justify-end">
                  <CheckCircle className="h-4 w-4" />
                  Healthy
                </div>
                <div className="text-[10px] text-ink-muted mt-1">Uptime: {resilienceGauge.uptime} · MTTR: {resilienceGauge.mttr}</div>
              </div>
            </div>
            {/* Defense layers bar */}
            <div className="grid grid-cols-4 gap-3 mt-6">
              {defenseLayers.map((layer) => (
                <div key={layer.layer} className="text-center">
                  <div className="w-full h-2 bg-canvas rounded-full mb-2">
                    <div
                      className="h-full rounded-full bg-semantic-success"
                      style={{ width: `${layer.strength}%` }}
                    />
                  </div>
                  <div className="text-[10px] text-ink-muted leading-tight">{layer.layer}</div>
                  <div className="text-xs font-medium text-ink">{layer.strength}%</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Tabs */}
          <div className="flex items-center gap-1 bg-surface rounded-xl border border-hairline p-1 mb-6 w-fit">
            {[
              { id: "threats", label: "Threats" },
              { id: "healing", label: "Self-Healing" },
              { id: "recovery", label: "Error Recovery" },
              { id: "anomalies", label: "Anomalies" },
              { id: "quarantine", label: "Quarantine" },
              { id: "vaccines", label: "Vaccinations" },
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

          {/* Threats Tab */}
          {activeTab === "threats" && (
            <div className="space-y-3">
              {threatDetections.map((threat) => (
                <motion.div
                  key={threat.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`bg-surface rounded-xl border border-hairline p-5 border-l-4 ${
                    threat.severity === "critical" ? "border-l-semantic-danger" :
                    threat.severity === "high" ? "border-l-fin-orange" :
                    threat.severity === "medium" ? "border-l-report-yellow" :
                    "border-l-ink-muted"
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono text-ink-muted">{threat.id}</span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                        threat.severity === "critical" ? "bg-semantic-danger/10 text-semantic-danger" :
                        threat.severity === "high" ? "bg-fin-orange/10 text-fin-orange" :
                        threat.severity === "medium" ? "bg-report-yellow/10 text-report-yellow" :
                        "bg-ink-muted/10 text-ink-muted"
                      }`}>
                        {threat.severity}
                      </span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-fin-cyan/10 text-fin-cyan">
                        {threat.type}
                      </span>
                    </div>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                      threat.status === "resolved" ? "bg-semantic-success/10 text-semantic-success" :
                      threat.status === "mitigated" ? "bg-fin-orange/10 text-fin-orange" :
                      threat.status === "blocked" ? "bg-semantic-danger/10 text-semantic-danger" :
                      "bg-report-yellow/10 text-report-yellow"
                    }`}>
                      {threat.status}
                    </span>
                  </div>
                  <p className="text-sm text-ink font-medium mb-1">{threat.description}</p>
                  <div className="flex items-center gap-4 text-[10px] text-ink-muted mb-2">
                    <span>Affected: {threat.affected}</span>
                    <span>Detected: {threat.detectedAt}</span>
                  </div>
                  <div className="p-2 bg-canvas rounded text-[10px] text-fin-green">
                    <span className="font-medium">Auto-response:</span> {threat.autoResponse}
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Self-Healing Tab */}
          {activeTab === "healing" && (
            <div className="bg-surface rounded-xl border border-hairline p-5">
              <div className="flex items-center gap-2 mb-4">
                <RefreshCw className="h-5 w-5 text-semantic-success" />
                <h3 className="font-medium text-ink">Self-Healing Log</h3>
              </div>
              <p className="text-sm text-ink-muted mb-4">Automatic corrections the AI made to maintain system integrity.</p>
              <div className="space-y-3">
                {selfHealingLog.map((entry, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="p-4 bg-canvas rounded-xl flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-semantic-success/10 flex items-center justify-center">
                        <entry.icon className="h-4 w-4 text-semantic-success" />
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-ink">{entry.event}</h4>
                        <p className="text-xs text-ink-muted">Action: {entry.action}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="px-2 py-0.5 rounded text-xs font-medium bg-semantic-success/10 text-semantic-success">
                        {entry.result}
                      </span>
                      <span className="text-xs text-ink-muted">{entry.timestamp}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Error Recovery Tab */}
          {activeTab === "recovery" && (
            <div className="bg-surface rounded-xl border border-hairline">
              <div className="px-5 py-4 border-b border-hairline flex items-center justify-between">
                <h3 className="font-medium text-ink">Error Recovery Records</h3>
                <div className="flex items-center gap-2 text-[10px] text-ink-muted">
                  <span className="w-2 h-2 rounded-full bg-semantic-success" /> Recovered
                  <span className="w-2 h-2 rounded-full bg-report-yellow ml-2" /> In Progress
                  <span className="w-2 h-2 rounded-full bg-semantic-danger ml-2" /> Failed
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-hairline">
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Error</th>
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Attempts</th>
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Method</th>
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Recovery Time</th>
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {errorRecovery.map((err, i) => (
                      <tr key={i} className="border-b border-hairline/50 hover:bg-canvas/50">
                        <td className="px-5 py-3 text-sm font-medium text-ink">{err.error}</td>
                        <td className="px-5 py-3 text-xs text-ink-muted">{err.attempts} attempts</td>
                        <td className="px-5 py-3 text-xs text-ink-muted">{err.method}</td>
                        <td className="px-5 py-3 text-xs font-medium text-fin-orange">{err.timeToRecover}</td>
                        <td className="px-5 py-3">
                          <CheckCircle className="h-4 w-4 text-semantic-success" />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Anomalies Tab */}
          {activeTab === "anomalies" && (
            <div className="space-y-4">
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Scan className="h-5 w-5 text-report-yellow" />
                  <h3 className="font-medium text-ink">Anomaly Scanner</h3>
                </div>
                <p className="text-sm text-ink-muted mb-4">Unusual patterns detected in AI behavior.</p>
                <div className="space-y-3">
                  {anomalyScans.map((anomaly, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className={`p-4 bg-canvas rounded-xl border-l-4 ${
                        anomaly.severity === "critical" ? "border-l-semantic-danger" :
                        anomaly.severity === "high" ? "border-l-fin-orange" :
                        anomaly.severity === "medium" ? "border-l-report-yellow" :
                        "border-l-ink-muted"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                            anomaly.severity === "critical" ? "bg-semantic-danger/10 text-semantic-danger" :
                            anomaly.severity === "high" ? "bg-fin-orange/10 text-fin-orange" :
                            anomaly.severity === "medium" ? "bg-report-yellow/10 text-report-yellow" :
                            "bg-ink-muted/10 text-ink-muted"
                          }`}>
                            {anomaly.severity}
                          </span>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                            anomaly.status === "blocked" ? "bg-semantic-danger/10 text-semantic-danger" :
                            anomaly.status === "flagged" ? "bg-fin-orange/10 text-fin-orange" :
                            anomaly.status === "investigating" ? "bg-report-yellow/10 text-report-yellow" :
                            "bg-fin-cyan/10 text-fin-cyan"
                          }`}>
                            {anomaly.status}
                          </span>
                        </div>
                        <span className="text-[10px] text-ink-muted">{anomaly.detectedAt}</span>
                      </div>
                      <p className="text-sm text-ink font-medium mb-1">{anomaly.pattern}</p>
                      <div className="flex items-center gap-2 text-[10px] text-ink-muted">
                        <span>Confidence: {anomaly.confidence}%</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Quarantine Tab */}
          {activeTab === "quarantine" && (
            <div className="bg-surface rounded-xl border border-hairline">
              <div className="px-5 py-4 border-b border-hairline flex items-center justify-between">
                <h3 className="font-medium text-ink">Quarantine Zone</h3>
                <div className="flex items-center gap-2 text-[10px] text-ink-muted">
                  <AlertTriangle className="h-3.5 w-3.5 text-report-yellow" />
                  {quarantineZone.length} items held for review
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-hairline">
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Output</th>
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Type</th>
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Risk</th>
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Held At</th>
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Review Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {quarantineZone.map((item, i) => (
                      <tr key={i} className="border-b border-hairline/50 hover:bg-canvas/50">
                        <td className="px-5 py-3 text-sm text-ink max-w-[250px] truncate">{item.output}</td>
                        <td className="px-5 py-3">
                          <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-fin-cyan/10 text-fin-cyan">
                            {item.type}
                          </span>
                        </td>
                        <td className="px-5 py-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-medium capitalize ${
                            item.risk === "critical" ? "bg-semantic-danger/10 text-semantic-danger" :
                            item.risk === "high" ? "bg-fin-orange/10 text-fin-orange" :
                            item.risk === "medium" ? "bg-report-yellow/10 text-report-yellow" :
                            "bg-ink-muted/10 text-ink-muted"
                          }`}>
                            {item.risk}
                          </span>
                        </td>
                        <td className="px-5 py-3 text-xs text-ink-muted">{item.heldAt}</td>
                        <td className="px-5 py-3 text-xs text-ink-muted">{item.reviewStatus}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Vaccinations Tab */}
          {activeTab === "vaccines" && (
            <div className="bg-surface rounded-xl border border-hairline p-5">
              <div className="flex items-center gap-2 mb-4">
                <ShieldCheck className="h-5 w-5 text-semantic-success" />
                <h3 className="font-medium text-ink">Vaccination Records</h3>
              </div>
              <p className="text-sm text-ink-muted mb-4">Lessons learned from past attacks — the AI&apos;s immunity history.</p>
              <div className="space-y-3">
                {vaccinationRecords.map((vax, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="p-4 bg-canvas rounded-xl flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        vax.status === "Immune" ? "bg-semantic-success/10" : "bg-report-yellow/10"
                      }`}>
                        {vax.status === "Immune" ? (
                          <ShieldCheck className="h-5 w-5 text-semantic-success" />
                        ) : (
                          <ShieldAlert className="h-5 w-5 text-report-yellow" />
                        )}
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-ink">{vax.lesson}</h4>
                        <p className="text-xs text-ink-muted">{vax.date} · {vax.attacks} attacks blocked</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <div className="text-sm font-semibold text-ink">{vax.effectiveness}%</div>
                        <div className="text-[10px] text-ink-muted">effectiveness</div>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                        vax.status === "Immune" ? "bg-semantic-success/10 text-semantic-success" : "bg-report-yellow/10 text-report-yellow"
                      }`}>
                        {vax.status}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Defense Layers Overview (always visible) */}
          <div className="mt-6 grid lg:grid-cols-4 gap-4">
            {defenseLayers.map((layer, i) => (
              <motion.div
                key={layer.layer}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-surface rounded-xl border border-hairline p-5 text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-semantic-success/10 flex items-center justify-center mx-auto mb-3">
                  <layer.icon className={`h-6 w-6 ${layer.color}`} />
                </div>
                <h4 className="text-sm font-medium text-ink mb-1">{layer.layer}</h4>
                <p className="text-[10px] text-ink-muted mb-3 leading-relaxed">{layer.description}</p>
                <div className="w-full h-2 bg-canvas rounded-full mb-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${layer.strength}%` }}
                    transition={{ duration: 1 }}
                    className="h-full rounded-full bg-semantic-success"
                  />
                </div>
                <div className="flex items-center justify-between text-[10px]">
                  <span className="text-ink-muted">Strength</span>
                  <span className="font-medium text-semantic-success">{layer.strength}%</span>
                </div>
                <div className="mt-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-semantic-success/10 text-semantic-success">
                    {layer.status}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
