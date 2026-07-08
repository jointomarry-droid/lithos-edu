"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  DashboardSidebar,
  DashboardHeader,
} from "@/components/layout/DashboardSidebar";
import {
  Shield,
  CheckCircle,
  AlertTriangle,
  Eye,
  Lock,
  Scale,
  Users,
  Brain,
  FileText,
  RefreshCw,
  Download,
  Filter,
  Search,
  ChevronDown,
  ChevronRight,
  Activity,
  Zap,
  Heart,
  UserCheck,
  EyeOff,
  ShieldCheck,
  ShieldAlert,
  ShieldX,
  ClipboardCheck,
  FileSearch,
  Network,
  LockOpen,
  BarChart3,
  TrendingUp,
  Clock,
  Flag,
  ExternalLink,
} from "lucide-react";

const ethicalPrinciples = [
  { id: 1, name: "Fairness", compliance: 98, description: "AI systems treat all individuals equally without discrimination based on gender, race, religion, or socioeconomic status.", lastAudit: "2 hours ago", violations: 0, status: "excellent" },
  { id: 2, name: "Transparency", compliance: 95, description: "All AI decisions are explainable and auditable. Users understand how AI reaches conclusions.", lastAudit: "1 day ago", violations: 0, status: "good" },
  { id: 3, name: "Privacy", compliance: 99, description: "Student and parent data is encrypted, anonymized where possible, and complies with FERPA/GDPR.", lastAudit: "30 minutes ago", violations: 0, status: "excellent" },
  { id: 4, name: "Accountability", compliance: 96, description: "Clear ownership of AI systems. Audit trails maintained. Incident response procedures defined.", lastAudit: "3 days ago", violations: 0, status: "good" },
  { id: 5, name: "Beneficence", compliance: 97, description: "AI systems actively promote well-being and benefit for students, teachers, and the school community.", lastAudit: "1 week ago", violations: 0, status: "good" },
  { id: 6, name: "Non-maleficence", compliance: 94, description: "AI systems avoid causing harm. Risk assessment and mitigation procedures are in place.", lastAudit: "5 days ago", violations: 2, status: "warning" },
  { id: 7, name: "Autonomy", compliance: 93, description: "AI respects human decision-making authority. Critical decisions require human oversight.", lastAudit: "2 days ago", violations: 1, status: "warning" },
  { id: 8, name: "Justice", compliance: 98, description: "AI ensures equitable distribution of resources and opportunities across all student groups.", lastAudit: "4 days ago", violations: 0, status: "excellent" },
];

const ethicsViolations = [
  { id: 1, type: "Bias Detection", severity: "low", description: "Minor gender bias detected in career recommendation algorithm", detectedAt: "2 days ago", resolvedAt: "1 day ago", status: "resolved", affected: "12 students" },
  { id: 2, type: "Privacy Breach", severity: "medium", description: "Student data accessed without proper authorization level", detectedAt: "5 days ago", resolvedAt: "4 days ago", status: "resolved", affected: "3 students" },
  { id: 3, type: "Transparency Violation", severity: "low", description: "AI decision not properly logged for audit trail", detectedAt: "1 week ago", resolvedAt: "6 days ago", status: "resolved", affected: "1 decision" },
  { id: 4, type: "Autonomy Override", severity: "low", description: "AI made recommendation without human review for non-critical decision", detectedAt: "3 days ago", resolvedAt: "2 days ago", status: "resolved", affected: "5 students" },
  { id: 5, type: "Fairness Issue", severity: "medium", description: "Uneven resource allocation detected in tutoring recommendations", detectedAt: "1 week ago", resolvedAt: "5 days ago", status: "resolved", affected: "8 students" },
  { id: 6, type: "Beneficence Gap", severity: "low", description: "AI failed to proactively suggest support for struggling student", detectedAt: "4 days ago", resolvedAt: "3 days ago", status: "resolved", affected: "1 student" },
  { id: 7, type: "Justice Violation", severity: "low", description: "Scholarship recommendation algorithm showed slight socioeconomic bias", detectedAt: "6 days ago", resolvedAt: "5 days ago", status: "resolved", affected: "4 students" },
];

const biasAuditResults = [
  { demographic: "Gender", scanDate: "2 hours ago", score: 97, status: "fair", findings: "No significant bias detected in academic recommendations" },
  { demographic: "Ethnicity", scanDate: "1 day ago", score: 96, status: "fair", findings: "Minor variance in discipline recommendations under review" },
  { demographic: "Socioeconomic", scanDate: "3 days ago", score: 98, status: "fair", findings: "Equal access to AI tutoring across income levels" },
  { demographic: "Disability", scanDate: "1 week ago", score: 94, status: "warning", findings: "Accessibility features need improvement for visual impairments" },
  { demographic: "Language", scanDate: "5 days ago", score: 92, status: "warning", findings: "AI performance lower for non-native English speakers" },
  { demographic: "Age", scanDate: "2 days ago", score: 96, status: "fair", findings: "AI recommendations consistent across grade levels" },
];

const privacyCompliance = [
  { standard: "FERPA", status: "compliant", score: 100, lastCheck: "1 day ago", details: "Full compliance with Family Educational Rights and Privacy Act" },
  { standard: "GDPR", status: "compliant", score: 98, lastCheck: "3 days ago", details: "Data protection and privacy regulations met" },
  { standard: "COPPA", status: "compliant", score: 99, lastCheck: "1 week ago", details: "Children's Online Privacy Protection Act compliance verified" },
  { standard: "SOC 2", status: "compliant", score: 97, lastCheck: "2 weeks ago", details: "Security, availability, and confidentiality controls in place" },
];

const decisionAuditTrail = [
  { id: 1, decision: "Student Risk Flag", aiAction: "Flagged student for academic intervention", humanReview: "Approved by counselor", timestamp: "2 hours ago", ethical: true, riskLevel: "low" },
  { id: 2, decision: "Grade Prediction", aiAction: "Predicted final grade based on performance", humanReview: "Teacher validated prediction", timestamp: "5 hours ago", ethical: true, riskLevel: "low" },
  { id: 3, decision: "Resource Allocation", aiAction: "Recommended tutoring schedule", humanReview: "Department head approved", timestamp: "1 day ago", ethical: true, riskLevel: "low" },
  { id: 4, decision: "Parent Communication", aiAction: "Generated attendance warning email", humanReview: "Principal reviewed and sent", timestamp: "2 days ago", ethical: true, riskLevel: "medium" },
  { id: 5, decision: "Scholarship Recommendation", aiAction: "Recommended student for merit scholarship", humanReview: "Committee decision pending", timestamp: "3 days ago", ethical: true, riskLevel: "medium" },
];

const ethicsRulesEngine = [
  { rule: "Human-in-the-loop for critical decisions", status: "active", enforced: true, lastEnforced: "2 hours ago", violations: 0 },
  { rule: "Bias detection scans every 6 hours", status: "active", enforced: true, lastEnforced: "30 minutes ago", violations: 0 },
  { rule: "Privacy data anonymization for analytics", status: "active", enforced: true, lastEnforced: "1 hour ago", violations: 0 },
  { rule: "Explainability requirement for all AI decisions", status: "active", enforced: true, lastEnforced: "5 hours ago", violations: 0 },
  { rule: "Emergency override protocol for safety", status: "active", enforced: true, lastEnforced: "3 days ago", violations: 0 },
  { rule: "Regular ethics training for AI system", status: "active", enforced: true, lastEnforced: "1 week ago", violations: 0 },
  { rule: "Student consent for data processing", status: "active", enforced: true, lastEnforced: "2 days ago", violations: 0 },
  { rule: "Audit trail retention for 7 years", status: "active", enforced: true, lastEnforced: "1 day ago", violations: 0 },
];

export default function EthicsMonitorPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("principles");
  const [expandedPrinciple, setExpandedPrinciple] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/ethics-monitor" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Ethics Monitor"
          subtitle="Self-governance and ethical compliance monitoring for the AI itself"
          actions={
            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-canvas border border-hairline rounded-lg text-xs text-ink-muted">
              <Download className="h-3.5 w-3.5" />
              Export Ethics Report
            </button>
          }
        />

        <div className="p-6">
          {/* Stats Overview */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
            <div className="bg-surface rounded-xl border border-hairline p-4">
              <div className="flex items-center gap-2 mb-2">
                <Shield className="h-4 w-4 text-emerald-500" />
                <span className="text-xs text-ink-muted">Overall Ethics Score</span>
              </div>
              <div className="text-2xl font-medium text-ink">96.4</div>
              <div className="text-xs text-emerald-500">/100</div>
            </div>
            <div className="bg-surface rounded-xl border border-hairline p-4">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="h-4 w-4 text-amber-500" />
                <span className="text-xs text-ink-muted">Violations Detected</span>
              </div>
              <div className="text-2xl font-medium text-ink">7</div>
              <div className="text-xs text-emerald-500">All resolved</div>
            </div>
            <div className="bg-surface rounded-xl border border-hairline p-4">
              <div className="flex items-center gap-2 mb-2">
                <Lock className="h-4 w-4 text-blue-500" />
                <span className="text-xs text-ink-muted">Privacy Score</span>
              </div>
              <div className="text-2xl font-medium text-ink">98.2%</div>
              <div className="text-xs text-emerald-500">+0.3% this week</div>
            </div>
            <div className="bg-surface rounded-xl border border-hairline p-4">
              <div className="flex items-center gap-2 mb-2">
                <Eye className="h-4 w-4 text-purple-500" />
                <span className="text-xs text-ink-muted">Transparency Index</span>
              </div>
              <div className="text-2xl font-medium text-ink">94.1%</div>
              <div className="text-xs text-emerald-500">+1.2% this week</div>
            </div>
            <div className="bg-surface rounded-xl border border-hairline p-4">
              <div className="flex items-center gap-2 mb-2">
                <Scale className="h-4 w-4 text-rose-500" />
                <span className="text-xs text-ink-muted">Bias Incidents</span>
              </div>
              <div className="text-2xl font-medium text-ink">3</div>
              <div className="text-xs text-amber-500">Low-severity</div>
            </div>
            <div className="bg-surface rounded-xl border border-hairline p-4">
              <div className="flex items-center gap-2 mb-2">
                <ClipboardCheck className="h-4 w-4 text-emerald-500" />
                <span className="text-xs text-ink-muted">Audit Coverage</span>
              </div>
              <div className="text-2xl font-medium text-ink">100%</div>
              <div className="text-xs text-emerald-500">Full coverage</div>
            </div>
          </div>

          {/* Ethics Shield Visual */}
          <div className="bg-surface rounded-xl border border-hairline p-6 mb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 flex items-center justify-center">
                  <Shield className="h-8 w-8 text-emerald-500" />
                </div>
                <div>
                  <h3 className="text-lg font-medium text-ink mb-1">Ethical Compliance Shield</h3>
                  <p className="text-sm text-ink-muted">Active monitoring across 8 ethical principles</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-4xl font-medium text-emerald-500">96.4</div>
                <div className="text-sm text-emerald-500 font-medium flex items-center gap-1 justify-end">
                  <CheckCircle className="h-4 w-4" />
                  Fully Compliant
                </div>
              </div>
            </div>
            <div className="grid grid-cols-8 gap-3 mt-6">
              {ethicalPrinciples.map((p) => (
                <div key={p.id} className="text-center">
                  <div className="w-full h-2 bg-canvas rounded-full mb-2">
                    <div
                      className={`h-full rounded-full ${p.compliance >= 97 ? "bg-emerald-500" : p.compliance >= 95 ? "bg-amber-500" : "bg-rose-500"}`}
                      style={{ width: `${p.compliance}%` }}
                    />
                  </div>
                  <div className="text-[10px] text-ink-muted leading-tight">{p.name}</div>
                  <div className="text-xs font-medium text-ink">{p.compliance}%</div>
                </div>
              ))}
            </div>
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-1 bg-surface rounded-xl border border-hairline p-1 mb-6 w-fit">
            {[
              { id: "principles", label: "Ethical Principles" },
              { id: "violations", label: "Ethics Violations" },
              { id: "bias", label: "Bias Audit" },
              { id: "privacy", label: "Privacy Compliance" },
              { id: "audit", label: "Decision Audit" },
              { id: "rules", label: "Rules Engine" },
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

          {/* Principles Tab */}
          {activeTab === "principles" && (
            <div className="space-y-3">
              {ethicalPrinciples.map((principle) => (
                <div key={principle.id} className="bg-surface rounded-xl border border-hairline overflow-hidden">
                  <button
                    onClick={() => setExpandedPrinciple(expandedPrinciple === principle.id ? null : principle.id)}
                    className="w-full px-5 py-4 flex items-center justify-between hover:bg-canvas/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      {principle.status === "excellent" ? (
                        <CheckCircle className="h-5 w-5 text-emerald-500" />
                      ) : principle.status === "good" ? (
                        <CheckCircle className="h-5 w-5 text-blue-500" />
                      ) : (
                        <AlertTriangle className="h-5 w-5 text-amber-500" />
                      )}
                      <div className="text-left">
                        <h4 className="text-sm font-medium text-ink">{principle.name}</h4>
                        <p className="text-xs text-ink-muted">Compliance: {principle.compliance}% &middot; Last audit: {principle.lastAudit}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {principle.violations > 0 && (
                        <span className="px-2 py-0.5 bg-amber-500/10 text-amber-500 text-xs font-medium rounded">
                          {principle.violations} violations
                        </span>
                      )}
                      <span className={`px-2 py-0.5 rounded text-xs font-medium capitalize ${
                        principle.status === "excellent" ? "bg-emerald-500/10 text-emerald-500" :
                        principle.status === "good" ? "bg-blue-500/10 text-blue-500" :
                        "bg-amber-500/10 text-amber-500"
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
                        <button className="text-xs text-emerald-500 hover:underline">View Full Policy</button>
                        <span className="text-ink-tertiary">&middot;</span>
                        <button className="text-xs text-emerald-500 hover:underline">Run Audit</button>
                      </div>
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Violations Tab */}
          {activeTab === "violations" && (
            <div className="bg-surface rounded-xl border border-hairline">
              <div className="px-5 py-4 border-b border-hairline flex items-center justify-between">
                <h3 className="font-medium text-ink">Ethics Violations Log</h3>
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
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Type</th>
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Severity</th>
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Description</th>
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Affected</th>
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Detected</th>
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Resolved</th>
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ethicsViolations.map((violation) => (
                      <tr key={violation.id} className="border-b border-hairline/50 hover:bg-canvas/50">
                        <td className="px-5 py-3 text-sm font-medium text-ink">{violation.type}</td>
                        <td className="px-5 py-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-medium capitalize ${
                            violation.severity === "low" ? "bg-emerald-500/10 text-emerald-500" :
                            violation.severity === "medium" ? "bg-amber-500/10 text-amber-500" :
                            "bg-rose-500/10 text-rose-500"
                          }`}>
                            {violation.severity}
                          </span>
                        </td>
                        <td className="px-5 py-3 text-xs text-ink-muted max-w-[200px] truncate">{violation.description}</td>
                        <td className="px-5 py-3 text-xs text-ink-muted">{violation.affected}</td>
                        <td className="px-5 py-3 text-xs text-ink-muted">{violation.detectedAt}</td>
                        <td className="px-5 py-3 text-xs text-ink-muted">{violation.resolvedAt}</td>
                        <td className="px-5 py-3">
                          <CheckCircle className="h-4 w-4 text-emerald-500" />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Bias Audit Tab */}
          {activeTab === "bias" && (
            <div className="space-y-4">
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Scale className="h-5 w-5 text-emerald-500" />
                  <h3 className="font-medium text-ink">Bias Audit Results</h3>
                </div>
                <p className="text-sm text-ink-muted mb-4">Continuous monitoring for fairness across demographics.</p>
                <div className="space-y-4">
                  {biasAuditResults.map((result) => (
                    <div key={result.demographic} className="p-4 bg-canvas rounded-xl">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-ink">{result.demographic}</span>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                            result.status === "fair" ? "bg-emerald-500/10 text-emerald-500" : "bg-amber-500/10 text-amber-500"
                          }`}>
                            {result.status === "fair" ? "Fair" : "Warning"}
                          </span>
                        </div>
                        <span className="text-sm font-medium text-ink">{result.score}%</span>
                      </div>
                      <div className="w-full h-2 bg-surface rounded-full mb-2">
                        <div
                          className={`h-full rounded-full ${result.score >= 95 ? "bg-emerald-500" : result.score >= 85 ? "bg-amber-500" : "bg-rose-500"}`}
                          style={{ width: `${result.score}%` }}
                        />
                      </div>
                      <p className="text-xs text-ink-muted">{result.findings}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Privacy Compliance Tab */}
          {activeTab === "privacy" && (
            <div className="bg-surface rounded-xl border border-hairline p-5">
              <div className="flex items-center gap-2 mb-4">
                <Lock className="h-5 w-5 text-emerald-500" />
                <h3 className="font-medium text-ink">Privacy Compliance Status</h3>
              </div>
              <p className="text-sm text-ink-muted mb-4">Data protection standards compliance across regulatory frameworks.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {privacyCompliance.map((standard) => (
                  <div key={standard.standard} className="p-4 bg-canvas rounded-xl">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-ink">{standard.standard}</span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-emerald-500/10 text-emerald-500">
                          {standard.status}
                        </span>
                      </div>
                      <span className="text-sm font-medium text-ink">{standard.score}%</span>
                    </div>
                    <div className="w-full h-2 bg-surface rounded-full mb-2">
                      <div
                        className="h-full rounded-full bg-emerald-500"
                        style={{ width: `${standard.score}%` }}
                      />
                    </div>
                    <p className="text-xs text-ink-muted">{standard.details}</p>
                    <p className="text-[10px] text-ink-tertiary mt-2">Last check: {standard.lastCheck}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Decision Audit Tab */}
          {activeTab === "audit" && (
            <div className="bg-surface rounded-xl border border-hairline">
              <div className="px-5 py-4 border-b border-hairline flex items-center justify-between">
                <h3 className="font-medium text-ink">Ethically-Sensitive Decision Audit Trail</h3>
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
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Decision</th>
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">AI Action</th>
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Human Review</th>
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Risk</th>
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Ethical</th>
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {decisionAuditTrail.map((log) => (
                      <tr key={log.id} className="border-b border-hairline/50 hover:bg-canvas/50">
                        <td className="px-5 py-3 text-sm font-medium text-ink">{log.decision}</td>
                        <td className="px-5 py-3 text-xs text-ink-muted max-w-[200px] truncate">{log.aiAction}</td>
                        <td className="px-5 py-3 text-xs text-ink-muted">{log.humanReview}</td>
                        <td className="px-5 py-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-medium capitalize ${
                            log.riskLevel === "low" ? "bg-emerald-500/10 text-emerald-500" :
                            log.riskLevel === "medium" ? "bg-amber-500/10 text-amber-500" :
                            "bg-rose-500/10 text-rose-500"
                          }`}>
                            {log.riskLevel}
                          </span>
                        </td>
                        <td className="px-5 py-3">
                          {log.ethical ? (
                            <CheckCircle className="h-4 w-4 text-emerald-500" />
                          ) : (
                            <AlertTriangle className="h-4 w-4 text-amber-500" />
                          )}
                        </td>
                        <td className="px-5 py-3 text-xs text-ink-muted">{log.timestamp}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Rules Engine Tab */}
          {activeTab === "rules" && (
            <div className="bg-surface rounded-xl border border-hairline p-5">
              <div className="flex items-center gap-2 mb-4">
                <Brain className="h-5 w-5 text-emerald-500" />
                <h3 className="font-medium text-ink">Ethics Rules Engine</h3>
              </div>
              <p className="text-sm text-ink-muted mb-4">Active enforcement rules ensuring ethical AI behavior.</p>
              <div className="space-y-3">
                {ethicsRulesEngine.map((rule, index) => (
                  <div key={index} className="p-4 bg-canvas rounded-xl flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${rule.enforced ? "bg-emerald-500" : "bg-amber-500"}`} />
                      <div>
                        <h4 className="text-sm font-medium text-ink">{rule.rule}</h4>
                        <p className="text-xs text-ink-muted">Last enforced: {rule.lastEnforced}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="px-2 py-0.5 rounded text-xs font-medium bg-emerald-500/10 text-emerald-500">
                        {rule.status}
                      </span>
                      {rule.violations > 0 && (
                        <span className="px-2 py-0.5 rounded text-xs font-medium bg-amber-500/10 text-amber-500">
                          {rule.violations} violations
                        </span>
                      )}
                      <CheckCircle className="h-4 w-4 text-emerald-500" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}