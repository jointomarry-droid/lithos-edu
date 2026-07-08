"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  DashboardSidebar,
  DashboardHeader,
} from "@/components/layout/DashboardSidebar";
import {
  Clock,
  Database,
  Brain,
  Search,
  Trash2,
  Eye,
  Plus,
  Filter,
  Download,
  RefreshCw,
  CheckCircle,
  AlertTriangle,
  Link2,
  Unlink,
  Layers,
  GitMerge,
  Sparkles,
  Lock,
  Unlock,
  Archive,
  RotateCcw,
} from "lucide-react";

const memoryTypes = [
  { type: "semantic", label: "Semantic Memory", description: "Facts, knowledge, and relationships", count: 12456, icon: Brain, color: "bg-fin-orange/10 text-fin-orange" },
  { type: "episodic", label: "Episodic Memory", description: "Past interactions and events", count: 34567, icon: Clock, color: "bg-report-blue/10 text-report-blue" },
  { type: "procedural", label: "Procedural Memory", description: "How-to knowledge and workflows", count: 892, icon: Layers, color: "bg-report-green/10 text-report-green" },
  { type: "working", label: "Working Memory", description: "Active context and conversations", count: 234, icon: Database, color: "bg-purple-500/10 text-purple-500" },
];

const memoryEntries = [
  { id: 1, type: "semantic", content: "Oakwood International School has 2,847 students across Grades 9-12", source: "School Database", confidence: 0.99, accessCount: 1234, lastAccessed: "2 min ago", pinned: true },
  { id: 2, type: "semantic", content: "The school's late fee policy charges $5/day after the 10th of each month", source: "Fee Policy Document", confidence: 0.97, accessCount: 567, lastAccessed: "15 min ago", pinned: false },
  { id: 3, type: "episodic", content: "Parent meeting with Mrs. Wilson discussed Emma's improvement in Mathematics", source: "Conversation #4521", confidence: 0.95, accessCount: 23, lastAccessed: "3 hours ago", pinned: false },
  { id: 4, type: "procedural", content: "Report card generation follows: 1) Pull grades 2) Calculate GPA 3) Generate comments 4) Format PDF 5) Email parents", source: "Workflow #12", confidence: 0.98, accessCount: 1247, lastAccessed: "2 hours ago", pinned: true },
  { id: 5, type: "episodic", content: "Attendance alert sent to 5 parents on November 15, 2025 for students with <85% attendance", source: "System Event", confidence: 1.0, accessCount: 5, lastAccessed: "1 week ago", pinned: false },
  { id: 6, type: "semantic", content: "Grade 10 Science teacher Mr. Chen is on leave from Dec 1-5, substitute: Ms. Park", source: "HR System", confidence: 0.99, accessCount: 89, lastAccessed: "1 day ago", pinned: false },
  { id: 7, type: "working", content: "Current conversation context: User asking about Q4 report card generation timeline", source: "Active Session", confidence: 1.0, accessCount: 1, lastAccessed: "Now", pinned: false },
  { id: 8, type: "semantic", content: "The school uses Stripe for fee collection with merchant ID: acct_1234", source: "Finance Config", confidence: 0.99, accessCount: 345, lastAccessed: "5 hours ago", pinned: true },
];

const contextWindows = [
  { id: 1, name: "Q4 Report Generation", tokens: 12400, maxTokens: 128000, messages: 24, createdAt: "2 hours ago", status: "active" },
  { id: 2, name: "Parent Meeting Notes", tokens: 3200, maxTokens: 128000, messages: 8, createdAt: "3 hours ago", status: "archived" },
  { id: 3, name: "Student Risk Analysis", tokens: 8900, maxTokens: 128000, messages: 15, createdAt: "1 day ago", status: "archived" },
];

export default function MemoryPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);

  const filteredEntries = memoryEntries.filter((e) => {
    if (selectedType && e.type !== selectedType) return false;
    if (searchQuery && !e.content.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/memory" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Memory & Context"
          subtitle="Long-term memory management and context window control"
          actions={
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-canvas border border-hairline rounded-lg text-xs text-ink-muted">
                <Archive className="h-3.5 w-3.5" />
                Archive Old
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-fin-orange text-white rounded-lg text-xs font-medium">
                <Plus className="h-3.5 w-3.5" />
                Add Memory
              </button>
            </div>
          }
        />

        <div className="p-6">
          {/* Memory type cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {memoryTypes.map((mt) => (
              <button
                key={mt.type}
                onClick={() => setSelectedType(selectedType === mt.type ? null : mt.type)}
                className={`bg-surface rounded-xl p-5 border text-left transition-all ${
                  selectedType === mt.type
                    ? "border-fin-orange ring-2 ring-fin-orange/20"
                    : "border-hairline hover:border-ink/10"
                }`}
              >
                <div className={`w-10 h-10 rounded-lg ${mt.color} flex items-center justify-center mb-3`}>
                  <mt.icon className="h-5 w-5" />
                </div>
                <div className="text-lg font-medium text-ink">{mt.count.toLocaleString()}</div>
                <div className="text-xs text-ink-muted">{mt.label}</div>
                <div className="text-[10px] text-ink-tertiary mt-1">{mt.description}</div>
              </button>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Memory entries */}
            <div className="lg:col-span-2">
              <div className="bg-surface rounded-xl border border-hairline">
                <div className="px-5 py-4 border-b border-hairline flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <h3 className="font-medium text-ink">Memory Entries</h3>
                    <span className="text-xs text-ink-muted">{filteredEntries.length} entries</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-ink-tertiary" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search memories..."
                        className="pl-9 pr-3 py-1.5 bg-canvas border border-hairline rounded-lg text-xs w-48 focus:outline-none focus:border-fin-orange/50"
                      />
                    </div>
                    <button className="p-1.5 rounded-md hover:bg-canvas text-ink-muted">
                      <Filter className="h-4 w-4" />
                    </button>
                    <button className="p-1.5 rounded-md hover:bg-canvas text-ink-muted">
                      <Download className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="divide-y divide-hairline/50">
                  {filteredEntries.map((entry) => {
                    const typeInfo = memoryTypes.find((t) => t.type === entry.type);
                    return (
                      <div key={entry.id} className="px-5 py-4 hover:bg-canvas/50 transition-colors">
                        <div className="flex items-start gap-3">
                          <div className={`w-8 h-8 rounded-lg ${typeInfo?.color} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                            {typeInfo && <typeInfo.icon className="h-4 w-4" />}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-xs font-medium text-ink capitalize">{entry.type}</span>
                              {entry.pinned && (
                                <span className="px-1.5 py-0.5 bg-fin-orange/10 text-fin-orange text-[10px] font-medium rounded">Pinned</span>
                              )}
                              <span className="text-[10px] text-ink-tertiary">&middot;</span>
                              <span className="text-[10px] text-ink-tertiary flex items-center gap-1">
                                <Lock className="h-2.5 w-2.5" />
                                {(entry.confidence * 100).toFixed(0)}% confidence
                              </span>
                            </div>
                            <p className="text-sm text-ink leading-relaxed mb-2">{entry.content}</p>
                            <div className="flex items-center gap-3 text-[10px] text-ink-muted">
                              <span>Source: {entry.source}</span>
                              <span>&middot;</span>
                              <span>Accessed: {entry.accessCount}x</span>
                              <span>&middot;</span>
                              <span>{entry.lastAccessed}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-1 flex-shrink-0">
                            <button className="p-1.5 rounded-md hover:bg-canvas text-ink-tertiary hover:text-ink-muted">
                              <Eye className="h-3.5 w-3.5" />
                            </button>
                            <button className="p-1.5 rounded-md hover:bg-canvas text-ink-tertiary hover:text-semantic-error">
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right sidebar */}
            <div className="space-y-6">
              {/* Context windows */}
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-medium text-ink">Active Contexts</h3>
                  <button className="text-xs text-fin-orange hover:underline">View All</button>
                </div>
                <div className="space-y-3">
                  {contextWindows.map((ctx) => (
                    <div key={ctx.id} className="p-3 bg-canvas rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-medium text-ink">{ctx.name}</span>
                        <span className={`text-[10px] px-1.5 py-0.5 rounded ${
                          ctx.status === "active" ? "bg-semantic-success/10 text-semantic-success" : "bg-ink-tertiary/10 text-ink-tertiary"
                        }`}>
                          {ctx.status}
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-surface rounded-full mb-1.5">
                        <div
                          className="h-full rounded-full bg-fin-orange"
                          style={{ width: `${(ctx.tokens / ctx.maxTokens) * 100}%` }}
                        />
                      </div>
                      <div className="flex items-center justify-between text-[10px] text-ink-muted">
                        <span>{ctx.tokens.toLocaleString()} / {ctx.maxTokens.toLocaleString()} tokens</span>
                        <span>{ctx.messages} messages</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Memory stats */}
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4">Memory Statistics</h3>
                <div className="space-y-3">
                  {[
                    { label: "Total Memories", value: "48,149", change: "+234 today" },
                    { label: "Avg Confidence", value: "97.2%", change: "+0.3%" },
                    { label: "Memory Hits", value: "15,678", change: "This month" },
                    { label: "Stale Memories", value: "127", change: "30+ days" },
                    { label: "Storage Used", value: "2.4 GB", change: "of 10 GB" },
                  ].map((stat) => (
                    <div key={stat.label} className="flex items-center justify-between">
                      <span className="text-xs text-ink-muted">{stat.label}</span>
                      <div className="text-right">
                        <span className="text-xs font-medium text-ink">{stat.value}</span>
                        <span className="text-[10px] text-ink-tertiary ml-1">{stat.change}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Memory actions */}
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4">Memory Operations</h3>
                <div className="space-y-2">
                  {[
                    { icon: RefreshCw, label: "Consolidate Memories", desc: "Merge duplicate entries" },
                    { icon: Archive, label: "Archive Stale", desc: "Archive 30+ day memories" },
                    { icon: GitMerge, label: "Merge Contexts", desc: "Combine context windows" },
                    { icon: RotateCcw, label: "Reset Working Memory", desc: "Clear active context" },
                  ].map((action) => (
                    <button
                      key={action.label}
                      className="w-full flex items-center gap-3 p-3 bg-canvas rounded-lg hover:bg-surface-2 transition-colors text-left"
                    >
                      <action.icon className="h-4 w-4 text-ink-muted" />
                      <div>
                        <div className="text-xs font-medium text-ink">{action.label}</div>
                        <div className="text-[10px] text-ink-muted">{action.desc}</div>
                      </div>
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
