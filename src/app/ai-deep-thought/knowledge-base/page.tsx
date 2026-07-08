"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  DashboardSidebar,
  DashboardHeader,
} from "@/components/layout/DashboardSidebar";
import {
  Database,
  Upload,
  Search,
  FileText,
  File,
  Image,
  Trash2,
  Eye,
  Download,
  RefreshCw,
  CheckCircle,
  Clock,
  AlertCircle,
  Plus,
  Filter,
  Sparkles,
  Brain,
  Link2,
  Globe,
  BookOpen,
} from "lucide-react";

const documents = [
  { id: 1, name: "School Policies 2025.pdf", type: "pdf", size: "2.4 MB", status: "indexed", chunks: 142, embeddings: 142, lastIndexed: "2 hours ago", source: "upload" },
  { id: 2, name: "Student Handbook.docx", type: "doc", size: "1.1 MB", status: "indexed", chunks: 89, embeddings: 89, lastIndexed: "1 day ago", source: "upload" },
  { id: 3, name: "Curriculum Guide - Science", type: "pdf", size: "3.8 MB", status: "indexing", chunks: 0, embeddings: 0, lastIndexed: "In progress...", source: "upload" },
  { id: 4, name: "Fee Structure 2025.xlsx", type: "sheet", size: "456 KB", status: "indexed", chunks: 34, embeddings: 34, lastIndexed: "3 days ago", source: "upload" },
  { id: 5, name: "Campus Wiki", type: "web", size: "N/A", status: "indexed", chunks: 256, embeddings: 256, lastIndexed: "1 week ago", source: "url" },
  { id: 6, name: "Teacher Notes - Mathematics", type: "folder", size: "12 files", status: "indexed", chunks: 178, embeddings: 178, lastIndexed: "5 days ago", source: "folder" },
  { id: 7, name: "Examination SOPs", type: "pdf", size: "890 KB", status: "error", chunks: 0, embeddings: 0, lastIndexed: "Failed", source: "upload" },
  { id: 8, name: "Parent Communication Templates", type: "doc", size: "340 KB", status: "indexed", chunks: 56, embeddings: 56, lastIndexed: "2 weeks ago", source: "upload" },
];

const vectorDBs = [
  { name: "pgvector", status: "connected", collections: 12, vectors: 8934 },
  { name: "Pinecone", status: "disconnected", collections: 0, vectors: 0 },
  { name: "Qdrant", status: "disconnected", collections: 0, vectors: 0 },
];

const searchHistory = [
  { query: "What is the late fee policy?", results: 3, time: "0.23s", timestamp: "2 min ago" },
  { query: "Science curriculum for Grade 9", results: 7, time: "0.41s", timestamp: "15 min ago" },
  { query: "Teacher absence reporting procedure", results: 2, time: "0.18s", timestamp: "1 hour ago" },
  { query: "Exam grading rubric for English", results: 5, time: "0.35s", timestamp: "3 hours ago" },
];

const typeIcons: Record<string, typeof FileText> = {
  pdf: FileText,
  doc: File,
  sheet: FileText,
  web: Globe,
  folder: BookOpen,
};

const statusConfig: Record<string, { color: string; icon: typeof CheckCircle }> = {
  indexed: { color: "text-semantic-success", icon: CheckCircle },
  indexing: { color: "text-fin-orange", icon: RefreshCw },
  error: { color: "text-semantic-error", icon: AlertCircle },
};

export default function KnowledgeBasePage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [ragQuery, setRagQuery] = useState("");
  const [ragResults, setRagResults] = useState<null | { query: string; answer: string; sources: { name: string; score: number; chunk: string }[] }>(null);
  const [isSearching, setIsSearching] = useState(false);

  const handleRAGSearch = () => {
    if (!ragQuery.trim()) return;
    setIsSearching(true);
    setTimeout(() => {
      setRagResults({
        query: ragQuery,
        answer: `Based on the knowledge base, here is what I found regarding "${ragQuery}":\n\nThe school's policy states that all students must adhere to the attendance requirements outlined in Section 4.2 of the Student Handbook. Late arrivals exceeding 15 minutes are recorded as partial absences. Parents must notify the school within 24 hours for excused absences.\n\nFor specific procedures, refer to the Examination SOPs document which details the makeup exam policy for students with excused absences.`,
        sources: [
          { name: "School Policies 2025.pdf", score: 0.94, chunk: "Section 4.2: Attendance Requirements - All students must be present by 8:00 AM. Late arrivals beyond 15 minutes..." },
          { name: "Student Handbook.docx", score: 0.87, chunk: "Excused absences require parent notification within 24 hours. Medical certificates must be submitted..." },
          { name: "Examination SOPs", score: 0.72, chunk: "Makeup examinations are available for students with excused absences within 7 days of the original exam date..." },
        ],
      });
      setIsSearching(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/knowledge-base" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Knowledge Base"
          subtitle="RAG-powered document search and embeddings"
        />

        <div className="p-6">
          {/* Stats row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {[
              { label: "Documents", value: documents.length.toString(), icon: FileText, color: "bg-report-blue/10 text-report-blue" },
              { label: "Total Chunks", value: "755", icon: Database, color: "bg-fin-orange/10 text-fin-orange" },
              { label: "Embeddings", value: "755", icon: Brain, color: "bg-report-green/10 text-report-green" },
              { label: "Vector DB", value: "pgvector", icon: Link2, color: "bg-report-purple/10 text-purple-500" },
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
            {/* Main content */}
            <div className="lg:col-span-2 space-y-6">
              {/* RAG Search */}
              <div className="bg-surface rounded-xl border border-hairline p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="h-5 w-5 text-fin-orange" />
                  <h3 className="font-medium text-ink">RAG Search</h3>
                </div>
                <p className="text-sm text-ink-muted mb-4">
                  Search across all indexed documents using semantic retrieval augmented generation.
                </p>
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={ragQuery}
                    onChange={(e) => setRagQuery(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleRAGSearch()}
                    placeholder="Ask a question about your school documents..."
                    className="flex-1 px-4 py-2.5 bg-canvas border border-hairline rounded-lg text-sm text-ink placeholder:text-ink-tertiary focus:outline-none focus:border-fin-orange/50 transition-colors"
                  />
                  <button
                    onClick={handleRAGSearch}
                    disabled={isSearching}
                    className="px-5 py-2.5 bg-fin-orange hover:bg-fin-orange-dark disabled:opacity-50 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
                  >
                    {isSearching ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
                    Search
                  </button>
                </div>

                {/* RAG Results */}
                {ragResults && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 space-y-4"
                  >
                    <div className="bg-canvas rounded-xl p-5 border border-hairline">
                      <div className="flex items-center gap-2 mb-3">
                        <Brain className="h-4 w-4 text-fin-orange" />
                        <span className="text-xs font-medium text-fin-orange">AI Generated Answer</span>
                      </div>
                      <div className="text-sm text-ink leading-relaxed whitespace-pre-line">
                        {ragResults.answer}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-medium text-ink-muted mb-2 uppercase tracking-wider">Sources</h4>
                      <div className="space-y-2">
                        {ragResults.sources.map((source, i) => (
                          <div key={i} className="bg-surface rounded-lg p-3 border border-hairline flex items-start gap-3">
                            <div className="w-8 h-8 rounded-lg bg-fin-orange/10 flex items-center justify-center flex-shrink-0">
                              <span className="text-xs font-bold text-fin-orange">{i + 1}</span>
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-sm font-medium text-ink truncate">{source.name}</span>
                                <span className="text-xs font-mono text-semantic-success ml-2">{(source.score * 100).toFixed(0)}% match</span>
                              </div>
                              <p className="text-xs text-ink-muted leading-relaxed line-clamp-2">{source.chunk}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Documents table */}
              <div className="bg-surface rounded-xl border border-hairline">
                <div className="px-5 py-4 border-b border-hairline flex items-center justify-between">
                  <h3 className="font-medium text-ink">Documents</h3>
                  <div className="flex items-center gap-2">
                    <button className="flex items-center gap-2 px-3 py-2 bg-canvas border border-hairline rounded-lg text-xs text-ink-muted hover:text-ink transition-colors">
                      <Filter className="h-3.5 w-3.5" />
                      Filter
                    </button>
                    <button className="flex items-center gap-2 px-3 py-2 bg-ink text-white rounded-lg text-xs font-medium hover:bg-ink/90 transition-colors">
                      <Upload className="h-3.5 w-3.5" />
                      Upload
                    </button>
                  </div>
                </div>
                <div className="divide-y divide-hairline/50">
                  {documents.map((doc) => {
                    const Icon = typeIcons[doc.type] || FileText;
                    const status = statusConfig[doc.status];
                    const StatusIcon = status.icon;
                    return (
                      <div key={doc.id} className="px-5 py-3.5 hover:bg-canvas/50 transition-colors flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-canvas flex items-center justify-center flex-shrink-0">
                          <Icon className="h-5 w-5 text-ink-muted" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium text-ink truncate">{doc.name}</div>
                          <div className="text-xs text-ink-muted">
                            {doc.size} &middot; {doc.chunks} chunks &middot; {doc.lastIndexed}
                          </div>
                        </div>
                        <div className={`flex items-center gap-1 text-xs font-medium ${status.color}`}>
                          <StatusIcon className={`h-3.5 w-3.5 ${doc.status === "indexing" ? "animate-spin" : ""}`} />
                          <span className="capitalize">{doc.status}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <button className="p-1.5 rounded-md hover:bg-canvas text-ink-tertiary hover:text-ink-muted transition-colors">
                            <Eye className="h-4 w-4" />
                          </button>
                          <button className="p-1.5 rounded-md hover:bg-canvas text-ink-tertiary hover:text-ink-muted transition-colors">
                            <Download className="h-4 w-4" />
                          </button>
                          <button className="p-1.5 rounded-md hover:bg-canvas text-ink-tertiary hover:text-semantic-error transition-colors">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right sidebar */}
            <div className="space-y-6">
              {/* Vector DB Status */}
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4">Vector Database</h3>
                <div className="space-y-3">
                  {vectorDBs.map((db) => (
                    <div key={db.name} className="flex items-center justify-between p-3 bg-canvas rounded-lg">
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${db.status === "connected" ? "bg-semantic-success" : "bg-ink-tertiary"}`} />
                        <span className="text-sm font-medium text-ink">{db.name}</span>
                      </div>
                      <span className="text-xs text-ink-muted capitalize">{db.status}</span>
                    </div>
                  ))}
                </div>
                <button className="w-full mt-4 py-2 bg-canvas border border-hairline rounded-lg text-xs font-medium text-ink-muted hover:text-ink transition-colors">
                  Configure Connections
                </button>
              </div>

              {/* Search History */}
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4">Recent Searches</h3>
                <div className="space-y-3">
                  {searchHistory.map((item, i) => (
                    <div key={i} className="p-3 bg-canvas rounded-lg cursor-pointer hover:bg-surface-2 transition-colors">
                      <div className="text-sm text-ink mb-1 line-clamp-1">{item.query}</div>
                      <div className="flex items-center justify-between text-xs text-ink-muted">
                        <span>{item.results} results &middot; {item.time}</span>
                        <span>{item.timestamp}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Supported Formats */}
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4">Supported Formats</h3>
                <div className="grid grid-cols-2 gap-2">
                  {["PDF", "DOCX", "XLSX", "TXT", "MD", "CSV", "JSON", "URL"].map((fmt) => (
                    <div key={fmt} className="px-3 py-2 bg-canvas rounded-lg text-xs font-medium text-ink-muted text-center">
                      {fmt}
                    </div>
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
