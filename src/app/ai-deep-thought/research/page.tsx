"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  DashboardSidebar,
  DashboardHeader,
} from "@/components/layout/DashboardSidebar";
import {
  FlaskConical,
  Play,
  Pause,
  BarChart3,
  TrendingUp,
  TrendingDown,
  CheckCircle,
  Clock,
  Target,
  Zap,
  Download,
  Plus,
  Eye,
  Trash2,
  GitBranch,
  Award,
  AlertTriangle,
  RefreshCw,
  Filter,
  Sparkles,
} from "lucide-react";

const experiments = [
  { id: "EXP-001", name: "Report Card Comment Quality", status: "completed", metric: "Human Preference Score", baseline: 72, current: 89, improvement: "+23.6%", models: ["GPT-4o", "Claude 3.5"], samples: 500, duration: "3 days" },
  { id: "EXP-002", name: "Student Risk Prediction Accuracy", status: "running", metric: "F1 Score", baseline: 0.82, current: 0.91, improvement: "+11%", models: ["GPT-4o Mini", "Fine-tuned Llama"], samples: 2000, duration: "5 days" },
  { id: "EXP-003", name: "Parent Email Tone Analysis", status: "completed", metric: "Sentiment Accuracy", baseline: 85, current: 94, improvement: "+10.6%", models: ["Claude 3.5", "Gemini Pro"], samples: 300, duration: "2 days" },
  { id: "EXP-004", name: "Quiz Generation Difficulty Calibration", status: "completed", metric: "Difficulty Match %", baseline: 68, current: 87, improvement: "+27.9%", models: ["GPT-4o", "Mistral Large"], samples: 150, duration: "4 days" },
  { id: "EXP-005", name: "OCR Accuracy on Handwritten Forms", status: "failed", metric: "Character Error Rate", baseline: 12.5, current: 15.2, improvement: "-21.6%", models: ["GPT-4 Vision", "Custom OCR"], samples: 1000, duration: "1 week" },
];

const abTests = [
  { id: "AB-001", name: "Report Card Opening Lines", variantA: { label: "Traditional", score: 78 }, variantB: { label: "AI-Generated", score: 92 }, winner: "B", confidence: 97, status: "completed" },
  { id: "AB-002", name: "Parent Notification Timing", variantA: { label: "Immediate", score: 65 }, variantB: { label: "Batched Daily", score: 81 }, winner: "B", confidence: 94, status: "completed" },
  { id: "AB-003", name: "Student Feedback Format", variantA: { label: "Text Only", score: 71 }, variantB: { label: "Text + Emoji", score: 85 }, winner: "B", confidence: 99, status: "completed" },
];

const modelEvaluation = [
  { model: "GPT-4o", accuracy: 94.2, latency: 280, cost: "$0.005/1k", quality: 9.2, overall: 9.1 },
  { model: "Claude 3.5 Sonnet", accuracy: 93.8, latency: 310, cost: "$0.003/1k", quality: 9.4, overall: 9.0 },
  { model: "Gemini Pro", accuracy: 91.5, latency: 290, cost: "$0.0005/1k", quality: 8.7, overall: 8.8 },
  { model: "Llama 3 70B (Fine-tuned)", accuracy: 90.2, latency: 150, cost: "$0.0005/1k", quality: 8.5, overall: 8.6 },
  { model: "GPT-4o Mini", accuracy: 88.5, latency: 95, cost: "$0.00015/1k", quality: 8.1, overall: 8.4 },
];

export default function ResearchPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("experiments");

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/research" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Research Lab"
          subtitle="Experiments, A/B testing, and model evaluation"
          actions={
            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-fin-orange text-white rounded-lg text-xs font-medium">
              <Plus className="h-3.5 w-3.5" />
              New Experiment
            </button>
          }
        />

        <div className="p-6">
          {/* Tabs */}
          <div className="flex items-center gap-1 bg-surface rounded-xl border border-hairline p-1 mb-6 w-fit">
            {[
              { id: "experiments", label: "Experiments" },
              { id: "ab-tests", label: "A/B Tests" },
              { id: "evaluation", label: "Model Evaluation" },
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

          {/* Experiments tab */}
          {activeTab === "experiments" && (
            <div className="space-y-4">
              {experiments.map((exp) => (
                <div key={exp.id} className="bg-surface rounded-xl border border-hairline p-5">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${
                        exp.status === "completed" ? "bg-semantic-success" :
                        exp.status === "running" ? "bg-fin-orange animate-pulse" : "bg-semantic-error"
                      }`} />
                      <div>
                        <h3 className="text-sm font-medium text-ink">{exp.name}</h3>
                        <p className="text-xs text-ink-muted">{exp.id} &middot; {exp.samples} samples &middot; {exp.duration}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded text-xs font-medium capitalize ${
                        exp.status === "completed" ? "bg-semantic-success/10 text-semantic-success" :
                        exp.status === "running" ? "bg-fin-orange/10 text-fin-orange" : "bg-semantic-error/10 text-semantic-error"
                      }`}>
                        {exp.status}
                      </span>
                      <button className="p-1.5 rounded-md hover:bg-canvas text-ink-muted">
                        <Eye className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="bg-canvas rounded-lg p-3">
                      <div className="text-[10px] text-ink-muted mb-1">Metric</div>
                      <div className="text-xs font-medium text-ink">{exp.metric}</div>
                    </div>
                    <div className="bg-canvas rounded-lg p-3">
                      <div className="text-[10px] text-ink-muted mb-1">Baseline</div>
                      <div className="text-xs font-medium text-ink">{exp.baseline}</div>
                    </div>
                    <div className="bg-canvas rounded-lg p-3">
                      <div className="text-[10px] text-ink-muted mb-1">Current</div>
                      <div className="text-xs font-medium text-semantic-success">{exp.current} ({exp.improvement})</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-ink-muted">Models:</span>
                    {exp.models.map((m) => (
                      <span key={m} className="px-2 py-0.5 bg-canvas rounded text-[10px] text-ink-muted">{m}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* A/B Tests tab */}
          {activeTab === "ab-tests" && (
            <div className="space-y-4">
              {abTests.map((test) => (
                <div key={test.id} className="bg-surface rounded-xl border border-hairline p-5">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-sm font-medium text-ink">{test.name}</h3>
                      <p className="text-xs text-ink-muted">{test.id} &middot; {test.confidence}% confidence</p>
                    </div>
                    <span className="px-2 py-0.5 bg-semantic-success/10 text-semantic-success text-xs font-medium rounded capitalize">{test.status}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className={`rounded-xl p-4 border ${test.winner === "A" ? "border-semantic-success bg-semantic-success/5" : "border-hairline"}`}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-medium text-ink">Variant A: {test.variantA.label}</span>
                        {test.winner === "A" && <Award className="h-4 w-4 text-semantic-success" />}
                      </div>
                      <div className="text-3xl font-medium text-ink">{test.variantA.score}%</div>
                      <div className="w-full h-2 bg-canvas rounded-full mt-2">
                        <div className="h-full bg-ink/20 rounded-full" style={{ width: `${test.variantA.score}%` }} />
                      </div>
                    </div>
                    <div className={`rounded-xl p-4 border ${test.winner === "B" ? "border-semantic-success bg-semantic-success/5" : "border-hairline"}`}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-medium text-ink">Variant B: {test.variantB.label}</span>
                        {test.winner === "B" && <Award className="h-4 w-4 text-semantic-success" />}
                      </div>
                      <div className="text-3xl font-medium text-fin-orange">{test.variantB.score}%</div>
                      <div className="w-full h-2 bg-canvas rounded-full mt-2">
                        <div className="h-full bg-fin-orange rounded-full" style={{ width: `${test.variantB.score}%` }} />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Model Evaluation tab */}
          {activeTab === "evaluation" && (
            <div className="bg-surface rounded-xl border border-hairline overflow-hidden">
              <div className="px-5 py-4 border-b border-hairline">
                <h3 className="font-medium text-ink">Model Benchmark Results</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-hairline">
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Model</th>
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Accuracy</th>
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Latency</th>
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Cost</th>
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Quality (1-10)</th>
                      <th className="text-left text-xs font-medium text-ink-muted px-5 py-3">Overall</th>
                    </tr>
                  </thead>
                  <tbody>
                    {modelEvaluation.map((model, i) => (
                      <tr key={model.model} className={`border-b border-hairline/50 ${i === 0 ? "bg-fin-orange/5" : "hover:bg-canvas/50"}`}>
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-2">
                            {i === 0 && <span className="px-1.5 py-0.5 bg-fin-orange text-white text-[10px] font-medium rounded">Best</span>}
                            <span className="text-sm font-medium text-ink">{model.model}</span>
                          </div>
                        </td>
                        <td className="px-5 py-3 text-sm text-ink">{model.accuracy}%</td>
                        <td className="px-5 py-3 text-sm text-ink-muted">{model.latency}ms</td>
                        <td className="px-5 py-3 text-sm text-ink-muted">{model.cost}</td>
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-1">
                            <div className="w-16 h-1.5 bg-canvas rounded-full">
                              <div className="h-full bg-fin-orange rounded-full" style={{ width: `${model.quality * 10}%` }} />
                            </div>
                            <span className="text-xs text-ink">{model.quality}</span>
                          </div>
                        </td>
                        <td className="px-5 py-3 text-sm font-medium text-ink">{model.overall}</td>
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
