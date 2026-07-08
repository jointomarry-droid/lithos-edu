"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  DashboardSidebar,
  DashboardHeader,
} from "@/components/layout/DashboardSidebar";
import {
  Cpu,
  Play,
  Pause,
  Download,
  Upload,
  Plus,
  Trash2,
  Eye,
  CheckCircle,
  Clock,
  TrendingUp,
  AlertTriangle,
  RefreshCw,
  Database,
  FileText,
  Settings,
  Zap,
  BarChart3,
  Layers,
  GitBranch,
} from "lucide-react";

const models = [
  { id: 1, name: "Lithos Report Comment v2", baseModel: "GPT-4o Mini", status: "deployed", accuracy: 94.2, trainingSamples: 5000, epochs: 10, lastTrained: "3 days ago", size: "124 MB" },
  { id: 2, name: "Student Risk Predictor v1", baseModel: "Llama 3 8B", status: "training", accuracy: 89.5, trainingSamples: 12000, epochs: 15, lastTrained: "In progress...", size: "4.2 GB" },
  { id: 3, name: "Parent Email Generator v1", baseModel: "Claude 3 Haiku", status: "ready", accuracy: 91.8, trainingSamples: 3000, epochs: 8, lastTrained: "1 week ago", size: "89 MB" },
  { id: 4, name: "Quiz Difficulty Calibrator v1", baseModel: "Mistral 7B", status: "ready", accuracy: 87.3, trainingSamples: 800, epochs: 20, lastTrained: "2 weeks ago", size: "2.1 GB" },
];

const datasets = [
  { name: "Report Card Comments", samples: 15000, size: "24 MB", format: "JSONL", lastUpdated: "3 days ago" },
  { name: "Student Performance Records", samples: 45000, size: "156 MB", format: "CSV", lastUpdated: "1 week ago" },
  { name: "Parent Email Responses", samples: 8000, size: "12 MB", format: "JSONL", lastUpdated: "2 weeks ago" },
  { name: "Quiz Questions & Answers", samples: 3500, size: "8 MB", format: "JSONL", lastUpdated: "1 month ago" },
  { name: "Student Risk Labels", samples: 12000, size: "45 MB", format: "CSV", lastUpdated: "5 days ago" },
];

const trainingJobs = [
  { id: "JOB-001", model: "Student Risk Predictor v1", status: "running", progress: 67, epoch: "10/15", loss: 0.032, accuracy: 89.5, eta: "2h 15m", started: "3 hours ago" },
  { id: "JOB-002", model: "Report Comment v2", status: "completed", progress: 100, epoch: "10/10", loss: 0.018, accuracy: 94.2, eta: "Done", started: "3 days ago" },
  { id: "JOB-003", model: "Quiz Difficulty v1", status: "completed", progress: 100, epoch: "20/20", loss: 0.045, accuracy: 87.3, eta: "Done", started: "2 weeks ago" },
];

export default function TrainingPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("models");

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/training" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Training & Fine-tuning"
          subtitle="Fine-tune models on school-specific data"
          actions={
            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-fin-orange text-white rounded-lg text-xs font-medium">
              <Plus className="h-3.5 w-3.5" />
              New Training Job
            </button>
          }
        />

        <div className="p-6">
          {/* Tabs */}
          <div className="flex items-center gap-1 bg-surface rounded-xl border border-hairline p-1 mb-6 w-fit">
            {[
              { id: "models", label: "Fine-tuned Models" },
              { id: "datasets", label: "Datasets" },
              { id: "jobs", label: "Training Jobs" },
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

          {/* Models tab */}
          {activeTab === "models" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {models.map((model) => (
                <div key={model.id} className="bg-surface rounded-xl border border-hairline p-5">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-sm font-medium text-ink">{model.name}</h3>
                      <p className="text-xs text-ink-muted">Base: {model.baseModel}</p>
                    </div>
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                      model.status === "deployed" ? "bg-semantic-success/10 text-semantic-success" :
                      model.status === "training" ? "bg-fin-orange/10 text-fin-orange" : "bg-report-blue/10 text-report-blue"
                    }`}>
                      {model.status}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="bg-canvas rounded-lg p-2.5">
                      <div className="text-[10px] text-ink-muted">Accuracy</div>
                      <div className="text-sm font-medium text-ink">{model.accuracy}%</div>
                    </div>
                    <div className="bg-canvas rounded-lg p-2.5">
                      <div className="text-[10px] text-ink-muted">Training Samples</div>
                      <div className="text-sm font-medium text-ink">{model.trainingSamples.toLocaleString()}</div>
                    </div>
                    <div className="bg-canvas rounded-lg p-2.5">
                      <div className="text-[10px] text-ink-muted">Epochs</div>
                      <div className="text-sm font-medium text-ink">{model.epochs}</div>
                    </div>
                    <div className="bg-canvas rounded-lg p-2.5">
                      <div className="text-[10px] text-ink-muted">Model Size</div>
                      <div className="text-sm font-medium text-ink">{model.size}</div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-ink-muted mb-3">
                    <span>Last trained: {model.lastTrained}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="flex-1 flex items-center justify-center gap-1.5 py-1.5 bg-canvas border border-hairline rounded-lg text-xs font-medium text-ink-muted hover:text-ink transition-colors">
                      <Eye className="h-3.5 w-3.5" />
                      View
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-1.5 py-1.5 bg-ink text-white rounded-lg text-xs font-medium">
                      <Play className="h-3.5 w-3.5" />
                      Deploy
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Datasets tab */}
          {activeTab === "datasets" && (
            <div className="bg-surface rounded-xl border border-hairline">
              <div className="px-5 py-4 border-b border-hairline flex items-center justify-between">
                <h3 className="font-medium text-ink">Training Datasets</h3>
                <button className="flex items-center gap-1.5 px-3 py-1.5 bg-fin-orange text-white rounded-lg text-xs font-medium">
                  <Upload className="h-3.5 w-3.5" />
                  Upload Dataset
                </button>
              </div>
              <div className="divide-y divide-hairline/50">
                {datasets.map((ds) => (
                  <div key={ds.name} className="px-5 py-4 hover:bg-canvas/50 transition-colors flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-canvas flex items-center justify-center">
                        <Database className="h-5 w-5 text-ink-muted" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-ink">{ds.name}</div>
                        <div className="text-xs text-ink-muted">{ds.samples.toLocaleString()} samples &middot; {ds.size} &middot; {ds.format}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-ink-muted">{ds.lastUpdated}</span>
                      <button className="p-1.5 rounded-md hover:bg-canvas text-ink-tertiary hover:text-ink-muted">
                        <Eye className="h-4 w-4" />
                      </button>
                      <button className="p-1.5 rounded-md hover:bg-canvas text-ink-tertiary hover:text-semantic-error">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Training Jobs tab */}
          {activeTab === "jobs" && (
            <div className="space-y-4">
              {trainingJobs.map((job) => (
                <div key={job.id} className="bg-surface rounded-xl border border-hairline p-5">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${job.status === "running" ? "bg-fin-orange animate-pulse" : "bg-semantic-success"}`} />
                      <div>
                        <h3 className="text-sm font-medium text-ink">{job.model}</h3>
                        <p className="text-xs text-ink-muted">{job.id} &middot; Started {job.started}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {job.status === "running" && (
                        <button className="p-1.5 rounded-md hover:bg-canvas text-ink-muted">
                          <Pause className="h-4 w-4" />
                        </button>
                      )}
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                        job.status === "running" ? "bg-fin-orange/10 text-fin-orange" : "bg-semantic-success/10 text-semantic-success"
                      }`}>
                        {job.status}
                      </span>
                    </div>
                  </div>
                  <div className="mb-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-ink-muted">Progress: {job.epoch}</span>
                      <span className="text-xs font-medium text-ink">{job.progress}%</span>
                    </div>
                    <div className="w-full h-2 bg-canvas rounded-full">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${job.status === "running" ? "bg-fin-orange" : "bg-semantic-success"}`}
                        style={{ width: `${job.progress}%` }}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-4 gap-3">
                    <div className="bg-canvas rounded-lg p-2.5 text-center">
                      <div className="text-[10px] text-ink-muted">Loss</div>
                      <div className="text-xs font-medium text-ink">{job.loss}</div>
                    </div>
                    <div className="bg-canvas rounded-lg p-2.5 text-center">
                      <div className="text-[10px] text-ink-muted">Accuracy</div>
                      <div className="text-xs font-medium text-ink">{job.accuracy}%</div>
                    </div>
                    <div className="bg-canvas rounded-lg p-2.5 text-center">
                      <div className="text-[10px] text-ink-muted">ETA</div>
                      <div className="text-xs font-medium text-ink">{job.eta}</div>
                    </div>
                    <div className="bg-canvas rounded-lg p-2.5 text-center">
                      <div className="text-[10px] text-ink-muted">Status</div>
                      <div className="text-xs font-medium text-ink capitalize">{job.status}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
