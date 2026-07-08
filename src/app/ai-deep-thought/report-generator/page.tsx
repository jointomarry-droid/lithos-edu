"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  DashboardSidebar,
  DashboardHeader,
} from "@/components/layout/DashboardSidebar";
import {
  FileText,
  Wand2,
  Download,
  Eye,
  RefreshCw,
  CheckCircle,
  Clock,
  Sparkles,
  Brain,
  GraduationCap,
  Mail,
  Award,
  BookOpen,
  Users,
  Calendar,
  File,
  ChevronDown,
  ChevronRight,
  Send,
  Copy,
} from "lucide-react";

const reportTypes = [
  {
    id: "report-card",
    title: "Report Cards",
    description: "AI-generated student report cards with personalized comments",
    icon: Award,
    color: "bg-fin-orange/10 text-fin-orange",
    templates: 4,
    lastUsed: "2 days ago",
  },
  {
    id: "parent-letter",
    title: "Parent Letters",
    description: "Automated parent communication with AI-written summaries",
    icon: Mail,
    color: "bg-report-blue/10 text-report-blue",
    templates: 6,
    lastUsed: "1 week ago",
  },
  {
    id: "progress-report",
    title: "Progress Reports",
    description: "Mid-term and quarterly progress analysis with predictions",
    icon: TrendingUp,
    color: "bg-report-green/10 text-report-green",
    templates: 3,
    lastUsed: "3 days ago",
  },
  {
    id: "certificate",
    title: "Certificates",
    description: "Achievement and completion certificates with templates",
    icon: GraduationCap,
    color: "bg-purple-500/10 text-purple-500",
    templates: 8,
    lastUsed: "1 month ago",
  },
  {
    id: "admin-report",
    title: "Administrative Reports",
    description: "Executive summaries, financial reports, and compliance docs",
    icon: FileText,
    color: "bg-ink/10 text-ink",
    templates: 5,
    lastUsed: "5 days ago",
  },
  {
    id: "custom",
    title: "Custom Report",
    description: "Build custom reports with AI assistance and data export",
    icon: Wand2,
    color: "bg-report-pink/10 text-report-pink",
    templates: 0,
    lastUsed: "Never",
  },
];

const recentGenerations = [
  { name: "Q3 Report Cards - Grade 10", type: "report-card", status: "completed", count: 245, time: "12 min ago", ai: true },
  { name: "Parent Meeting Letters", type: "parent-letter", status: "completed", count: 38, time: "2 hours ago", ai: true },
  { name: "Monthly Attendance Report", type: "admin-report", status: "completed", count: 1, time: "1 day ago", ai: false },
  { name: "Science Fair Certificates", type: "certificate", status: "generating", count: 52, time: "In progress...", ai: true },
  { name: "Mid-term Progress - Grade 12", type: "progress-report", status: "completed", count: 180, time: "3 days ago", ai: true },
];

const promptTemplates = [
  { name: "Report Card Comments", prompt: "Generate personalized report card comments for {student_name} in {subject} based on their performance data and attendance record.", category: "Academic" },
  { name: "Parent Update Email", prompt: "Write a professional email to {parent_name} about {student_name}'s recent progress in {subject}, highlighting strengths and areas for improvement.", category: "Communication" },
  { name: "Behavioral Summary", prompt: "Create a behavioral summary for {student_name} covering the period {start_date} to {end_date}, noting any incidents and positive contributions.", category: "Behavioral" },
  { name: "Achievement Certificate", prompt: "Write an achievement citation for {student_name} for {achievement} in {category}. Make it formal and celebratory.", category: "Achievement" },
];

import { TrendingUp } from "lucide-react";

export default function ReportGeneratorPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);
  const [prompt, setPrompt] = useState("");
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => {
      setGenerating(false);
      setGenerated(true);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/report-generator" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Report Generator"
          subtitle="Generate reports, certificates, and communications with AI"
        />

        <div className="p-6">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Main content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Report types grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {reportTypes.map((type) => (
                  <button
                    key={type.id}
                    onClick={() => setSelectedType(type.id)}
                    className={`text-left bg-surface rounded-xl p-5 border transition-all ${
                      selectedType === type.id
                        ? "border-fin-orange ring-2 ring-fin-orange/20"
                        : "border-hairline hover:border-ink/10"
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-lg ${type.color} flex items-center justify-center mb-3`}>
                      <type.icon className="h-5 w-5" />
                    </div>
                    <h4 className="text-sm font-medium text-ink mb-1">{type.title}</h4>
                    <p className="text-xs text-ink-muted leading-relaxed mb-3">{type.description}</p>
                    <div className="flex items-center justify-between text-[10px] text-ink-tertiary">
                      <span>{type.templates} templates</span>
                      <span>Used {type.lastUsed}</span>
                    </div>
                  </button>
                ))}
              </div>

              {/* AI Generation Panel */}
              {selectedType && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-surface rounded-xl border border-hairline p-6"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <Wand2 className="h-5 w-5 text-fin-orange" />
                    <h3 className="font-medium text-ink">Generate {reportTypes.find(t => t.id === selectedType)?.title}</h3>
                  </div>

                  {/* Template selection */}
                  <div className="mb-4">
                    <label className="block text-xs font-medium text-ink-muted mb-2">Template</label>
                    <div className="flex flex-wrap gap-2">
                      {promptTemplates.filter(t => selectedType === "report-card" || selectedType === "parent-letter").map((template) => (
                        <button
                          key={template.name}
                          onClick={() => {
                            setSelectedTemplate(template.name);
                            setPrompt(template.prompt);
                          }}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                            selectedTemplate === template.name
                              ? "bg-fin-orange text-white"
                              : "bg-canvas border border-hairline text-ink-muted hover:text-ink"
                          }`}
                        >
                          {template.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Prompt input */}
                  <div className="mb-4">
                    <label className="block text-xs font-medium text-ink-muted mb-2">AI Prompt</label>
                    <textarea
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      placeholder="Describe what you want the AI to generate..."
                      rows={4}
                      className="w-full px-4 py-3 bg-canvas border border-hairline rounded-lg text-sm text-ink placeholder:text-ink-tertiary focus:outline-none focus:border-fin-orange/50 transition-colors resize-none"
                    />
                  </div>

                  {/* Options */}
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    <div>
                      <label className="block text-xs font-medium text-ink-muted mb-1">Grade</label>
                      <select className="w-full px-3 py-2 bg-canvas border border-hairline rounded-lg text-xs text-ink focus:outline-none">
                        <option>All Grades</option>
                        <option>Grade 9</option>
                        <option>Grade 10</option>
                        <option>Grade 11</option>
                        <option>Grade 12</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-ink-muted mb-1">Subject</label>
                      <select className="w-full px-3 py-2 bg-canvas border border-hairline rounded-lg text-xs text-ink focus:outline-none">
                        <option>All Subjects</option>
                        <option>Mathematics</option>
                        <option>Science</option>
                        <option>English</option>
                        <option>History</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-ink-muted mb-1">Period</label>
                      <select className="w-full px-3 py-2 bg-canvas border border-hairline rounded-lg text-xs text-ink focus:outline-none">
                        <option>Q4 2025</option>
                        <option>Q3 2025</option>
                        <option>Q2 2025</option>
                        <option>Q1 2025</option>
                      </select>
                    </div>
                  </div>

                  {/* Generate button */}
                  <div className="flex items-center gap-3">
                    <button
                      onClick={handleGenerate}
                      disabled={!prompt || generating}
                      className="flex items-center gap-2 px-5 py-2.5 bg-fin-orange hover:bg-fin-orange-dark disabled:opacity-50 text-white text-sm font-medium rounded-lg transition-colors"
                    >
                      {generating ? (
                        <>
                          <RefreshCw className="h-4 w-4 animate-spin" />
                          Generating...
                        </>
                      ) : (
                        <>
                          <Sparkles className="h-4 w-4" />
                          Generate with AI
                        </>
                      )}
                    </button>
                    <span className="text-xs text-ink-tertiary">Estimated: 10-30 seconds</span>
                  </div>

                  {/* Generated preview */}
                  <AnimatePresence>
                    {generated && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-6 border-t border-hairline pt-6"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <CheckCircle className="h-5 w-5 text-semantic-success" />
                            <span className="text-sm font-medium text-ink">Generated Successfully</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <button className="p-2 rounded-lg hover:bg-canvas text-ink-muted transition-colors">
                              <Eye className="h-4 w-4" />
                            </button>
                            <button className="p-2 rounded-lg hover:bg-canvas text-ink-muted transition-colors">
                              <Copy className="h-4 w-4" />
                            </button>
                            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-ink text-white rounded-lg text-xs font-medium">
                              <Download className="h-3.5 w-3.5" />
                              Export PDF
                            </button>
                          </div>
                        </div>
                        <div className="bg-canvas rounded-xl p-5 border border-hairline">
                          <div className="text-sm text-ink leading-relaxed">
                            <p className="font-medium mb-2">Emma Wilson - Grade 10-A</p>
                            <p className="text-ink-muted mb-3">Quarter 4 2025 Report Card</p>
                            <p className="mb-3">Emma has demonstrated exceptional growth this quarter, particularly in Mathematics where she improved her grade from B+ to A-. Her participation in class discussions has been outstanding, and she consistently demonstrates a strong work ethic.</p>
                            <p className="text-ink-muted"><strong>Recommendation:</strong> Consider enrolling in the advanced mathematics program for next semester. Emma&apos;s analytical skills and dedication make her an excellent candidate for the honors track.</p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}
            </div>

            {/* Right sidebar */}
            <div className="space-y-6">
              {/* Recent generations */}
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4">Recent Generations</h3>
                <div className="space-y-3">
                  {recentGenerations.map((gen, i) => (
                    <div key={i} className="p-3 bg-canvas rounded-lg">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-ink line-clamp-1">{gen.name}</span>
                        {gen.ai && <Sparkles className="h-3 w-3 text-fin-orange flex-shrink-0" />}
                      </div>
                      <div className="flex items-center justify-between text-xs text-ink-muted">
                        <span>{gen.count} {gen.count > 1 ? "documents" : "document"}</span>
                        <span className={gen.status === "generating" ? "text-fin-orange" : ""}>{gen.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* AI Tips */}
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Brain className="h-4 w-4 text-fin-orange" />
                  <h3 className="font-medium text-ink text-sm">AI Tips</h3>
                </div>
                <div className="space-y-3 text-xs text-ink-muted leading-relaxed">
                  <p>Be specific about the student&apos;s strengths and areas for improvement for more personalized output.</p>
                  <p>Include context like recent achievements or challenges for better report card comments.</p>
                  <p>Use templates as starting points and customize them for each student.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
