"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  DashboardSidebar,
  DashboardHeader,
} from "@/components/layout/DashboardSidebar";
import {
  Sparkles,
  Plus,
  Play,
  Pause,
  Settings,
  Copy,
  Trash2,
  Eye,
  Edit3,
  Wand2,
  Brain,
  Users,
  GraduationCap,
  BookOpen,
  MessageSquare,
  BarChart3,
  Shield,
  Zap,
  CheckCircle,
  Clock,
  ChevronRight,
  ToggleLeft,
  ToggleRight,
  Bot,
  Heart,
  Database,
} from "lucide-react";

const copilots = [
  {
    id: "teacher",
    name: "Teacher Copilot",
    description: "AI assistant for lesson planning, grading, and student insights",
    icon: BookOpen,
    color: "bg-fin-orange/10 text-fin-orange",
    status: "active",
    interactions: 12450,
    satisfaction: 94,
    capabilities: ["Lesson Planning", "Auto Grading", "Student Analysis", "Parent Communication"],
    systemPrompt: "You are an AI teaching assistant. Help teachers with lesson planning, grading rubrics, student performance analysis, and parent communication. Be professional, encouraging, and educationally sound.",
    model: "GPT-4o",
    temperature: 0.7,
  },
  {
    id: "parent",
    name: "Parent Copilot",
    description: "AI assistant for parent communication and student progress tracking",
    icon: Users,
    color: "bg-report-blue/10 text-report-blue",
    status: "active",
    interactions: 8934,
    satisfaction: 91,
    capabilities: ["Progress Reports", "Meeting Scheduling", "Fee Inquiries", "Event Notifications"],
    systemPrompt: "You are a friendly school liaison AI. Help parents understand their child's progress, answer fee questions, schedule meetings, and provide school event information. Be warm, clear, and supportive.",
    model: "Claude 3.5",
    temperature: 0.6,
  },
  {
    id: "student",
    name: "Student Copilot",
    description: "AI tutor and study assistant for personalized learning",
    icon: GraduationCap,
    color: "bg-report-green/10 text-report-green",
    status: "active",
    interactions: 34567,
    satisfaction: 96,
    capabilities: ["Homework Help", "Study Plans", "Concept Explanation", "Practice Questions"],
    systemPrompt: "You are a helpful AI tutor. Explain concepts clearly, provide practice questions, create study plans, and help with homework. Be patient, encouraging, and adapt to the student's level.",
    model: "GPT-4o Mini",
    temperature: 0.8,
  },
  {
    id: "admin",
    name: "Admin Copilot",
    description: "AI assistant for school administration and decision support",
    icon: BarChart3,
    color: "bg-purple-500/10 text-purple-500",
    status: "active",
    interactions: 3456,
    satisfaction: 89,
    capabilities: ["Data Analysis", "Report Generation", "Policy Research", "Compliance Checks"],
    systemPrompt: "You are an AI school administrator. Help with data analysis, report generation, policy research, compliance verification, and strategic planning. Be thorough, accurate, and data-driven.",
    model: "GPT-4o",
    temperature: 0.5,
  },
  {
    id: "counselor",
    name: "Counselor Copilot",
    description: "AI support for student wellness and behavioral guidance",
    icon: Heart,
    color: "bg-report-pink/10 text-report-pink",
    status: "inactive",
    interactions: 0,
    satisfaction: 0,
    capabilities: ["Wellness Monitoring", "Behavioral Analysis", "Resource Recommendations", "Crisis Protocols"],
    systemPrompt: "You are an AI student wellness assistant. Help identify students who may need support, recommend resources, and assist counselors with behavioral analysis. Always prioritize student safety and refer to human counselors for serious concerns.",
    model: "Claude 3.5",
    temperature: 0.6,
  },
  {
    id: "librarian",
    name: "Librarian Copilot",
    description: "AI assistant for library management and reading recommendations",
    icon: Database,
    color: "bg-ink/10 text-ink",
    status: "active",
    interactions: 2345,
    satisfaction: 93,
    capabilities: ["Book Recommendations", "Citation Help", "Research Assistance", "Inventory Management"],
    systemPrompt: "You are an AI librarian assistant. Help students and teachers find books, assist with citations, provide research guidance, and manage library inventory. Be knowledgeable and promote reading.",
    model: "GPT-4o Mini",
    temperature: 0.7,
  },
];



export default function CopilotStudioPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedCopilot, setSelectedCopilot] = useState<string | null>(null);
  const [showConfig, setShowConfig] = useState(false);

  const activeCopilot = copilots.find((c) => c.id === selectedCopilot);

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/copilot-studio" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Copilot Studio"
          subtitle="Build and manage custom AI copilots for every role"
          actions={
            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-fin-orange text-white rounded-lg text-xs font-medium">
              <Plus className="h-3.5 w-3.5" />
              New Copilot
            </button>
          }
        />

        <div className="p-6">
          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {[
              { label: "Active Copilots", value: "5", icon: Bot, color: "bg-semantic-success/10 text-semantic-success" },
              { label: "Total Interactions", value: "61,752", icon: MessageSquare, color: "bg-fin-orange/10 text-fin-orange" },
              { label: "Avg Satisfaction", value: "92.6%", icon: Heart, color: "bg-report-pink/10 text-report-pink" },
              { label: "Avg Response Time", value: "1.2s", icon: Clock, color: "bg-report-blue/10 text-report-blue" },
            ].map((stat) => (
              <div key={stat.label} className="bg-surface rounded-xl p-4 border border-hairline">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg ${stat.color} flex items-center justify-center`}>
                    <stat.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs text-ink-muted">{stat.label}</div>
                    <div className="text-lg font-medium text-ink">{stat.value}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Copilot grid */}
            <div className="lg:col-span-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {copilots.map((copilot) => (
                  <motion.div
                    key={copilot.id}
                    whileHover={{ scale: 1.01 }}
                    onClick={() => setSelectedCopilot(selectedCopilot === copilot.id ? null : copilot.id)}
                    className={`bg-surface rounded-xl p-5 border cursor-pointer transition-all ${
                      selectedCopilot === copilot.id
                        ? "border-fin-orange ring-2 ring-fin-orange/20"
                        : "border-hairline hover:border-ink/10"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className={`w-10 h-10 rounded-lg ${copilot.color} flex items-center justify-center`}>
                        <copilot.icon className="h-5 w-5" />
                      </div>
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${copilot.status === "active" ? "bg-semantic-success" : "bg-ink-tertiary"}`} />
                        <span className="text-[10px] text-ink-muted capitalize">{copilot.status}</span>
                      </div>
                    </div>
                    <h4 className="text-sm font-medium text-ink mb-1">{copilot.name}</h4>
                    <p className="text-xs text-ink-muted leading-relaxed mb-3 line-clamp-2">{copilot.description}</p>
                    {copilot.interactions > 0 && (
                      <div className="flex items-center justify-between text-[10px] text-ink-tertiary mb-3">
                        <span>{copilot.interactions.toLocaleString()} interactions</span>
                        <span>{copilot.satisfaction}% satisfaction</span>
                      </div>
                    )}
                    <div className="flex flex-wrap gap-1">
                      {copilot.capabilities.slice(0, 3).map((cap) => (
                        <span key={cap} className="px-2 py-0.5 bg-canvas rounded text-[10px] text-ink-muted">{cap}</span>
                      ))}
                      {copilot.capabilities.length > 3 && (
                        <span className="px-2 py-0.5 bg-canvas rounded text-[10px] text-ink-muted">+{copilot.capabilities.length - 3}</span>
                      )}
                    </div>

                    {/* Expanded config */}
                    <AnimatePresence>
                      {selectedCopilot === copilot.id && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mt-4 pt-4 border-t border-hairline"
                        >
                          <div className="space-y-3">
                            <div>
                              <label className="text-[10px] text-ink-muted block mb-1">System Prompt</label>
                              <div className="bg-canvas rounded-lg p-2 text-[11px] text-ink-muted max-h-20 overflow-y-auto">{copilot.systemPrompt}</div>
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                              <div className="bg-canvas rounded-lg p-2">
                                <div className="text-[10px] text-ink-muted">Model</div>
                                <div className="text-xs font-medium text-ink">{copilot.model}</div>
                              </div>
                              <div className="bg-canvas rounded-lg p-2">
                                <div className="text-[10px] text-ink-muted">Temperature</div>
                                <div className="text-xs font-medium text-ink">{copilot.temperature}</div>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <button className="flex-1 flex items-center justify-center gap-1.5 py-1.5 bg-ink text-white rounded-lg text-xs font-medium">
                                <Edit3 className="h-3 w-3" />
                                Configure
                              </button>
                              <button className="flex-1 flex items-center justify-center gap-1.5 py-1.5 bg-canvas border border-hairline rounded-lg text-xs font-medium text-ink-muted">
                                <Play className="h-3 w-3" />
                                Test
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right sidebar */}
            <div className="space-y-6">
              {/* Quick stats */}
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4">Usage This Month</h3>
                <div className="space-y-3">
                  {copilots.filter(c => c.interactions > 0).map((c) => (
                    <div key={c.id}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-ink-muted">{c.name.replace(" Copilot", "")}</span>
                        <span className="text-xs font-medium text-ink">{c.interactions.toLocaleString()}</span>
                      </div>
                      <div className="w-full h-1.5 bg-canvas rounded-full">
                        <div
                          className="h-full bg-fin-orange rounded-full"
                          style={{ width: `${(c.interactions / 35000) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Copilot templates */}
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4">Templates</h3>
                <div className="space-y-2">
                  {["Teacher Assistant", "Parent Liaison", "Student Tutor", "Admin Analyst", "Wellness Support"].map((template) => (
                    <button
                      key={template}
                      className="w-full flex items-center justify-between p-3 bg-canvas rounded-lg hover:bg-surface-2 transition-colors text-left"
                    >
                      <span className="text-xs font-medium text-ink">{template}</span>
                      <ChevronRight className="h-3.5 w-3.5 text-ink-tertiary" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
