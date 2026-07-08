"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  DashboardSidebar,
  DashboardHeader,
} from "@/components/layout/DashboardSidebar";
import {
  Scale,
  Shield,
  AlertTriangle,
  CheckCircle,
  Eye,
  FileText,
  Download,
  RefreshCw,
  Lock,
  Unlock,
  BarChart3,
  TrendingUp,
  Users,
  Brain,
  Clock,
  Flag,
  Filter,
  Search,
  ChevronDown,
  ChevronRight,
  ExternalLink,
} from "lucide-react";

const principles = [
  { id: 1, name: "Fairness & Non-Discrimination", status: "compliant", score: 98, description: "AI systems must not discriminate based on gender, race, religion, or socioeconomic status.", lastAudit: "2 days ago", violations: 0 },
  { id: 2, name: "Transparency & Explainability", status: "compliant", score: 95, description: "All AI decisions must be explainable and auditable. Users should understand how AI reaches conclusions.", lastAudit: "1 week ago", violations: 0 },
  { id: 3, name: "Privacy & Data Protection", status: "compliant", score: 99, description: "Student and parent data must be encrypted, anonymized where possible, and comply with FERPA/GDPR.", lastAudit: "1 day ago", violations: 0 },
  { id: 4, name: "Human Oversight", status: "compliant", score: 97, description: "Critical decisions (expulsion, grading appeals) must have human review. AI assists, humans decide.", lastAudit: "3 days ago", violations: 0 },
  { id: 5, name: "Safety & Reliability", status: "warning", score: 88, description: "AI outputs must be validated for accuracy. Hallucination detection and content filtering required.", lastAudit: "5 days ago", violations: 2 },
  { id: 6, name: "Accountability", status: "compliant", score: 96, description: "Clear ownership of AI systems. Audit trails maintained. Incident response procedures defined.", lastAudit: "1 week ago", violations: 0 },
];

const auditLogs = [
  { id: 1, action: "AI Report Card Generated", user: "System", student: "Emma Wilson", risk: "low", details: "Generated Q4 report card comments", timestamp: "2 hours ago", approved: true },
  { id: 2, action: "Student Risk Flag Updated", user: "AI Agent", student: "James Garcia", risk: "high", details: "Attendance dropped below 85%, flagged for intervention", timestamp: "5 hours ago", approved: true },
  { id: 3, action: "Parent Email Sent", user: "AI Agent", student: "Olivia Brown", risk: "medium", details: "Attendance warning email sent to parent", timestamp: "1 day ago", approved: true },
  { id: 4, action: "Grade Prediction Modified", user: "Admin", student: "Lucas Davis", risk: "low", details: "Admin overrode AI prediction from C to B based on extra credit", timestamp: "2 days ago", approved: true },
  { id: 5, action: "Bias Detection Alert", user: "System", student: "N/A", risk: "high", details: "Potential gender bias detected in career recommendation engine", timestamp: "3 days ago", approved: false },
];

const biasMetrics = [
  { category: "Gender", metric: "Recommendation Parity", score: 97, status: "fair", details: "Male: 52% STEM, Female: 48% STEM recommendations" },
  { category: "Socioeconomic", metric: "Resource Allocation", score: 99, status: "fair", details: "Equal AI tutoring access across income levels" },
  { category: "Disability", metric: "Accessibility Score", score: 94, status: "fair", details: "94% of AI features meet WCAG 2.1 AA standards" },
  { category: "Language", metric: "Multilingual Support", score: 85, status: "warning", details: "AI performance lower for non-native English speakers" },
  { category: "Age", metric: "Age Neutrality", score: 96, status: "fair", details: "AI recommendations consistent across grade levels" },
];

export default function GovernancePage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("principles");
  const [expandedPrinciple, setExpandedPrinciple] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/governance" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Ethics & Governance"
          subtitle="Bias detection, fairness metrics, and compliance audit trails"
          actions={
            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-canvas border border-hairline rounded-lg text-xs text-ink-muted">
              <Download className="h-3.5 w-3.5" />
              Export Audit Report
            </button>
          }
        />

        <div className="p-6">
          {/* Overall score */}
          <div className="bg-surface rounded-xl border border-hairline p-6 mb-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-medium text-ink mb-1">AI Governance Score</h3>
                <p className="text-sm text-ink-muted">Based on 6 core ethical principles</p>
              </div>
              <div className="text-right">
                <div className="text-5xl font-medium text-semantic-success">96</div>
                <div className="text-sm text-semantic-success font-medium flex items-center gap-1 justify-end">
                  <CheckCircle className="h-4 w-4" />
                  Compliant
                </div>
              </div>
            </div>
            <div className="grid grid-cols-6 gap-3 mt-6">
              {principles.map((p) => (
                <div key={p.id} className="text-center">
                  <div className="w-full h-2 bg-canvas rounded-full mb-2">
                    <div
                      className={`h-full rounded-full ${p.score >= 95 ? "bg-semantic-success" : p.score >= 90 ? "bg-fin-orange" : "bg-semantic-error"}`}
                      style={{ width: `${p.score}%` }}
                    />
                  </div>
                  <div className="text-[10px] text-ink-muted leading-tight">{p.name.split(" ").slice(0, 2).join(" ")}</div>
                  <div className="text-xs font-medium text-ink">{p.score}%</div>
                </div>
              ))}
            </div>
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-1 bg-surface rounded-xl border border-hairline p-1 mb-6 w-fit">
            {[
              { id: "principles", label: "Ethical Principles" },
              { id: "bias", label: "Bias Detection" },
              { id: "audit", label: "Audit Trail" },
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

          {/* Principles tab */}
          {activeTab === "principles" && (
            <div className="space-y-3">
              {principles.map((principle) => (
                <div key={principle.id} className="bg-surface rounded-xl border border-hairline overflow-hidden">
                  <button
                    onClick={() => setExpandedPrinciple(expandedPrinciple === principle.id ? null : principle.id)}
                    className="w-full px-5 py-4 flex items-center justify-between hover:bg-canvas/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      {principle.status === "compliant" ? (
                        <CheckCircle className="h-5 w-5 text-semantic-success" />
                      ) : (
                        <AlertTriangle className="h-5 w-5 text-fin-orange" />
                      )}
                      <div className="text-left">
                        <h4 className="text-sm font-medium text-ink">{principle.name}</h4>
                        <p className="text-xs text-ink-muted">Score: {principle.score}% &middot; Last audit: {principle.lastAudit}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {principle.violations > 0 && (
                        <span className="px-2 py-0.5 bg-fin-orange/10 text-fin-orange text-xs font-medium rounded">
                          {principle.violations} violations
                        </span>
                      )}
                      <span className={`px-2 py-0.5 rounded text-xs font-medium capitalize ${
                        principle.status === "compliant" ? "bg-semantic-success/10 text-semantic-success" : "bg-fin-orange/10 text-fin-orange"
                      }`}>
                        {principle.status}
                      </span>
                      {expandedPrinciple === principle.id ? <ChevronDown className="h-4 w-4 text-ink-muted" /> : <ChevronRight className="h-4 w-4 text-ink-muted" />}
                    </div>
                  </button>
                  {expandedPrinciple === principle.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="px-5 pb-4 border-t border-hairline"
                    >
                      <p className="text-sm text-ink-muted leading-relaxed mt-3">{principle.description}</p>
                      <div className="flex items-center gap-2 mt-3">
                        <button className="text-xs text-fin-orange hover:underline">View Full Policy</button>
                        <span className="text-ink-tertiary">&middot;</span>
                        <button className="text-xs text-fin-orange hover:underline">Run Audit</button>
                      </div>
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Bias Detection tab */}
          {activeTab === "bias" && (
            <div className="space-y-4">
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Shield className="h-5 w-5 text-fin-orange" />
                  <h3 className="font-medium text-ink">Bias Detection Results</h3>
                </div>
                <p className="text-sm text-ink-muted mb-4">Continuous monitoring for fairness across protected categories.</p>
                <div className="space-y-4">
                  {biasMetrics.map((metric) => (
                    <div key={metric.category} className="p-4 bg-canvas rounded-xl">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-ink">{metric.category}</span>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                            metric.status === "fair" ? "bg-semantic-success/10 text-semantic-success" : "bg-fin-orange/10 text-fin-orange"
                          }`}>
                            {metric.status === "fair" ? "Fair" : "Warning"}
                          </span>
                        </div>
                        <span className="text-sm font-medium text-ink">{metric.score}%</span>
                      </div>
                      <div className="w-full h-2 bg-surface rounded-full mb-2">
                        <div
                          className={`h-full rounded-full ${metric.score >= 95 ? "bg-semantic-success" : metric.score >= 85 ? "bg-fin-orange" : "bg-semantic-error"}`}
                          style={{ width: `${metric.score}%` }}
                        />
                      </div>
                      <p className="text-xs text-ink-muted">{metric.metric}: {metric.details}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Audit Trail tab */}
          {activeTab === "audit" && (
            <div className="bg-surface rounded-xl border border-hairline">
              <div className="px-5 py-4 border-b border-hairline flex items-center justify-between">
                <h3 className="font-medium text-ink">AI Action Audit Log</h3>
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
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Action</th>
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Actor</th>
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Student</th>
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Risk</th>
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Details</th>
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Time</th>
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {auditLogs.map((log) => (
                      <tr key={log.id} className="border-b border-hairline/50 hover:bg-canvas/50">
                        <td className="px-5 py-3 text-sm font-medium text-ink">{log.action}</td>
                        <td className="px-5 py-3 text-sm text-ink-muted">{log.user}</td>
                        <td className="px-5 py-3 text-sm text-ink-muted">{log.student}</td>
                        <td className="px-5 py-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-medium capitalize ${
                            log.risk === "low" ? "bg-semantic-success/10 text-semantic-success" :
                            log.risk === "medium" ? "bg-fin-orange/10 text-fin-orange" :
                            "bg-semantic-error/10 text-semantic-error"
                          }`}>
                            {log.risk}
                          </span>
                        </td>
                        <td className="px-5 py-3 text-xs text-ink-muted max-w-[200px] truncate">{log.details}</td>
                        <td className="px-5 py-3 text-xs text-ink-muted">{log.timestamp}</td>
                        <td className="px-5 py-3">
                          {log.approved ? (
                            <CheckCircle className="h-4 w-4 text-semantic-success" />
                          ) : (
                            <AlertTriangle className="h-4 w-4 text-fin-orange" />
                          )}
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
