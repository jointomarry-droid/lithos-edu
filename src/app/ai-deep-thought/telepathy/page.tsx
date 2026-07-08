"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  DashboardSidebar,
  DashboardHeader,
} from "@/components/layout/DashboardSidebar";
import {
  Brain,
  Eye,
  Zap,
  Target,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Network,
  Search,
  Shield,
  Users,
  BookOpen,
  GraduationCap,
  BarChart3,
  Filter,
  RefreshCw,
  ChevronRight,
  Activity,
  Layers,
  Radio,
  GitMerge,
  Heart,
  MessageSquare,
  Sparkles,
} from "lucide-react";

const stats = [
  { label: "Intent Accuracy", value: "89.4%", icon: Target, color: "text-semantic-success" },
  { label: "Subtext Detection", value: "847 cases", icon: Eye, color: "text-fin-cyan" },
  { label: "Prediction Accuracy", value: "76.8%", icon: TrendingUp, color: "text-fin-teal" },
  { label: "Semantic Depth", value: "4.2 layers avg", icon: Layers, color: "text-fin-purple" },
  { label: "User Satisfaction", value: "96.1%", icon: Heart, color: "text-fin-orange" },
  { label: "Communication Styles", value: "47 mapped", icon: MessageSquare, color: "text-report-blue" },
];

const intentDetections = [
  {
    id: "INT-001",
    surfaceText: "Can you check on Johnny's grades?",
    inferredIntent: "Parent concerned about academic performance, seeking reassurance",
    confidence: 94,
    contextClues: ["Time of semester", "Previous emails", "Grade trend"],
    urgency: "medium",
    emotionalState: "Concerned",
  },
  {
    id: "INT-002",
    surfaceText: "The system is slow again",
    inferredIntent: "Frustration with technology, needs acknowledgment before solution",
    confidence: 91,
    contextClues: ["Previous reports", "Time of day", "User type"],
    urgency: "high",
    emotionalState: "Frustrated",
  },
  {
    id: "INT-003",
    surfaceText: "When is the next holiday?",
    inferredIntent: "Planning personal time, possibly seeking extended break",
    confidence: 87,
    contextClues: ["Calendar proximity", "User role", "Season"],
    urgency: "low",
    emotionalState: "Neutral",
  },
  {
    id: "INT-004",
    surfaceText: "This report looks wrong",
    inferredIntent: "Data accuracy concern, needs validation and correction",
    confidence: 92,
    contextClues: ["Report type", "Recent changes", "User expertise"],
    urgency: "high",
    emotionalState: "Skeptical",
  },
  {
    id: "INT-005",
    surfaceText: "Thanks for your help",
    inferredIntent: "Genuine gratitude, potential for deeper relationship building",
    confidence: 88,
    contextClues: ["Interaction history", "Tone", "Context"],
    urgency: "low",
    emotionalState: "Grateful",
  },
];

const contextualReadings = [
  {
    input: "Fine.",
    subtext: "Dismissive or frustrated — not actually fine",
    tone: "Passive-aggressive",
    urgency: "medium",
    recommendedApproach: "Acknowledge concern directly",
  },
  {
    input: "When you get a chance...",
    subtext: "Urgent but polite — wants immediate attention",
    tone: "Polite urgency",
    urgency: "high",
    recommendedApproach: "Prioritize response",
  },
  {
    input: "Interesting...",
    subtext: "Skeptical or uncertain — needs convincing",
    tone: "Reserved",
    urgency: "low",
    recommendedApproach: "Provide evidence and details",
  },
  {
    input: "Per my last email...",
    subtext: "Frustrated with repetition — previous communication was ignored",
    tone: "Passive-aggressive",
    urgency: "high",
    recommendedApproach: "Apologize and address directly",
  },
];

const emotionInferences = [
  { pattern: "Short sentences + exclamation marks", emotion: "Frustration/Anger", accuracy: 87, examples: 234 },
  { pattern: "Multiple question marks", emotion: "Confusion/Urgency", accuracy: 82, examples: 189 },
  { pattern: "Ellipsis usage (...)", emotion: "Hesitation/Uncertainty", accuracy: 79, examples: 156 },
  { pattern: "ALL CAPS words", emotion: "Emphasis/Frustration", accuracy: 91, examples: 87 },
  { pattern: "Positive emojis + short text", emotion: "Genuine satisfaction", accuracy: 85, examples: 312 },
  { pattern: "Formal tone in casual context", emotion: "Displeasure/Complaint", accuracy: 88, examples: 145 },
];

const predictionChains = [
  {
    currentInput: "What's the attendance rate?",
    predictedNext: ["Breakdown by grade level", "Comparison to last month", "Specific student concerns"],
    confidence: 82,
    chainLength: 4,
  },
  {
    currentInput: "How is the science fair going?",
    predictedNext: ["Participant list", "Judging criteria", "Timeline updates", "Budget status"],
    confidence: 76,
    chainLength: 5,
  },
  {
    currentInput: "I need help with enrollment",
    predictedNext: ["Current capacity", "Application process", "Required documents", "Deadline info"],
    confidence: 89,
    chainLength: 4,
  },
];

const meaningLayers = [
  {
    surface: "The fees are too high",
    literal: "User thinks costs exceed value",
    implied: "Seeking justification or alternatives",
    underlying: "Budget constraints, comparing to competitors",
  },
  {
    surface: "Can the AI do this?",
    literal: "Asking about AI capability",
    implied: "Testing system limits or seeking reassurance",
    underlying: "Concern about job security or quality",
  },
  {
    surface: "We tried that before",
    literal: "Previous attempt existed",
    implied: "Skepticism about new approach",
    underlying: "Fear of wasting time/resources again",
  },
];

const communicationPatterns = [
  { userType: "Parents", style: "Direct but emotional", avgLength: "2-3 sentences", peakHours: "8-9 AM, 6-8 PM", commonTone: "Concerned" },
  { userType: "Teachers", style: "Professional, detail-oriented", avgLength: "3-5 sentences", peakHours: "7-8 AM, 3-5 PM", commonTone: "Efficient" },
  { userType: "Admin", style: "Formal, data-focused", avgLength: "1-2 sentences", peakHours: "9 AM-12 PM", commonTone: "Authoritative" },
  { userType: "Students", style: "Casual, brief", avgLength: "1 sentence", peakHours: "12-2 PM, 8-10 PM", commonTone: "Inquisitive" },
];

const semanticDepthScores = [
  { interaction: "Parent email about grades", depth: 4.8, layers: 5,理解: "Deep" },
  { interaction: "Teacher query about schedule", depth: 2.1, layers: 2,理解: "Surface" },
  { interaction: "Admin report request", depth: 2.8, layers: 3,理解: "Moderate" },
  { interaction: "Student help request", depth: 3.5, layers: 4,理解: "Moderate-Deep" },
  { interaction: "Parent complaint", depth: 5.0, layers: 5,理解: "Deep" },
];

const empathyBridge = [
  { situation: "Parent worried about child's progress", understanding: "Fear of child falling behind, feeling helpless", response: "Reassure with specific data, offer concrete next steps", effectiveness: 94 },
  { situation: "Teacher overwhelmed with workload", understanding: "Feeling unsupported, heading toward burnout", response: "Acknowledge effort, suggest automation for repetitive tasks", effectiveness: 88 },
  { situation: "Student confused about assignment", understanding: "Fear of asking 'stupid' question, frustration", response: "Normalize the question, provide clear step-by-step guidance", effectiveness: 91 },
];

export default function TelepathyPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("intent");

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/telepathy" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Telepathy — Deep Understanding"
          subtitle="Multi-modal understanding, reading between the lines, inferring true intent"
          actions={
            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-fin-cyan/10 text-fin-cyan rounded-lg text-xs font-medium hover:bg-fin-cyan/20 transition-colors">
              <RefreshCw className="h-3.5 w-3.5" />
              Calibrate Understanding
            </button>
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
                className="bg-surface rounded-xl p-4 border border-hairline"
              >
                <div className="flex items-center gap-2 mb-2">
                  <stat.icon className={`h-4 w-4 ${stat.color}`} />
                  <span className="text-[10px] text-ink-muted">{stat.label}</span>
                </div>
                <div className="text-2xl font-semibold text-ink">{stat.value}</div>
              </motion.div>
            ))}
          </div>

          {/* Concentric Circles Visualization — Depth of Understanding */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-surface rounded-xl border border-hairline p-6 mb-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-medium text-ink flex items-center gap-2">
                <Radio className="h-4 w-4 text-fin-cyan" />
                Depth of Understanding — Concentric Layers
              </h3>
              <div className="flex items-center gap-2 text-[10px] text-ink-muted">
                <span className="w-2 h-2 rounded-full bg-fin-cyan" /> Surface
                <span className="w-2 h-2 rounded-full bg-fin-teal ml-2" /> Literal
                <span className="w-2 h-2 rounded-full bg-fin-purple ml-2" /> Implied
                <span className="w-2 h-2 rounded-full bg-fin-orange ml-2" /> Underlying
              </div>
            </div>
            <div className="relative h-72 bg-gradient-to-br from-fin-cyan/5 via-fin-teal/5 to-fin-purple/5 rounded-lg overflow-hidden flex items-center justify-center">
              {/* Concentric circles */}
              {[220, 170, 120, 70].map((size, i) => (
                <motion.div
                  key={size}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 + i * 0.15, duration: 0.6 }}
                  className={`absolute rounded-full border-2 ${
                    i === 0 ? "border-fin-cyan/30" : i === 1 ? "border-fin-teal/40" : i === 2 ? "border-fin-purple/50" : "border-fin-orange/60"
                  }`}
                  style={{ width: size, height: size }}
                />
              ))}
              {/* Center core */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 }}
                className="relative z-10 w-16 h-16 rounded-full bg-gradient-to-br from-fin-cyan to-fin-teal flex items-center justify-center shadow-lg"
              >
                <Brain className="h-8 w-8 text-white" />
              </motion.div>
              {/* Layer labels */}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="absolute right-8 top-1/2 -translate-y-1/2 space-y-3">
                {[
                  { label: "Surface Meaning", depth: "What they said", color: "text-fin-cyan" },
                  { label: "Literal Meaning", depth: "What they meant", color: "text-fin-teal" },
                  { label: "Implied Meaning", depth: "What they暗示", color: "text-fin-purple" },
                  { label: "Underlying Need", depth: "What they truly need", color: "text-fin-orange" },
                ].map((layer, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full bg-current ${layer.color}`} />
                    <div>
                      <div className={`text-xs font-medium ${layer.color}`}>{layer.label}</div>
                      <div className="text-[10px] text-ink-muted">{layer.depth}</div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Left column — Intent Detection & Emotion Inference */}
            <div className="space-y-6">
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4 flex items-center gap-2">
                  <Target className="h-4 w-4 text-fin-cyan" />
                  Intent Detection
                </h3>
                <div className="space-y-3">
                  {intentDetections.map((det) => (
                    <motion.div
                      key={det.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="p-3 bg-canvas rounded-lg border border-hairline hover:border-fin-cyan/30 transition-colors"
                    >
                      <div className="flex items-start justify-between mb-1">
                        <span className="text-[10px] font-mono text-ink-muted">{det.id}</span>
                        <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${
                          det.urgency === "high" ? "bg-semantic-danger/10 text-semantic-danger" :
                          det.urgency === "medium" ? "bg-report-yellow/10 text-report-yellow" :
                          "bg-semantic-success/10 text-semantic-success"
                        }`}>
                          {det.urgency}
                        </span>
                      </div>
                      <p className="text-xs text-ink font-medium mb-1">"{det.surfaceText}"</p>
                      <p className="text-[10px] text-fin-cyan mb-1">→ {det.inferredIntent}</p>
                      <div className="flex items-center gap-2 text-[10px] text-ink-muted">
                        <span>{det.confidence}% confidence</span>
                        <span>·</span>
                        <span>{det.emotionalState}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4 flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-fin-cyan" />
                  Emotion Inference Patterns
                </h3>
                <div className="space-y-3">
                  {emotionInferences.map((inf, i) => (
                    <div key={i} className="p-3 bg-canvas rounded-lg">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-medium text-ink">{inf.emotion}</span>
                        <span className="text-[10px] font-semibold text-fin-cyan">{inf.accuracy}%</span>
                      </div>
                      <p className="text-[10px] text-ink-muted mb-1 font-mono">{inf.pattern}</p>
                      <div className="text-[10px] text-ink-tertiary">{inf.examples} examples analyzed</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right column — Contextual Reading & Meaning Layers */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4 flex items-center gap-2">
                  <Eye className="h-4 w-4 text-fin-cyan" />
                  Contextual Reading — Subtext Detection
                </h3>
                <div className="grid md:grid-cols-2 gap-3">
                  {contextualReadings.map((reading, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="p-4 bg-canvas rounded-lg border border-hairline"
                    >
                      <p className="text-sm text-ink font-medium mb-2">"{reading.input}"</p>
                      <p className="text-[10px] text-fin-cyan mb-2">Subtext: {reading.subtext}</p>
                      <div className="flex items-center gap-2 text-[10px] text-ink-muted">
                        <span className={`px-1.5 py-0.5 rounded font-medium ${
                          reading.urgency === "high" ? "bg-semantic-danger/10 text-semantic-danger" :
                          reading.urgency === "medium" ? "bg-report-yellow/10 text-report-yellow" :
                          "bg-semantic-success/10 text-semantic-success"
                        }`}>
                          {reading.urgency}
                        </span>
                        <span>{reading.tone}</span>
                      </div>
                      <p className="text-[10px] text-ink-tertiary mt-2">→ {reading.recommendedApproach}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4 flex items-center gap-2">
                  <Layers className="h-4 w-4 text-fin-purple" />
                  Meaning Layers Analysis
                </h3>
                <div className="space-y-4">
                  {meaningLayers.map((layer, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="p-4 bg-canvas rounded-lg"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-6 h-6 rounded-full bg-fin-cyan/20 flex items-center justify-center text-[10px] font-bold text-fin-cyan">S</div>
                        <div className="w-6 h-6 rounded-full bg-fin-teal/20 flex items-center justify-center text-[10px] font-bold text-fin-teal">L</div>
                        <div className="w-6 h-6 rounded-full bg-fin-purple/20 flex items-center justify-center text-[10px] font-bold text-fin-purple">I</div>
                        <div className="w-6 h-6 rounded-full bg-fin-orange/20 flex items-center justify-center text-[10px] font-bold text-fin-orange">U</div>
                      </div>
                      <div className="grid grid-cols-4 gap-2 text-[10px]">
                        <div className="p-2 bg-fin-cyan/5 rounded border border-fin-cyan/20">
                          <div className="font-medium text-fin-cyan mb-0.5">Surface</div>
                          <div className="text-ink-muted">{layer.surface}</div>
                        </div>
                        <div className="p-2 bg-fin-teal/5 rounded border border-fin-teal/20">
                          <div className="font-medium text-fin-teal mb-0.5">Literal</div>
                          <div className="text-ink-muted">{layer.literal}</div>
                        </div>
                        <div className="p-2 bg-fin-purple/5 rounded border border-fin-purple/20">
                          <div className="font-medium text-fin-purple mb-0.5">Implied</div>
                          <div className="text-ink-muted">{layer.implied}</div>
                        </div>
                        <div className="p-2 bg-fin-orange/5 rounded border border-fin-orange/20">
                          <div className="font-medium text-fin-orange mb-0.5">Underlying</div>
                          <div className="text-ink-muted">{layer.underlying}</div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Prediction Chains */}
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4 flex items-center gap-2">
                  <GitMerge className="h-4 w-4 text-fin-teal" />
                  Prediction Chains — What Users Will Ask Next
                </h3>
                <div className="space-y-3">
                  {predictionChains.map((chain, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="p-4 bg-canvas rounded-lg border border-hairline"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-xs font-medium text-ink">Current: "{chain.currentInput}"</p>
                        <span className="text-[10px] font-semibold text-fin-teal">{chain.confidence}%</span>
                      </div>
                      <div className="flex items-center gap-2 flex-wrap">
                        {chain.predictedNext.map((pred, j) => (
                          <div key={j} className="flex items-center gap-1">
                            <span className="px-2 py-1 bg-fin-teal/10 text-fin-teal rounded text-[10px]">{pred}</span>
                            {j < chain.predictedNext.length - 1 && <ChevronRight className="h-3 w-3 text-ink-muted" />}
                          </div>
                        ))}
                      </div>
                      <div className="text-[10px] text-ink-tertiary mt-2">Chain length: {chain.chainLength} steps</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom row — Communication Patterns & Semantic Depth & Empathy Bridge */}
          <div className="grid lg:grid-cols-3 gap-6 mt-6">
            <div className="bg-surface rounded-xl border border-hairline p-5">
              <h3 className="font-medium text-ink mb-4 flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-fin-cyan" />
                Communication Patterns by User Type
              </h3>
              <div className="space-y-3">
                {communicationPatterns.map((cp, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="p-3 bg-canvas rounded-lg"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-medium text-ink">{cp.userType}</span>
                      <span className="text-[10px] text-fin-cyan">{cp.commonTone}</span>
                    </div>
                    <p className="text-[10px] text-ink-muted mb-1">Style: {cp.style}</p>
                    <div className="flex items-center gap-3 text-[10px] text-ink-muted">
                      <span>Avg: {cp.avgLength}</span>
                      <span>Peak: {cp.peakHours}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="bg-surface rounded-xl border border-hairline p-5">
              <h3 className="font-medium text-ink mb-4 flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-fin-purple" />
                Semantic Depth Scores
              </h3>
              <div className="space-y-3">
                {semanticDepthScores.map((sd, i) => (
                  <div key={i} className="p-3 bg-canvas rounded-lg">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-medium text-ink truncate">{sd.interaction}</span>
                      <span className="text-sm font-semibold text-fin-purple">{sd.depth}</span>
                    </div>
                    <div className="w-full h-1.5 bg-surface rounded-full">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(sd.depth / 5) * 100}%` }}
                        transition={{ duration: 0.8 }}
                        className="h-full rounded-full bg-fin-purple"
                      />
                    </div>
                    <div className="flex items-center justify-between text-[10px] text-ink-muted mt-1">
                      <span>{sd.layers} layers</span>
                      <span>{sd.理解}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-surface rounded-xl border border-hairline p-5">
              <h3 className="font-medium text-ink mb-4 flex items-center gap-2">
                <Heart className="h-4 w-4 text-fin-orange" />
                Empathy Bridge — Understanding → Response
              </h3>
              <div className="space-y-3">
                {empathyBridge.map((eb, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="p-3 bg-canvas rounded-lg border-l-2 border-fin-orange"
                  >
                    <p className="text-xs font-medium text-ink mb-1">{eb.situation}</p>
                    <p className="text-[10px] text-fin-cyan mb-1">Understanding: {eb.understanding}</p>
                    <p className="text-[10px] text-fin-orange mb-1">Response: {eb.response}</p>
                    <div className="flex items-center justify-between text-[10px] text-ink-muted">
                      <span>Effectiveness</span>
                      <span className="font-semibold text-semantic-success">{eb.effectiveness}%</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
