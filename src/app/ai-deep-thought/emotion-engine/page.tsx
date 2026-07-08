"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  DashboardSidebar,
  DashboardHeader,
} from "@/components/layout/DashboardSidebar";
import {
  Heart,
  Smile,
  Frown,
  Meh,
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  Users,
  MessageSquare,
  BarChart3,
  Brain,
  Activity,
  Sparkles,
  Target,
  RefreshCw,
  ChevronRight,
  Eye,
  ThumbsUp,
  Zap,
  Shield,
  BookOpen,
  GraduationCap,
} from "lucide-react";

const stats = [
  { label: "Empathy Score", value: "91/100", icon: Heart, color: "text-semantic-danger" },
  { label: "Emotional Accuracy", value: "89.4%", icon: Target, color: "text-semantic-success" },
  { label: "Tones Mastered", value: "24", icon: MessageSquare, color: "text-report-blue" },
  { label: "Context Adaptations", value: "1,247", icon: Activity, color: "text-fin-purple" },
  { label: "User Satisfaction", value: "94.2%", icon: ThumbsUp, color: "text-fin-orange" },
  { label: "Emotional Range", value: "0.82/1.0", icon: Sparkles, color: "text-semantic-success" },
];

const emotionDetections = [
  { emotion: "Empathy", level: 92, icon: Heart, color: "text-semantic-danger", contexts: ["Parent queries", "Student help"], count: 342 },
  { emotion: "Urgency", level: 78, icon: Zap, color: "text-fin-orange", contexts: ["Admin tasks", "Crisis response"], count: 156 },
  { emotion: "Frustration", level: 45, icon: Frown, color: "text-report-yellow", contexts: ["Parent complaints", "System errors"], count: 89 },
  { emotion: "Joy", level: 85, icon: Smile, color: "text-semantic-success", contexts: ["Achievements", "Positive feedback"], count: 234 },
  { emotion: "Concern", level: 81, icon: AlertTriangle, color: "text-fin-purple", contexts: ["Student welfare", "Safety issues"], count: 167 },
  { emotion: "Neutrality", level: 68, icon: Meh, color: "text-ink-muted", contexts: ["Routine queries", "Informational"], count: 445 },
];

const emotionalPatterns = [
  {
    context: "Parent Queries",
    topEmotions: [
      { emotion: "Empathy", percentage: 45 },
      { emotion: "Reassurance", percentage: 30 },
      { emotion: "Patience", percentage: 25 },
    ],
    avgResponse: "Warm, supportive",
    sampleCount: 567,
  },
  {
    context: "Student Help",
    topEmotions: [
      { emotion: "Encouragement", percentage: 40 },
      { emotion: "Empathy", percentage: 35 },
      { emotion: "Clarity", percentage: 25 },
    ],
    avgResponse: "Patient, educational",
    sampleCount: 892,
  },
  {
    context: "Admin Tasks",
    topEmotions: [
      { emotion: "Efficiency", percentage: 50 },
      { emotion: "Professionalism", percentage: 35 },
      { emotion: "Clarity", percentage: 15 },
    ],
    avgResponse: "Direct, professional",
    sampleCount: 1247,
  },
  {
    context: "Crisis Response",
    topEmotions: [
      { emotion: "Calm", percentage: 38 },
      { emotion: "Urgency", percentage: 35 },
      { emotion: "Reassurance", percentage: 27 },
    ],
    avgResponse: "Composed, action-oriented",
    sampleCount: 89,
  },
];

const toneAnalysis = [
  { tone: "Warm & Supportive", usage: 34, appropriateness: 96, contexts: ["Parent emails", "Student concerns"] },
  { tone: "Professional & Direct", usage: 28, appropriateness: 94, contexts: ["Admin reports", "Staff comms"] },
  { tone: "Encouraging & Positive", usage: 22, appropriateness: 91, contexts: ["Student feedback", "Achievements"] },
  { tone: "Calm & Reassuring", usage: 16, appropriateness: 88, contexts: ["Crisis situations", "Complaints"] },
];

const sentimentCalibration = [
  { metric: "Over-Emotion Detection", current: 12, target: 8, status: "improving" },
  { metric: "Under-Emotion Detection", current: 6, target: 5, status: "stable" },
  { metric: "Tone Mismatch Rate", current: 4.2, target: 3, status: "improving" },
  { metric: "Cultural Sensitivity", current: 94, target: 95, status: "stable" },
  { metric: "Age-Appropriate Tone", current: 97, target: 98, status: "stable" },
];

const eiQuizzes = [
  { name: "Empathy Assessment", score: 92, maxScore: 100, date: "Today" },
  { name: "Context Awareness", score: 88, maxScore: 100, date: "Yesterday" },
  { name: "Tone Matching", score: 95, maxScore: 100, date: "2 days ago" },
  { name: "Emotional Regulation", score: 85, maxScore: 100, date: "3 days ago" },
];

const emotionalRange = [
  { emotion: "Joy", intensity: 85, barColor: "bg-semantic-success" },
  { emotion: "Trust", intensity: 91, barColor: "bg-report-blue" },
  { emotion: "Fear", intensity: 23, barColor: "bg-report-yellow" },
  { emotion: "Surprise", intensity: 45, barColor: "bg-fin-purple" },
  { emotion: "Sadness", intensity: 31, barColor: "bg-ink-muted" },
  { emotion: "Disgust", intensity: 12, barColor: "bg-semantic-danger" },
  { emotion: "Anger", intensity: 8, barColor: "bg-fin-orange" },
  { emotion: "Anticipation", intensity: 72, barColor: "bg-fin-orange" },
];

export default function EmotionEnginePage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedEmotion, setSelectedEmotion] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/emotion-engine" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Emotion Engine"
          subtitle="Emotional intelligence simulation for empathetic AI interactions"
          actions={
            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-fin-purple/10 text-fin-purple rounded-lg text-xs font-medium hover:bg-fin-purple/20 transition-colors">
              <RefreshCw className="h-3.5 w-3.5" />
              Calibrate Emotions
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

          {/* Emotion Wheel Visualization */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-surface rounded-xl border border-hairline p-6 mb-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-medium text-ink flex items-center gap-2">
                <Heart className="h-4 w-4 text-fin-purple" />
                Emotion Wheel Visualization
              </h3>
              <div className="flex items-center gap-2 text-[10px] text-ink-muted">
                <span className="w-2 h-2 rounded-full bg-semantic-success" /> High
                <span className="w-2 h-2 rounded-full bg-report-yellow ml-2" /> Medium
                <span className="w-2 h-2 rounded-full bg-ink-muted ml-2" /> Low
              </div>
            </div>
            <div className="relative h-72 bg-gradient-to-br from-fin-purple/5 via-semantic-danger/5 to-fin-orange/5 rounded-lg overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                {/* Central emotion core */}
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-fin-purple to-fin-orange flex items-center justify-center shadow-lg">
                  <Heart className="h-10 w-10 text-white" />
                </div>
                {/* Orbiting emotion nodes */}
                {emotionalRange.map((emotion, i) => {
                  const angle = (i / emotionalRange.length) * Math.PI * 2 - Math.PI / 2;
                  const radius = 120;
                  const x = Math.cos(angle) * radius;
                  const y = Math.sin(angle) * radius;
                  return (
                    <motion.div
                      key={emotion.emotion}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3 + i * 0.1 }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                      style={{ left: `calc(50% + ${x}px)`, top: `calc(50% + ${y}px)` }}
                      onClick={() => setSelectedEmotion(emotion.emotion)}
                    >
                      <div className={`w-16 h-16 rounded-full flex items-center justify-center border-2 transition-all ${
                        selectedEmotion === emotion.emotion ? "scale-110 shadow-lg border-fin-purple" : "border-hairline"
                      }`} style={{ background: `linear-gradient(135deg, rgba(147,51,234,${emotion.intensity / 200}), rgba(244,63,94,${emotion.intensity / 200}))` }}>
                        <div className="text-center">
                          <div className="text-[10px] font-medium text-white">{emotion.emotion}</div>
                          <div className="text-[8px] text-white/80">{emotion.intensity}%</div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Left column - Emotion Detection */}
            <div className="space-y-6">
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4 flex items-center gap-2">
                  <Eye className="h-4 w-4 text-fin-purple" />
                  Emotion Detection
                </h3>
                <div className="space-y-3">
                  {emotionDetections.map((det) => (
                    <div key={det.emotion} className="p-3 bg-canvas rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <det.icon className={`h-4 w-4 ${det.color}`} />
                          <span className="text-xs font-medium text-ink">{det.emotion}</span>
                        </div>
                        <span className={`text-sm font-semibold ${det.color}`}>{det.level}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-surface rounded-full mb-2">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${det.level}%` }}
                          transition={{ duration: 0.8 }}
                          className={`h-full rounded-full ${det.level >= 80 ? "bg-semantic-success" : det.level >= 50 ? "bg-report-yellow" : "bg-ink-muted"}`}
                        />
                      </div>
                      <div className="flex items-center justify-between text-[10px] text-ink-muted">
                        <span>{det.count} detections</span>
                        <span>{det.contexts.join(", ")}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4 flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-fin-purple" />
                  EI Quizzes
                </h3>
                <div className="space-y-3">
                  {eiQuizzes.map((quiz, i) => (
                    <div key={i} className="p-3 bg-canvas rounded-lg">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-medium text-ink">{quiz.name}</span>
                        <span className="text-sm font-semibold text-fin-purple">{quiz.score}/{quiz.maxScore}</span>
                      </div>
                      <div className="w-full h-1.5 bg-surface rounded-full">
                        <div
                          className="h-full rounded-full bg-fin-purple"
                          style={{ width: `${(quiz.score / quiz.maxScore) * 100}%` }}
                        />
                      </div>
                      <span className="text-[10px] text-ink-muted mt-1 block">{quiz.date}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right column - Emotional Patterns & Tone */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4 flex items-center gap-2">
                  <Activity className="h-4 w-4 text-fin-purple" />
                  Emotional Patterns by Context
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {emotionalPatterns.map((pattern, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="p-4 bg-canvas rounded-lg border border-hairline"
                    >
                      <h4 className="text-sm font-medium text-ink mb-3">{pattern.context}</h4>
                      <div className="space-y-2 mb-3">
                        {pattern.topEmotions.map((te) => (
                          <div key={te.emotion}>
                            <div className="flex items-center justify-between text-[10px] mb-1">
                              <span className="text-ink-muted">{te.emotion}</span>
                              <span className="font-medium text-ink">{te.percentage}%</span>
                            </div>
                            <div className="w-full h-1 bg-surface rounded-full">
                              <div className="h-full rounded-full bg-fin-purple" style={{ width: `${te.percentage}%` }} />
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="flex items-center justify-between text-[10px] text-ink-muted">
                        <span>Response: {pattern.avgResponse}</span>
                        <span>{pattern.sampleCount} samples</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4 flex items-center gap-2">
                  <MessageSquare className="h-4 w-4 text-fin-purple" />
                  Response Tone Analysis
                </h3>
                <div className="space-y-3">
                  {toneAnalysis.map((tone, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="p-3 bg-canvas rounded-lg flex items-center justify-between"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-medium text-ink">{tone.tone}</span>
                          <span className="px-1.5 py-0.5 bg-fin-purple/10 text-fin-purple rounded text-[10px] font-medium">{tone.usage}%</span>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {tone.contexts.map((ctx) => (
                            <span key={ctx} className="text-[10px] text-ink-muted">{ctx}</span>
                          ))}
                        </div>
                      </div>
                      <div className="text-right ml-4">
                        <div className="text-lg font-semibold text-semantic-success">{tone.appropriateness}%</div>
                        <div className="text-[10px] text-ink-muted">appropriate</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom row - Emotional Range & Sentiment Calibration */}
          <div className="grid lg:grid-cols-2 gap-6 mt-6">
            <div className="bg-surface rounded-xl border border-hairline p-5">
              <h3 className="font-medium text-ink mb-4 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-fin-purple" />
                Emotional Range Spectrum
              </h3>
              <div className="space-y-3">
                {emotionalRange.map((emotion) => (
                  <div key={emotion.emotion} className="flex items-center gap-3">
                    <span className="text-xs text-ink w-24 text-right">{emotion.emotion}</span>
                    <div className="flex-1 h-3 bg-canvas rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${emotion.intensity}%` }}
                        transition={{ duration: 0.8 }}
                        className={`h-full rounded-full ${emotion.barColor}`}
                      />
                    </div>
                    <span className="text-[10px] font-medium text-ink w-8">{emotion.intensity}%</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-3 border-t border-hairline flex items-center justify-between text-[10px] text-ink-muted">
                <span>Emotional Range Score</span>
                <span className="font-semibold text-fin-purple">0.82 / 1.0</span>
              </div>
            </div>

            <div className="bg-surface rounded-xl border border-hairline p-5">
              <h3 className="font-medium text-ink mb-4 flex items-center gap-2">
                <Target className="h-4 w-4 text-fin-purple" />
                Sentiment Calibration
              </h3>
              <div className="space-y-4">
                {sentimentCalibration.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="p-3 bg-canvas rounded-lg"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-ink">{item.metric}</span>
                      <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${
                        item.status === "improving" ? "bg-semantic-success/10 text-semantic-success" : "bg-report-yellow/10 text-report-yellow"
                      }`}>
                        {item.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-[10px]">
                      <span className="text-ink-muted">Current: <span className="font-medium text-ink">{item.current}%</span></span>
                      <span className="text-ink-muted">Target: <span className="font-medium text-fin-purple">{item.target}%</span></span>
                    </div>
                    <div className="w-full h-1.5 bg-surface rounded-full mt-2">
                      <div
                        className="h-full rounded-full bg-fin-purple"
                        style={{ width: `${(item.current / item.target) * 100}%` }}
                      />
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
