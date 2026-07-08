"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  DashboardSidebar,
  DashboardHeader,
} from "@/components/layout/DashboardSidebar";
import {
  Sparkles,
  Palette,
  Lightbulb,
  Zap,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  RefreshCw,
  Download,
  Filter,
  Star,
  ArrowRight,
  BarChart3,
  Activity,
  Brain,
  Eye,
  Target,
  Wand2,
  PenTool,
  BookOpen,
} from "lucide-react";

const creativeOutputGallery = [
  { id: 1, title: "Personalized Learning Path for Grade 10B", type: "Lesson Plan", score: 92, originality: 88, usefulness: 96, surprise: 84, createdAt: "2 hrs ago", status: "published" },
  { id: 2, title: "The Metaphor of the Learning Garden", type: "Poem", score: 87, originality: 94, usefulness: 72, surprise: 95, createdAt: "5 hrs ago", status: "draft" },
  { id: 3, title: "A Day in the Life of a Struggling Student", type: "Story", score: 91, originality: 89, usefulness: 85, surprise: 90, createdAt: "1 day ago", status: "published" },
  { id: 4, title: "Gravity is Like a Trampoline", type: "Analogy", score: 85, originality: 91, usefulness: 82, surprise: 88, createdAt: "1 day ago", status: "published" },
  { id: 5, title: "PEMDAS Song for Grade 8", type: "Mnemonic", score: 79, originality: 76, usefulness: 93, surprise: 68, createdAt: "2 days ago", status: "published" },
  { id: 6, title: "Interactive History Timeline Template", type: "Lesson Plan", score: 88, originality: 82, usefulness: 94, surprise: 78, createdAt: "3 days ago", status: "published" },
];

const novelConnections = [
  { source: "Quantum Physics", target: "Classroom Management", insight: "Superposition applies to student attention states — they can be focused and distracted simultaneously until observed", strength: 94, domain: "Cross-Disciplinary" },
  { source: "Bee Colonies", target: "Grade Scheduling", insight: "Optimal hexagonal scheduling patterns reduce transition friction by 18%", strength: 87, domain: "Bio-Inspired" },
  { source: "Game Theory", target: "Parent Communication", insight: "Framing grades as cooperative games rather than zero-sum improves parent engagement by 34%", strength: 91, domain: "Behavioral Economics" },
  { source: "Music Composition", target: "Lesson Pacing", insight: "Lessons follow crescendo-decrescendo patterns — building intensity then releasing", strength: 83, domain: "Creative Arts" },
  { source: "Archaeology", target: "Assessment Design", insight: "Layered assessment mimics archaeological digs — surface knowledge reveals deeper understanding", strength: 79, domain: "Pedagogy" },
];

const divergentThinking = [
  { problem: "How to improve Grade 12 math engagement?", solutions: [
    { approach: "Gamification with leaderboards", feasibility: 85, impact: 72, novelty: 64 },
    { approach: "Real-world data analysis projects", feasibility: 78, impact: 89, novelty: 81 },
    { approach: "Peer teaching rotations", feasibility: 92, impact: 68, novelty: 45 },
    { approach: "AI-generated personalized puzzles", feasibility: 71, impact: 83, novelty: 92 },
  ]},
  { problem: "How to reduce parent complaint resolution time?", solutions: [
    { approach: "Automated triage with sentiment routing", feasibility: 82, impact: 78, novelty: 73 },
    { approach: "Pre-emptive communication before issues arise", feasibility: 76, impact: 91, novelty: 85 },
    { approach: "Parent self-service dashboard", feasibility: 88, impact: 74, novelty: 56 },
    { approach: "Predictive complaint modeling", feasibility: 69, impact: 87, novelty: 94 },
  ]},
];

const creativeFailures = [
  { id: 1, title: "AI-Generated Report Card Narrative", type: "Content Generation", reason: "Too generic — lacked personal touch parents expected", lesson: "Personalization requires 3+ specific data points per student", attempts: 12, improved: true },
  { id: 2, title: "Automated Conflict Resolution Script", type: "Dialogue System", reason: "Escalated tension instead of de-escalating — tone was patronizing", lesson: "Empathy simulation requires emotional state tracking, not just keyword matching", attempts: 8, improved: true },
  { id: 3, title: "Predictive Enrollment by Social Media", type: "External Data Integration", reason: "Privacy concerns outweighed predictive accuracy gains", lesson: "Some data sources are ethically off-limits regardless of utility", attempts: 5, improved: false },
  { id: 4, title: "One-Size-Fits-All Study Schedule", type: "Personalization", reason: "Ignored individual chronotype differences", lesson: "Uniform solutions to individual problems fail — always", attempts: 7, improved: true },
];

const creativityMetrics = [
  { month: "Jan", originality: 62, usefulness: 78, surprise: 55, total: 65 },
  { month: "Feb", originality: 68, usefulness: 81, surprise: 61, total: 70 },
  { month: "Mar", originality: 74, usefulness: 79, surprise: 68, total: 74 },
  { month: "Apr", originality: 71, usefulness: 84, surprise: 72, total: 76 },
  { month: "May", originality: 78, usefulness: 86, surprise: 74, total: 79 },
  { month: "Jun", originality: 82, usefulness: 88, surprise: 78, total: 83 },
];

const inspirationSources = [
  { source: "New Student Data", type: "Data", strength: 92, lastTriggered: "12 min ago" },
  { source: "Edge Case Queries", type: "Novel Input", strength: 87, lastTriggered: "45 min ago" },
  { source: "Human Feedback", type: "Interaction", strength: 94, lastTriggered: "2 hrs ago" },
  { source: "Cross-Domain Lookup", type: "Search", strength: 78, lastTriggered: "4 hrs ago" },
  { source: "Anomaly Detection", type: "Pattern", strength: 81, lastTriggered: "6 hrs ago" },
  { source: "Temporal Patterns", type: "Time-Series", strength: 73, lastTriggered: "1 day ago" },
];

const stats = [
  { label: "Creative Works", value: "1,247", icon: Sparkles, color: "text-fuchsia-500" },
  { label: "Novel Connections", value: "892", icon: Wand2, color: "text-pink-500" },
  { label: "Divergent Solutions", value: "34 per problem", icon: Target, color: "text-rose-500" },
  { label: "Avg Creativity Score", value: "78/100", icon: Star, color: "text-pink-400" },
  { label: "Inspiration Sources", value: "23", icon: Lightbulb, color: "text-fuchsia-400" },
  { label: "Failed Attempts", value: "156", icon: AlertTriangle, color: "text-semantic-success" },
];

const creativeByDomain = [
  { domain: "Lesson Planning", works: 412, avgScore: 84, icon: BookOpen, color: "bg-fuchsia-500/10 text-fuchsia-500" },
  { domain: "Communication", works: 287, avgScore: 81, icon: PenTool, color: "bg-pink-500/10 text-pink-500" },
  { domain: "Assessment Design", works: 198, avgScore: 79, icon: Target, color: "bg-rose-500/10 text-rose-500" },
  { domain: "Content Generation", works: 156, avgScore: 76, icon: Palette, color: "bg-fuchsia-400/10 text-fuchsia-400" },
  { domain: "Problem Solving", works: 112, avgScore: 82, icon: Brain, color: "bg-pink-400/10 text-pink-400" },
  { domain: "Creative Writing", works: 82, avgScore: 88, icon: Lightbulb, color: "bg-rose-400/10 text-rose-400" },
];

const colorShapes = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  x: 5 + Math.random() * 90,
  y: 5 + Math.random() * 90,
  size: 30 + Math.random() * 60,
  rotation: Math.random() * 360,
  opacity: 0.05 + Math.random() * 0.1,
  color: ["#d946ef", "#ec4899", "#f43f5e", "#e879f9"][i % 4],
  duration: 8 + Math.random() * 6,
}));

export default function CreativityLabPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/creativity-lab" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Creativity Lab"
          subtitle="The AI's generative capabilities, novel connections, and creative output"
          actions={
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-canvas border border-hairline rounded-lg text-xs text-ink-muted">
                <Download className="h-3.5 w-3.5" />
                Export
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-fuchsia-600 to-pink-600 text-white rounded-lg text-xs font-medium">
                <Sparkles className="h-3.5 w-3.5" />
                Generate Creative Work
              </button>
            </div>
          }
        />

        <div className="p-6">
          {/* Stats row */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-surface rounded-xl p-4 border border-hairline relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/5 via-transparent to-pink-500/5 pointer-events-none" />
                <div className="relative">
                  <div className="flex items-center gap-2 mb-2">
                    <stat.icon className={`h-4 w-4 ${stat.color}`} />
                    <span className="text-[10px] text-ink-muted uppercase tracking-wider">{stat.label}</span>
                  </div>
                  <div className="text-xl font-semibold text-ink">{stat.value}</div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Creative Output Gallery */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-surface rounded-xl border border-hairline p-6 mb-6 relative overflow-hidden"
          >
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              {colorShapes.map((shape) => (
                <motion.div
                  key={shape.id}
                  className="absolute rounded-full"
                  style={{
                    left: `${shape.x}%`,
                    top: `${shape.y}%`,
                    width: shape.size,
                    height: shape.size,
                    background: shape.color,
                    opacity: shape.opacity,
                  }}
                  animate={{
                    rotate: [shape.rotation, shape.rotation + 360],
                    scale: [1, 1.15, 1],
                  }}
                  transition={{ duration: shape.duration, repeat: Infinity }}
                />
              ))}
            </div>
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Palette className="h-4 w-4 text-fuchsia-500" />
                  <h3 className="font-medium text-ink">Creative Output Gallery</h3>
                </div>
                <button className="text-xs text-fuchsia-600 hover:underline">View All</button>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {creativeOutputGallery.map((work) => (
                  <motion.div
                    key={work.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-canvas/80 backdrop-blur-sm rounded-xl border border-hairline hover:border-fuchsia-500/30 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className={`px-1.5 py-0.5 rounded text-[9px] font-medium ${
                        work.type === "Lesson Plan" ? "bg-fuchsia-500/10 text-fuchsia-500" :
                        work.type === "Poem" ? "bg-pink-500/10 text-pink-500" :
                        work.type === "Story" ? "bg-rose-500/10 text-rose-500" :
                        work.type === "Analogy" ? "bg-fuchsia-400/10 text-fuchsia-400" :
                        "bg-pink-400/10 text-pink-400"
                      }`}>
                        {work.type}
                      </span>
                      <span className={`px-1.5 py-0.5 rounded text-[9px] font-medium ${
                        work.status === "published" ? "bg-semantic-success/10 text-semantic-success" : "bg-report-yellow/10 text-report-yellow"
                      }`}>
                        {work.status}
                      </span>
                    </div>
                    <h4 className="text-sm font-medium text-ink mb-3 line-clamp-2">{work.title}</h4>
                    <div className="grid grid-cols-3 gap-2 mb-2">
                      <div className="text-center">
                        <div className="text-[9px] text-ink-muted mb-0.5">Originality</div>
                        <div className="text-xs font-semibold text-fuchsia-500">{work.originality}</div>
                      </div>
                      <div className="text-center">
                        <div className="text-[9px] text-ink-muted mb-0.5">Usefulness</div>
                        <div className="text-xs font-semibold text-pink-500">{work.usefulness}</div>
                      </div>
                      <div className="text-center">
                        <div className="text-[9px] text-ink-muted mb-0.5">Surprise</div>
                        <div className="text-xs font-semibold text-rose-500">{work.surprise}</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] text-ink-tertiary">{work.createdAt}</span>
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 text-fuchsia-500" />
                        <span className="text-xs font-medium text-ink">{work.score}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-6 mb-6">
            {/* Novel Connections */}
            <div className="bg-surface rounded-xl border border-hairline p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Wand2 className="h-4 w-4 text-pink-500" />
                  <h3 className="font-medium text-ink">Novel Connections</h3>
                </div>
                <span className="text-[10px] text-ink-muted">Unexpected links found</span>
              </div>
              <div className="space-y-3">
                {novelConnections.map((conn, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="p-3 bg-canvas rounded-lg border border-hairline"
                  >
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-xs font-medium text-pink-600">{conn.source}</span>
                      <ArrowRight className="h-3 w-3 text-ink-muted flex-shrink-0" />
                      <span className="text-xs font-medium text-fuchsia-600">{conn.target}</span>
                    </div>
                    <p className="text-[10px] text-ink-muted leading-relaxed mb-2">{conn.insight}</p>
                    <div className="flex items-center justify-between">
                      <span className="px-1.5 py-0.5 rounded text-[9px] bg-pink-500/10 text-pink-500">{conn.domain}</span>
                      <span className="text-[10px] font-medium text-fuchsia-500">Strength: {conn.strength}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Divergent Thinking */}
            <div className="bg-surface rounded-xl border border-hairline p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Brain className="h-4 w-4 text-rose-500" />
                  <h3 className="font-medium text-ink">Divergent Thinking</h3>
                </div>
                <span className="text-[10px] text-ink-muted">Multiple solutions per problem</span>
              </div>
              <div className="space-y-5">
                {divergentThinking.map((item, i) => (
                  <div key={i}>
                    <p className="text-xs font-medium text-ink mb-3">{item.problem}</p>
                    <div className="space-y-2">
                      {item.solutions.map((sol, j) => (
                        <motion.div
                          key={j}
                          initial={{ opacity: 0, x: -5 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.1 + j * 0.05 }}
                          className="p-2.5 bg-canvas rounded-lg border border-hairline"
                        >
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-[10px] font-medium text-ink">{sol.approach}</span>
                          </div>
                          <div className="grid grid-cols-3 gap-2">
                            <div>
                              <div className="text-[8px] text-ink-muted mb-0.5">Feasibility</div>
                              <div className="w-full h-1 bg-surface rounded-full">
                                <div className="h-full bg-fuchsia-500 rounded-full" style={{ width: `${sol.feasibility}%` }} />
                              </div>
                            </div>
                            <div>
                              <div className="text-[8px] text-ink-muted mb-0.5">Impact</div>
                              <div className="w-full h-1 bg-surface rounded-full">
                                <div className="h-full bg-pink-500 rounded-full" style={{ width: `${sol.impact}%` }} />
                              </div>
                            </div>
                            <div>
                              <div className="text-[8px] text-ink-muted mb-0.5">Novelty</div>
                              <div className="w-full h-1 bg-surface rounded-full">
                                <div className="h-full bg-rose-500 rounded-full" style={{ width: `${sol.novelty}%` }} />
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6 mb-6">
            {/* Creative Score Breakdown */}
            <div className="bg-surface rounded-xl border border-hairline p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4 text-fuchsia-500" />
                  <h3 className="font-medium text-ink">Creative Score</h3>
                </div>
              </div>
              <div className="relative h-40 flex items-center justify-center mb-4">
                <div className="absolute w-36 h-36 rounded-full border-4 border-canvas" />
                <motion.div
                  className="absolute w-36 h-36 rounded-full border-4 border-fuchsia-500"
                  style={{ clipPath: "polygon(50% 50%, 50% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 0%, 50% 0%)" }}
                  initial={{ rotate: 0 }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                />
                <div className="text-center z-10">
                  <div className="text-3xl font-bold text-fuchsia-500">78</div>
                  <div className="text-[10px] text-ink-muted">/100 avg</div>
                </div>
              </div>
              <div className="space-y-3">
                {[
                  { label: "Originality", value: 82, color: "bg-fuchsia-500" },
                  { label: "Usefulness", value: 86, color: "bg-pink-500" },
                  { label: "Surprise", value: 74, color: "bg-rose-500" },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] text-ink-muted">{item.label}</span>
                      <span className="text-[10px] font-medium text-ink">{item.value}</span>
                    </div>
                    <div className="w-full h-2 bg-canvas rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${item.value}%` }}
                        transition={{ duration: 1 }}
                        className={`h-full rounded-full ${item.color}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Inspiration Engine */}
            <div className="bg-surface rounded-xl border border-hairline p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Lightbulb className="h-4 w-4 text-pink-500" />
                  <h3 className="font-medium text-ink">Inspiration Engine</h3>
                </div>
                <span className="text-[10px] text-ink-muted">What triggers creativity</span>
              </div>
              <div className="space-y-2.5">
                {inspirationSources.map((source, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center gap-3 p-3 bg-canvas rounded-lg"
                  >
                    <div className="w-2 h-2 rounded-full bg-pink-500 animate-pulse flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-0.5">
                        <span className="text-xs font-medium text-ink">{source.source}</span>
                        <span className="text-[10px] text-ink-muted">{source.strength}%</span>
                      </div>
                      <div className="flex items-center gap-2 text-[9px] text-ink-tertiary">
                        <span>{source.type}</span>
                        <span>&middot;</span>
                        <span>{source.lastTriggered}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Creative Failures */}
            <div className="bg-surface rounded-xl border border-hairline p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-rose-500" />
                  <h3 className="font-medium text-ink">Creative Failures</h3>
                </div>
                <span className="text-[10px] text-ink-muted">Learning opportunities</span>
              </div>
              <div className="space-y-3">
                {creativeFailures.map((failure) => (
                  <motion.div
                    key={failure.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="p-3 bg-canvas rounded-lg border-l-2 border-rose-500/40"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-medium text-ink">{failure.title}</span>
                      {failure.improved ? (
                        <CheckCircle className="h-3.5 w-3.5 text-semantic-success flex-shrink-0" />
                      ) : (
                        <AlertTriangle className="h-3.5 w-3.5 text-rose-500 flex-shrink-0" />
                      )}
                    </div>
                    <p className="text-[10px] text-ink-muted mb-1">Reason: {failure.reason}</p>
                    <p className="text-[10px] text-rose-500 font-medium mb-1">Lesson: {failure.lesson}</p>
                    <div className="text-[9px] text-ink-tertiary">{failure.attempts} attempts</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Creativity Metrics Over Time */}
            <div className="bg-surface rounded-xl border border-hairline p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <BarChart3 className="h-4 w-4 text-fuchsia-500" />
                  <h3 className="font-medium text-ink">Creativity Metrics Over Time</h3>
                </div>
              </div>
              <div className="h-48 relative">
                <svg className="w-full h-full" viewBox="0 0 600 200" preserveAspectRatio="none">
                  {/* Grid lines */}
                  {[0, 50, 100, 150, 200].map((y) => (
                    <line key={y} x1="0" y1={y} x2="600" y2={y} stroke="currentColor" strokeOpacity="0.05" strokeWidth="1" />
                  ))}
                  {/* Originality line */}
                  <motion.polyline
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.5 }}
                    points={creativityMetrics.map((d, i) => `${i * 100 + 50},${200 - d.originality * 2}`).join(" ")}
                    fill="none"
                    stroke="#d946ef"
                    strokeWidth="2"
                  />
                  {/* Usefulness line */}
                  <motion.polyline
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.5, delay: 0.2 }}
                    points={creativityMetrics.map((d, i) => `${i * 100 + 50},${200 - d.usefulness * 2}`).join(" ")}
                    fill="none"
                    stroke="#ec4899"
                    strokeWidth="2"
                  />
                  {/* Surprise line */}
                  <motion.polyline
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.5, delay: 0.4 }}
                    points={creativityMetrics.map((d, i) => `${i * 100 + 50},${200 - d.surprise * 2}`).join(" ")}
                    fill="none"
                    stroke="#f43f5e"
                    strokeWidth="2"
                  />
                </svg>
                {/* X-axis labels */}
                <div className="absolute bottom-0 left-0 right-0 flex justify-between text-[9px] text-ink-muted px-12">
                  {creativityMetrics.map((d) => (
                    <span key={d.month}>{d.month}</span>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-center gap-4 mt-3 text-[10px]">
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-fuchsia-500" /> Originality</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-pink-500" /> Usefulness</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-rose-500" /> Surprise</span>
              </div>
            </div>

            {/* Creativity by Domain */}
            <div className="bg-surface rounded-xl border border-hairline p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Palette className="h-4 w-4 text-pink-500" />
                  <h3 className="font-medium text-ink">Creativity by Domain</h3>
                </div>
              </div>
              <div className="space-y-3">
                {creativeByDomain.map((domain) => (
                  <div key={domain.domain} className="flex items-center gap-3 p-3 bg-canvas rounded-lg">
                    <div className={`w-10 h-10 rounded-lg ${domain.color} flex items-center justify-center flex-shrink-0`}>
                      <domain.icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-medium text-ink">{domain.domain}</span>
                        <span className="text-xs font-medium text-fuchsia-500">{domain.avgScore}</span>
                      </div>
                      <div className="flex items-center justify-between text-[10px] text-ink-muted">
                        <span>{domain.works} works</span>
                        <div className="w-20 h-1.5 bg-surface rounded-full overflow-hidden">
                          <div className="h-full bg-fuchsia-500 rounded-full" style={{ width: `${domain.avgScore}%` }} />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
