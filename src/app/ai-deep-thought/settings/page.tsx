"use client";

import { useState } from "react";
import {
  DashboardSidebar,
  DashboardHeader,
} from "@/components/layout/DashboardSidebar";
import {
  Settings,
  Key,
  Shield,
  Brain,
  Zap,
  Database,
  Globe,
  Bell,
  Lock,
  Eye,
  EyeOff,
  Save,
  CheckCircle,
  AlertTriangle,
  RefreshCw,
  Plus,
  Trash2,
  Copy,
} from "lucide-react";

const providers = [
  { name: "OpenAI", status: "configured", models: ["GPT-4o", "GPT-4o Mini", "GPT-3.5 Turbo"], key: "sk-...abc", usage: "$2,140/mo" },
  { name: "Anthropic", status: "configured", models: ["Claude 3.5 Sonnet", "Claude 3 Haiku"], key: "sk-...xyz", usage: "$1,230/mo" },
  { name: "Google Gemini", status: "configured", models: ["Gemini Pro", "Gemini Flash"], key: "AI...def", usage: "$520/mo" },
  { name: "Groq", status: "configured", models: ["Llama 3 70B", "Mixtral 8x7B"], key: "gsk_...ghi", usage: "$180/mo" },
  { name: "Ollama", status: "active", models: ["Mistral 7B", "Llama 3 8B", "Phi-3"], key: "local", usage: "$0/mo" },
  { name: "DeepSeek", status: "not-configured", models: ["DeepSeek V3", "DeepSeek Coder"], key: "", usage: "$0/mo" },
  { name: "Hugging Face", status: "not-configured", models: ["Various"], key: "", usage: "$0/mo" },
];

const rateLimits = [
  { endpoint: "AI Chat", limit: "1000 req/min", current: 342, status: "ok" },
  { endpoint: "Report Generation", limit: "100 req/min", current: 23, status: "ok" },
  { endpoint: "Predictions", limit: "500 req/min", current: 156, status: "ok" },
  { endpoint: "Knowledge Base", limit: "2000 req/min", current: 890, status: "ok" },
  { endpoint: "Agents", limit: "100 req/min", current: 89, status: "ok" },
  { endpoint: "Embeddings", limit: "500 req/min", current: 478, status: "warning" },
];

const promptTemplates = [
  { id: 1, name: "Report Card Comment", category: "Academic", model: "GPT-4o", version: "v2.1", lastUpdated: "3 days ago" },
  { id: 2, name: "Parent Email", category: "Communication", model: "Claude 3.5", version: "v1.4", lastUpdated: "1 week ago" },
  { id: 3, name: "Lesson Plan Generator", category: "Teaching", model: "GPT-4o", version: "v3.0", lastUpdated: "2 days ago" },
  { id: 4, name: "Quiz Generator", category: "Assessment", model: "Gemini Pro", version: "v1.2", lastUpdated: "5 days ago" },
  { id: 5, name: "Student Summary", category: "Analytics", model: "Claude 3.5", version: "v2.0", lastUpdated: "1 day ago" },
  { id: 6, name: "Behavioral Analysis", category: "Wellness", model: "GPT-4o", version: "v1.1", lastUpdated: "2 weeks ago" },
];

export default function AISettingsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("providers");
  const [showKeys, setShowKeys] = useState<Record<string, boolean>>({});

  const toggleKey = (provider: string) => {
    setShowKeys((prev) => ({ ...prev, [provider]: !prev[provider] }));
  };

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/settings" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Settings"
          subtitle="Configure AI providers, models, and policies"
          actions={
            <button className="flex items-center gap-2 px-3 py-1.5 bg-ink text-white rounded-lg text-xs font-medium">
              <Save className="h-3.5 w-3.5" />
              Save Changes
            </button>
          }
        />

        <div className="p-6">
          {/* Tabs */}
          <div className="flex items-center gap-1 bg-surface rounded-xl border border-hairline p-1 mb-6 w-fit">
            {[
              { id: "providers", label: "Providers", icon: Globe },
              { id: "limits", label: "Rate Limits", icon: Zap },
              { id: "prompts", label: "Prompt Templates", icon: Brain },
              { id: "security", label: "Security", icon: Shield },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium transition-colors ${
                  activeTab === tab.id ? "bg-ink text-white" : "text-ink-muted hover:text-ink"
                }`}
              >
                <tab.icon className="h-3.5 w-3.5" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Providers Tab */}
          {activeTab === "providers" && (
            <div className="space-y-4">
              <div className="bg-surface rounded-xl border border-hairline">
                <div className="px-5 py-4 border-b border-hairline flex items-center justify-between">
                  <h3 className="font-medium text-ink">AI Providers</h3>
                  <button className="flex items-center gap-2 px-3 py-1.5 bg-fin-orange text-white rounded-lg text-xs font-medium">
                    <Plus className="h-3.5 w-3.5" />
                    Add Provider
                  </button>
                </div>
                <div className="divide-y divide-hairline/50">
                  {providers.map((provider) => (
                    <div key={provider.name} className="px-5 py-4 hover:bg-canvas/50 transition-colors">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className={`w-2 h-2 rounded-full ${
                            provider.status === "configured" ? "bg-semantic-success" :
                            provider.status === "active" ? "bg-semantic-success" : "bg-ink-tertiary"
                          }`} />
                          <div>
                            <h4 className="text-sm font-medium text-ink">{provider.name}</h4>
                            <p className="text-xs text-ink-muted">{provider.models.join(", ")}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-xs text-ink-muted">{provider.usage}</span>
                          {provider.status === "not-configured" ? (
                            <button className="px-3 py-1.5 bg-canvas border border-hairline rounded-lg text-xs font-medium text-ink-muted hover:text-ink transition-colors">
                              Configure
                            </button>
                          ) : (
                            <span className="text-xs text-semantic-success font-medium flex items-center gap-1">
                              <CheckCircle className="h-3.5 w-3.5" />
                              Active
                            </span>
                          )}
                        </div>
                      </div>
                      {provider.key && (
                        <div className="flex items-center gap-2 ml-5">
                          <code className="text-xs font-mono text-ink-muted bg-canvas px-2 py-1 rounded">
                            {showKeys[provider.name] ? provider.key : "••••••••••••••••"}
                          </code>
                          <button
                            onClick={() => toggleKey(provider.name)}
                            className="p-1 rounded hover:bg-canvas text-ink-tertiary hover:text-ink-muted"
                          >
                            {showKeys[provider.name] ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                          </button>
                          <button className="p-1 rounded hover:bg-canvas text-ink-tertiary hover:text-ink-muted">
                            <Copy className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Model preferences */}
              <div className="bg-surface rounded-xl border border-hairline p-6">
                <h3 className="font-medium text-ink mb-4">Default Model Preferences</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    { task: "AI Chat", model: "GPT-4o", fallback: "Claude 3.5" },
                    { task: "Report Generation", model: "Claude 3.5", fallback: "GPT-4o" },
                    { task: "Predictions", model: "GPT-4o Mini", fallback: "Gemini Pro" },
                    { task: "Embeddings", model: "text-embedding-3-small", fallback: "Local" },
                    { task: "Code Generation", model: "GPT-4o", fallback: "DeepSeek V3" },
                    { task: "Summarization", model: "Claude 3.5 Haiku", fallback: "GPT-4o Mini" },
                  ].map((pref) => (
                    <div key={pref.task} className="bg-canvas rounded-lg p-4">
                      <div className="text-xs text-ink-muted mb-2">{pref.task}</div>
                      <div className="text-sm font-medium text-ink mb-1">Primary: {pref.model}</div>
                      <div className="text-xs text-ink-tertiary">Fallback: {pref.fallback}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Rate Limits Tab */}
          {activeTab === "limits" && (
            <div className="bg-surface rounded-xl border border-hairline">
              <div className="px-5 py-4 border-b border-hairline">
                <h3 className="font-medium text-ink">Rate Limits</h3>
              </div>
              <div className="divide-y divide-hairline/50">
                {rateLimits.map((limit) => (
                  <div key={limit.endpoint} className="px-5 py-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-ink">{limit.endpoint}</span>
                      <span className="text-xs text-ink-muted">{limit.limit}</span>
                    </div>
                    <div className="w-full h-2 bg-canvas rounded-full">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          limit.current / 1000 > 0.8 ? "bg-fin-orange" : "bg-semantic-success"
                        }`}
                        style={{ width: `${Math.min((limit.current / 1000) * 100, 100)}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between mt-1">
                      <span className="text-xs text-ink-muted">{limit.current} / 1,000 requests</span>
                      {limit.status === "warning" && (
                        <span className="text-xs text-fin-orange flex items-center gap-1">
                          <AlertTriangle className="h-3 w-3" />
                          Approaching limit
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Prompt Templates Tab */}
          {activeTab === "prompts" && (
            <div className="bg-surface rounded-xl border border-hairline">
              <div className="px-5 py-4 border-b border-hairline flex items-center justify-between">
                <h3 className="font-medium text-ink">Prompt Templates</h3>
                <button className="flex items-center gap-2 px-3 py-1.5 bg-fin-orange text-white rounded-lg text-xs font-medium">
                  <Plus className="h-3.5 w-3.5" />
                  New Template
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-hairline">
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Name</th>
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Category</th>
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Model</th>
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Version</th>
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Updated</th>
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {promptTemplates.map((template) => (
                      <tr key={template.id} className="border-b border-hairline/50 hover:bg-canvas/50">
                        <td className="px-5 py-3 text-sm font-medium text-ink">{template.name}</td>
                        <td className="px-5 py-3">
                          <span className="px-2 py-1 bg-canvas rounded text-xs text-ink-muted">{template.category}</span>
                        </td>
                        <td className="px-5 py-3 text-sm text-ink-muted">{template.model}</td>
                        <td className="px-5 py-3 text-xs font-mono text-ink-muted">{template.version}</td>
                        <td className="px-5 py-3 text-xs text-ink-muted">{template.lastUpdated}</td>
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-1">
                            <button className="p-1.5 rounded-md hover:bg-canvas text-ink-tertiary hover:text-ink-muted">
                              <Eye className="h-3.5 w-3.5" />
                            </button>
                            <button className="p-1.5 rounded-md hover:bg-canvas text-ink-tertiary hover:text-ink-muted">
                              <Copy className="h-3.5 w-3.5" />
                            </button>
                            <button className="p-1.5 rounded-md hover:bg-canvas text-ink-tertiary hover:text-semantic-error">
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Security Tab */}
          {activeTab === "security" && (
            <div className="space-y-6">
              <div className="bg-surface rounded-xl border border-hairline p-6">
                <h3 className="font-medium text-ink mb-4">AI Security Policies</h3>
                <div className="space-y-4">
                  {[
                    { label: "Enable PII Detection", description: "Automatically detect and mask personally identifiable information in AI inputs", enabled: true },
                    { label: "Prompt Injection Protection", description: "Block attempts to manipulate AI behavior through malicious prompts", enabled: true },
                    { label: "Content Moderation", description: "Filter inappropriate or harmful content in AI responses", enabled: true },
                    { label: "Hallucination Detection", description: "Flag AI responses that may contain factual inaccuracies", enabled: true },
                    { label: "Response Approval Workflow", description: "Require human approval before publishing AI-generated content", enabled: false },
                    { label: "Audit Logging", description: "Log all AI interactions for compliance and review", enabled: true },
                  ].map((policy) => (
                    <div key={policy.label} className="flex items-center justify-between p-4 bg-canvas rounded-lg">
                      <div>
                        <div className="text-sm font-medium text-ink">{policy.label}</div>
                        <div className="text-xs text-ink-muted mt-0.5">{policy.description}</div>
                      </div>
                      <div className={`w-10 h-6 rounded-full relative cursor-pointer transition-colors ${
                        policy.enabled ? "bg-fin-orange" : "bg-ink-tertiary/30"
                      }`}>
                        <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                          policy.enabled ? "left-5" : "left-1"
                        }`} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-surface rounded-xl border border-hairline p-6">
                <h3 className="font-medium text-ink mb-4">API Key Security</h3>
                <div className="bg-canvas rounded-lg p-4 flex items-start gap-3">
                  <Lock className="h-5 w-5 text-fin-orange flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-ink mb-2">All API keys are encrypted at rest using AES-256 and are never exposed in client-side code.</p>
                    <p className="text-xs text-ink-muted">Keys are stored in environment variables and accessed only through server-side route handlers. Rate limiting and IP whitelisting are enforced at the API gateway level.</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
