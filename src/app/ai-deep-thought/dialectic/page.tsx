"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  DashboardSidebar,
  DashboardHeader,
} from "@/components/layout/DashboardSidebar";
import {
  Scale,
  MessageCircle,
  Brain,
  Target,
  Shield,
  Zap,
  TrendingUp,
  CheckCircle,
  ArrowRightLeft,
  Lightbulb,
  AlertTriangle,
  ChevronDown,
  ChevronRight,
  RefreshCw,
  Download,
  ToggleLeft,
  ToggleRight,
} from "lucide-react";

const activeDebates = [
  {
    id: 1,
    topic: "Should we implement mandatory AI literacy curriculum for all grades?",
    thesis: "AI literacy is essential for future readiness. Students must understand AI to thrive in a digital economy.",
    antithesis: "Mandatory curriculum risks overwhelming teachers and students. A phased, elective approach reduces disruption.",
    synthesis: "Implement AI literacy as a gradual integration across existing subjects, not as a separate mandatory course, starting with Grades 7-10.",
    rounds: 4,
    confidence: 89,
    category: "Academic",
    status: "active",
  },
  {
    id: 2,
    topic: "Should the school adopt a fully automated grading system for objective assessments?",
    thesis: "Automated grading saves 40% teacher time and ensures consistent, bias-free evaluation.",
    antithesis: "Over-reliance on automation erodes teacher judgment and may miss nuanced student understanding.",
    synthesis: "Use automated grading for objective assessments only, with mandatory human review for subjective work and edge cases.",
    rounds: 3,
    confidence: 85,
    category: "Administrative",
    status: "active",
  },
  {
    id: 3,
    topic: "Should student data be shared with third-party educational platforms?",
    thesis: "Data sharing enables personalized learning tools that improve student outcomes by 15-20%.",
    antithesis: "Privacy risks are significant. Student data breaches could have lasting consequences.",
    synthesis: "Share anonymized, aggregated data only with vetted partners under strict DPAs, with opt-out for parents.",
    rounds: 5,
    confidence: 78,
    category: "Ethical",
    status: "active",
  },
];

const debateHistory = [
  { id: 1, topic: "Online vs In-Person Parent-Teacher Conferences", outcome: "Hybrid model adopted", rounds: 6, winner: "synthesis", confidence: 91, resolvedAt: "2 hours ago", category: "Administrative" },
  { id: 2, topic: "AI-Powered Student Performance Predictions", outcome: "Conditional deployment approved", rounds: 4, winner: "synthesis", confidence: 88, resolvedAt: "5 hours ago", category: "Strategic" },
  { id: 3, topic: "Gamification of Homework Assignments", outcome: "Pilot program authorized", rounds: 3, winner: "thesis", confidence: 82, resolvedAt: "1 day ago", category: "Academic" },
  { id: 4, topic: "Student Phone Policy During School Hours", outcome: "Strict ban rejected, managed use adopted", rounds: 5, winner: "synthesis", confidence: 86, resolvedAt: "2 days ago", category: "Administrative" },
  { id: 5, topic: "AI Tutoring System Ethics", outcome: "Limited deployment with safeguards", rounds: 7, winner: "synthesis", confidence: 93, resolvedAt: "3 days ago", category: "Ethical" },
];

const debateTopics = [
  { name: "Academic", count: 23, color: "bg-amber-500", icon: Brain },
  { name: "Administrative", count: 18, color: "bg-blue-500", icon: Target },
  { name: "Ethical", count: 14, color: "bg-purple-500", icon: Shield },
  { name: "Strategic", count: 11, color: "bg-green-500", icon: TrendingUp },
];

const devilAdvocateQueue = [
  { topic: "AI-generated lesson plans are sufficient for teaching quality", against: "Lesson plans require human insight, cultural context, and adaptive judgment that AI cannot replicate.", risk: "high", status: "queued" },
  { topic: "Automated attendance tracking is always accurate", against: "Facial recognition errors, proxy attendance, and technical failures create false positives.", risk: "medium", status: "active" },
  { topic: "More technology equals better outcomes", against: "Technology without pedagogical purpose creates distraction. Evidence shows diminishing returns beyond a threshold.", risk: "high", status: "queued" },
];

const synthesisQualityScores = [
  { dimension: "Coherence", score: 91, description: "How well synthesized positions form a unified, logical conclusion" },
  { dimension: "Completeness", score: 87, description: "Coverage of all key aspects from both thesis and antithesis" },
  { dimension: "Practicality", score: 84, description: "Real-world implementability of the synthesized position" },
  { dimension: "Innovation", score: 79, description: "Novelty and creativity of the synthesis beyond simple compromise" },
  { dimension: "Stakeholder Balance", score: 88, description: "Fair consideration of all affected parties' interests" },
];

export default function DialecticPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [expandedDebate, setExpandedDebate] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<"active" | "history" | "topics" | "devil" | "synthesis" | "metrics">("active");

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/dialectic" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Dialectic Engine"
          subtitle="Self-debate, thesis-antithesis-synthesis reasoning, and internal dialogue"
          actions={
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-canvas border border-hairline rounded-lg text-xs text-ink-muted">
                <RefreshCw className="h-3.5 w-3.5" />
                Refresh
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-600 text-white rounded-lg text-xs font-medium">
                <MessageCircle className="h-3.5 w-3.5" />
                New Debate
              </button>
            </div>
          }
        />

        <div className="p-6">
          {/* Dialectic visual header */}
          <div className="bg-gradient-to-r from-amber-50 to-yellow-50 dark:from-amber-900/20 dark:to-yellow-900/20 rounded-xl border border-amber-200 dark:border-amber-800 p-6 mb-6">
            <div className="flex items-center gap-6">
              <div className="relative">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-amber-300 to-yellow-500 flex items-center justify-center shadow-lg">
                  <Scale className="h-10 w-10 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <CheckCircle className="h-3.5 w-3.5 text-white" />
                </div>
              </div>
              <div className="flex-1">
                <h2 className="text-lg font-semibold text-ink mb-1">Dialectic Reasoning Active</h2>
                <p className="text-sm text-ink-muted mb-3">Engaging in structured self-debate to strengthen decision quality through thesis, antithesis, and synthesis.</p>
                <div className="flex items-center gap-4 text-xs text-ink-muted">
                  <span className="flex items-center gap-1"><span className="w-2 h-2 bg-amber-500 rounded-full animate-pulse" /> 7 Active Debates</span>
                  <span>Last resolved: 34 minutes ago</span>
                  <span>Avg resolution: 3.2 rounds</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-amber-600">87<span className="text-sm font-normal">/100</span></div>
                <div className="text-xs text-semantic-success">Synthesis Quality</div>
              </div>
            </div>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 lg:grid-cols-6 gap-4 mb-6">
            {[
              { label: "Active Debates", value: "7", icon: MessageCircle, color: "bg-amber-500/10 text-amber-600", change: "3 high priority" },
              { label: "Resolved Today", value: "34", icon: CheckCircle, color: "bg-green-500/10 text-green-600", change: "+8 vs yesterday" },
              { label: "Avg Rounds", value: "3.2", icon: ArrowRightLeft, color: "bg-blue-500/10 text-blue-600", change: "to resolution" },
              { label: "Synthesis Quality", value: "87/100", icon: Lightbulb, color: "bg-purple-500/10 text-purple-600", change: "+4 this week" },
              { label: "Confidence Improvement", value: "+18%", icon: TrendingUp, color: "bg-green-500/10 text-green-600", change: "from debate process" },
              { label: "Devil's Advocate", value: "12", icon: Shield, color: "bg-red-500/10 text-red-500", change: "activations today" },
            ].map((stat) => (
              <div key={stat.label} className="bg-surface rounded-xl p-4 border border-hairline">
                <div className="flex items-center gap-2 mb-2">
                  <div className={`w-8 h-8 rounded-lg ${stat.color} flex items-center justify-center`}>
                    <stat.icon className="h-4 w-4" />
                  </div>
                  <span className="text-xs text-ink-muted">{stat.label}</span>
                </div>
                <div className="text-xl font-semibold text-ink">{stat.value}</div>
                <div className="text-[10px] text-ink-muted mt-1">{stat.change}</div>
              </div>
            ))}
          </div>

          {/* Tab navigation */}
          <div className="flex gap-1 mb-6 bg-surface rounded-lg border border-hairline p-1 w-fit">
            {[
              { key: "active" as const, label: "Active Debates" },
              { key: "history" as const, label: "Debate History" },
              { key: "topics" as const, label: "Debate Topics" },
              { key: "devil" as const, label: "Devil's Advocate" },
              { key: "synthesis" as const, label: "Synthesis Quality" },
              { key: "metrics" as const, label: "Debate Metrics" },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-4 py-2 rounded-md text-xs font-medium transition-colors ${
                  activeTab === tab.key
                    ? "bg-amber-600 text-white"
                    : "text-ink-muted hover:text-ink hover:bg-canvas"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              {activeTab === "active" && (
                <div className="bg-surface rounded-xl border border-hairline">
                  <div className="px-5 py-4 border-b border-hairline">
                    <h3 className="font-medium text-ink">Active Internal Debates</h3>
                    <p className="text-xs text-ink-muted mt-1">Current self-debates in progress with thesis, antithesis, and emerging synthesis</p>
                  </div>
                  <div className="divide-y divide-hairline/50">
                    {activeDebates.map((debate) => (
                      <div key={debate.id} className="px-5 py-4 hover:bg-canvas/50 transition-colors">
                        <div
                          className="flex items-start justify-between cursor-pointer"
                          onClick={() => setExpandedDebate(expandedDebate === debate.id ? null : debate.id)}
                        >
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-xs font-medium text-ink">{debate.topic}</span>
                              <span className="px-1.5 py-0.5 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 text-[10px] font-medium rounded">
                                {debate.category}
                              </span>
                            </div>
                            <div className="flex items-center gap-3 text-[10px] text-ink-muted">
                              <span>Round {debate.rounds}</span>
                              <span className="flex items-center gap-1">
                                Confidence:
                                <span className={`font-medium ${debate.confidence >= 85 ? "text-green-600" : debate.confidence >= 75 ? "text-amber-600" : "text-red-600"}`}>
                                  {debate.confidence}%
                                </span>
                              </span>
                            </div>
                          </div>
                          {expandedDebate === debate.id ? (
                            <ChevronDown className="h-4 w-4 text-ink-muted" />
                          ) : (
                            <ChevronRight className="h-4 w-4 text-ink-muted" />
                          )}
                        </div>
                        {expandedDebate === debate.id && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            className="mt-3 space-y-2"
                          >
                            <div className="p-3 bg-green-50 dark:bg-green-900/10 rounded-lg border border-green-200 dark:border-green-800">
                              <div className="text-[10px] font-semibold text-green-700 dark:text-green-400 mb-1">THESIS</div>
                              <p className="text-xs text-ink-muted leading-relaxed">{debate.thesis}</p>
                            </div>
                            <div className="p-3 bg-red-50 dark:bg-red-900/10 rounded-lg border border-red-200 dark:border-red-800">
                              <div className="text-[10px] font-semibold text-red-700 dark:text-red-400 mb-1">ANTITHESIS</div>
                              <p className="text-xs text-ink-muted leading-relaxed">{debate.antithesis}</p>
                            </div>
                            <div className="p-3 bg-amber-50 dark:bg-amber-900/10 rounded-lg border border-amber-200 dark:border-amber-800">
                              <div className="text-[10px] font-semibold text-amber-700 dark:text-amber-400 mb-1">SYNTHESIS</div>
                              <p className="text-xs text-ink-muted leading-relaxed">{debate.synthesis}</p>
                            </div>
                          </motion.div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "history" && (
                <div className="bg-surface rounded-xl border border-hairline">
                  <div className="px-5 py-4 border-b border-hairline">
                    <h3 className="font-medium text-ink">Resolved Debates</h3>
                    <p className="text-xs text-ink-muted mt-1">Past debates and their outcomes</p>
                  </div>
                  <div className="divide-y divide-hairline/50">
                    {debateHistory.map((debate) => (
                      <div key={debate.id} className="px-5 py-4">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-sm font-medium text-ink">{debate.topic}</span>
                              <span className="px-1.5 py-0.5 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 text-[10px] font-medium rounded">
                                {debate.category}
                              </span>
                            </div>
                            <div className="flex items-center gap-3 text-[10px] text-ink-muted">
                              <span>{debate.outcome}</span>
                              <span>{debate.rounds} rounds</span>
                              <span>Winner: <span className="capitalize font-medium">{debate.winner}</span></span>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-medium text-green-600">{debate.confidence}%</div>
                            <div className="text-[10px] text-ink-muted">{debate.resolvedAt}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "topics" && (
                <div className="bg-surface rounded-xl border border-hairline">
                  <div className="px-5 py-4 border-b border-hairline">
                    <h3 className="font-medium text-ink">Debate Topic Categories</h3>
                    <p className="text-xs text-ink-muted mt-1">Distribution of debates across categories</p>
                  </div>
                  <div className="p-5 space-y-4">
                    {debateTopics.map((topic) => {
                      const Icon = topic.icon;
                      return (
                        <div key={topic.name} className="p-4 bg-canvas rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <div className={`w-3 h-3 rounded-full ${topic.color}`} />
                              <span className="text-sm font-medium text-ink">{topic.name}</span>
                            </div>
                            <span className="text-sm font-semibold text-ink">{topic.count} debates</span>
                          </div>
                          <div className="w-full h-2 bg-surface rounded-full">
                            <div
                              className={`h-full rounded-full ${topic.color}`}
                              style={{ width: `${(topic.count / 23) * 100}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {activeTab === "devil" && (
                <div className="bg-surface rounded-xl border border-hairline">
                  <div className="px-5 py-4 border-b border-hairline">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-ink">Devil's Advocate Mode</h3>
                        <p className="text-xs text-ink-muted mt-1">Actively arguing against AI's own conclusions</p>
                      </div>
                      <button className="flex items-center gap-1.5 px-3 py-1.5 bg-red-500 text-white rounded-lg text-xs font-medium">
                        <Shield className="h-3.5 w-3.5" />
                        Activate
                      </button>
                    </div>
                  </div>
                  <div className="divide-y divide-hairline/50">
                    {devilAdvocateQueue.map((item, i) => (
                      <div key={i} className="px-5 py-4">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-sm font-medium text-ink">{item.topic}</span>
                              <span className={`px-1.5 py-0.5 text-[10px] font-medium rounded ${
                                item.status === "active" ? "bg-red-100 text-red-700" : "bg-gray-100 text-gray-600"
                              }`}>
                                {item.status}
                              </span>
                            </div>
                            <p className="text-xs text-ink-muted mb-2">
                              <span className="font-medium text-red-600">Against:</span> {item.against}
                            </p>
                          </div>
                          <span className={`px-1.5 py-0.5 text-[10px] font-medium rounded ${
                            item.risk === "high" ? "bg-red-100 text-red-700" : "bg-amber-100 text-amber-700"
                          }`}>
                            {item.risk} risk
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "synthesis" && (
                <div className="bg-surface rounded-xl border border-hairline">
                  <div className="px-5 py-4 border-b border-hairline">
                    <h3 className="font-medium text-ink">Synthesis Quality Analysis</h3>
                    <p className="text-xs text-ink-muted mt-1">Measuring the quality of final synthesized positions</p>
                  </div>
                  <div className="p-5 space-y-4">
                    {synthesisQualityScores.map((dim) => (
                      <div key={dim.dimension} className="p-4 bg-canvas rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-ink">{dim.dimension}</span>
                          <span className="text-sm font-semibold text-amber-600">{dim.score}/100</span>
                        </div>
                        <div className="w-full h-2 bg-surface rounded-full mb-2">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-amber-400 to-yellow-500"
                            style={{ width: `${dim.score}%` }}
                          />
                        </div>
                        <p className="text-xs text-ink-muted">{dim.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "metrics" && (
                <div className="bg-surface rounded-xl border border-hairline">
                  <div className="px-5 py-4 border-b border-hairline">
                    <h3 className="font-medium text-ink">Debate Performance Metrics</h3>
                    <p className="text-xs text-ink-muted mt-1">Key performance indicators for the dialectic engine</p>
                  </div>
                  <div className="p-5 grid grid-cols-2 gap-4">
                    {[
                      { label: "Avg Rounds to Resolution", value: "3.2", description: "Healthy range is 2-5 rounds", color: "text-blue-600" },
                      { label: "Agreement Rate", value: "76%", description: "Debates reaching synthesis", color: "text-green-600" },
                      { label: "Thesis Win Rate", value: "18%", description: "When thesis alone was correct", color: "text-amber-600" },
                      { label: "Antithesis Win Rate", value: "6%", description: "When antithesis was correct", color: "text-red-600" },
                      { label: "Synthesis Win Rate", value: "76%", description: "When combined position was best", color: "text-purple-600" },
                      { label: "Avg Confidence Delta", value: "+18%", description: "Improvement from debate vs no debate", color: "text-green-600" },
                      { label: "Topics Debated Today", value: "62", description: "Total topics with active debate", color: "text-ink" },
                      { label: "Debate-Driven Decisions", value: "34%", description: "Of all AI decisions went through debate", color: "text-amber-600" },
                    ].map((metric) => (
                      <div key={metric.label} className="p-4 bg-canvas rounded-lg">
                        <div className="text-xs text-ink-muted mb-1">{metric.label}</div>
                        <div className={`text-2xl font-bold ${metric.color}`}>{metric.value}</div>
                        <div className="text-[10px] text-ink-muted mt-1">{metric.description}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right sidebar - Reasoning Quality + Confidence Calibration */}
            <div className="space-y-6">
              {/* Reasoning Quality */}
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Brain className="h-4 w-4 text-amber-600" />
                  <h3 className="font-medium text-ink">Reasoning Quality</h3>
                </div>
                <div className="space-y-3">
                  <div className="p-3 bg-canvas rounded-lg">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-ink-muted">Argument Strength</span>
                      <span className="text-xs font-medium text-amber-600">92%</span>
                    </div>
                    <div className="w-full h-1.5 bg-surface rounded-full">
                      <div className="h-full rounded-full bg-amber-500" style={{ width: "92%" }} />
                    </div>
                  </div>
                  <div className="p-3 bg-canvas rounded-lg">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-ink-muted">Evidence Quality</span>
                      <span className="text-xs font-medium text-amber-600">88%</span>
                    </div>
                    <div className="w-full h-1.5 bg-surface rounded-full">
                      <div className="h-full rounded-full bg-amber-500" style={{ width: "88%" }} />
                    </div>
                  </div>
                  <div className="p-3 bg-canvas rounded-lg">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-ink-muted">Logical Consistency</span>
                      <span className="text-xs font-medium text-amber-600">94%</span>
                    </div>
                    <div className="w-full h-1.5 bg-surface rounded-full">
                      <div className="h-full rounded-full bg-amber-500" style={{ width: "94%" }} />
                    </div>
                  </div>
                  <div className="p-3 bg-canvas rounded-lg">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-ink-muted">Counterargument Depth</span>
                      <span className="text-xs font-medium text-amber-600">85%</span>
                    </div>
                    <div className="w-full h-1.5 bg-surface rounded-full">
                      <div className="h-full rounded-full bg-amber-500" style={{ width: "85%" }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Confidence Calibration */}
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Target className="h-4 w-4 text-amber-600" />
                  <h3 className="font-medium text-ink">Confidence Calibration</h3>
                </div>
                <p className="text-xs text-ink-muted mb-4">How debate improves confidence accuracy over time</p>
                <div className="space-y-3">
                  {[
                    { label: "Before Debate", value: "68%", bar: "bg-gray-400", width: "68%" },
                    { label: "After 1 Round", value: "76%", bar: "bg-amber-300", width: "76%" },
                    { label: "After 2 Rounds", value: "83%", bar: "bg-amber-400", width: "83%" },
                    { label: "After 3+ Rounds", value: "91%", bar: "bg-amber-600", width: "91%" },
                  ].map((cal) => (
                    <div key={cal.label} className="p-3 bg-canvas rounded-lg">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-ink-muted">{cal.label}</span>
                        <span className="text-xs font-medium text-ink">{cal.value}</span>
                      </div>
                      <div className="w-full h-1.5 bg-surface rounded-full">
                        <div className={`h-full rounded-full ${cal.bar}`} style={{ width: cal.width }} />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 p-3 bg-amber-50 dark:bg-amber-900/10 rounded-lg border border-amber-200 dark:border-amber-800">
                  <div className="flex items-center gap-1.5 text-xs text-amber-700 dark:text-amber-400">
                    <TrendingUp className="h-3 w-3" />
                    <span className="font-medium">+18% average confidence improvement through dialectic process</span>
                  </div>
                </div>
              </div>

              {/* Dialectic Flow */}
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <div className="flex items-center gap-2 mb-4">
                  <ArrowRightLeft className="h-4 w-4 text-amber-600" />
                  <h3 className="font-medium text-ink">Dialectic Flow</h3>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/10 rounded-lg">
                    <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                      <span className="text-white text-xs font-bold">T</span>
                    </div>
                    <div>
                      <div className="text-xs font-medium text-ink">Thesis</div>
                      <div className="text-[10px] text-ink-muted">Initial proposition</div>
                    </div>
                  </div>
                  <div className="flex items-center justify-center">
                    <div className="w-0.5 h-4 bg-amber-300" />
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-red-50 dark:bg-red-900/10 rounded-lg">
                    <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center">
                      <span className="text-white text-xs font-bold">A</span>
                    </div>
                    <div>
                      <div className="text-xs font-medium text-ink">Antithesis</div>
                      <div className="text-[10px] text-ink-muted">Opposing argument</div>
                    </div>
                  </div>
                  <div className="flex items-center justify-center">
                    <div className="w-0.5 h-4 bg-amber-300" />
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-amber-50 dark:bg-amber-900/10 rounded-lg">
                    <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center">
                      <span className="text-white text-xs font-bold">S</span>
                    </div>
                    <div>
                      <div className="text-xs font-medium text-ink">Synthesis</div>
                      <div className="text-[10px] text-ink-muted">Integrated conclusion</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
