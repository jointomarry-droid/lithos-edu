"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  DashboardSidebar,
  DashboardHeader,
} from "@/components/layout/DashboardSidebar";
import {
  Heart,
  TrendingUp,
  TrendingDown,
  Minus,
  Users,
  MessageSquare,
  Smile,
  Frown,
  Meh,
  BarChart3,
  Filter,
  Download,
  Sparkles,
  AlertTriangle,
  CheckCircle,
  Target,
  Globe,
  Clock,
} from "lucide-react";

const sentimentData = [
  { group: "Parents", positive: 72, neutral: 18, negative: 10, trend: "up", delta: 3.2 },
  { group: "Students", positive: 68, neutral: 22, negative: 10, trend: "up", delta: 1.8 },
  { group: "Teachers", positive: 85, neutral: 10, negative: 5, trend: "up", delta: 2.1 },
  { group: "Staff", positive: 78, neutral: 15, negative: 7, trend: "down", delta: -0.5 },
];

const recentSentiments = [
  { text: "The new AI homework assistant is really helpful for my child's learning.", source: "Parent", sentiment: "positive", topic: "AI Tools", time: "2 min ago" },
  { text: "I'm concerned about the amount of screen time in online classes.", source: "Parent", sentiment: "negative", topic: "Screen Time", time: "15 min ago" },
  { text: "The school app is easy to use and keeps me updated.", source: "Parent", sentiment: "positive", topic: "Mobile App", time: "32 min ago" },
  { text: "Math classes are getting harder but the teachers are supportive.", source: "Student", sentiment: "neutral", topic: "Mathematics", time: "1 hr ago" },
  { text: "Great improvements in the science lab equipment this year.", source: "Teacher", sentiment: "positive", topic: "Science Lab", time: "2 hrs ago" },
  { text: "Transportation delays have been an issue this semester.", source: "Parent", sentiment: "negative", topic: "Transport", time: "3 hrs ago" },
  { text: "The parent-teacher conference schedule was very convenient.", source: "Parent", sentiment: "positive", topic: "Scheduling", time: "4 hrs ago" },
  { text: "My child loves the new creative writing workshop.", source: "Parent", sentiment: "positive", topic: "Workshops", time: "5 hrs ago" },
];

const topics = [
  { name: "Academics", mentions: 342, sentiment: 82, trend: "up", delta: 4.1 },
  { name: "AI Tools", mentions: 189, sentiment: 76, trend: "up", delta: 12.3 },
  { name: "Transport", mentions: 156, sentiment: 45, trend: "down", delta: -8.2 },
  { name: "Food & Cafeteria", mentions: 134, sentiment: 68, trend: "up", delta: 2.7 },
  { name: "Sports", mentions: 112, sentiment: 89, trend: "up", delta: 1.4 },
  { name: "Screen Time", mentions: 98, sentiment: 38, trend: "down", delta: -5.6 },
  { name: "Homework Load", mentions: 87, sentiment: 52, trend: "minus", delta: 0.2 },
  { name: "Communication", mentions: 76, sentiment: 81, trend: "up", delta: 3.8 },
];

const channels = [
  { name: "Mobile App Reviews", count: 234, icon: Globe },
  { name: "Email Feedback", count: 189, icon: MessageSquare },
  { name: "Surveys", count: 156, icon: BarChart3 },
  { name: "Social Media", count: 87, icon: Globe },
  { name: "In-Person", count: 67, icon: Users },
];

export default function SentimentPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedGroup, setSelectedGroup] = useState<string | null>(null);
  const [filter, setFilter] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/sentiment" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Sentiment Engine"
          subtitle="Real-time sentiment analysis across parents, students, and staff"
          actions={
            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-canvas border border-hairline rounded-lg text-xs text-ink-muted">
              <Download className="h-3.5 w-3.5" />
              Export Report
            </button>
          }
        />

        <div className="p-6">
          {/* Overview cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-surface rounded-xl p-5 border border-hairline">
              <div className="flex items-center gap-2 mb-2">
                <Smile className="h-5 w-5 text-semantic-success" />
                <span className="text-xs text-ink-muted">Positive</span>
              </div>
              <div className="text-3xl font-semibold text-ink">76%</div>
              <div className="text-[10px] text-semantic-success mt-1">+2.4% from last week</div>
            </div>
            <div className="bg-surface rounded-xl p-5 border border-hairline">
              <div className="flex items-center gap-2 mb-2">
                <Meh className="h-5 w-5 text-report-yellow" />
                <span className="text-xs text-ink-muted">Neutral</span>
              </div>
              <div className="text-3xl font-semibold text-ink">16%</div>
              <div className="text-[10px] text-ink-muted mt-1">+0.3% from last week</div>
            </div>
            <div className="bg-surface rounded-xl p-5 border border-hairline">
              <div className="flex items-center gap-2 mb-2">
                <Frown className="h-5 w-5 text-semantic-danger" />
                <span className="text-xs text-ink-muted">Negative</span>
              </div>
              <div className="text-3xl font-semibold text-ink">8%</div>
              <div className="text-[10px] text-semantic-success mt-1">-2.1% from last week</div>
            </div>
            <div className="bg-surface rounded-xl p-5 border border-hairline">
              <div className="flex items-center gap-2 mb-2">
                <MessageSquare className="h-5 w-5 text-report-blue" />
                <span className="text-xs text-ink-muted">Total Mentions</span>
              </div>
              <div className="text-3xl font-semibold text-ink">1,247</div>
              <div className="text-[10px] text-ink-muted mt-1">Last 30 days</div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Left column - group sentiment */}
            <div className="space-y-6">
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4">Sentiment by Group</h3>
                <div className="space-y-4">
                  {sentimentData.map((data) => (
                    <div key={data.group}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-medium text-ink">{data.group}</span>
                        <div className="flex items-center gap-1">
                          {data.trend === "up" ? (
                            <TrendingUp className="h-3 w-3 text-semantic-success" />
                          ) : data.trend === "down" ? (
                            <TrendingDown className="h-3 w-3 text-semantic-danger" />
                          ) : (
                            <Minus className="h-3 w-3 text-ink-muted" />
                          )}
                          <span className={`text-[10px] ${data.trend === "up" ? "text-semantic-success" : data.trend === "down" ? "text-semantic-danger" : "text-ink-muted"}`}>
                            {data.delta > 0 ? "+" : ""}{data.delta}%
                          </span>
                        </div>
                      </div>
                      <div className="flex h-4 rounded-full overflow-hidden">
                        <div className="bg-semantic-success" style={{ width: `${data.positive}%` }} />
                        <div className="bg-report-yellow" style={{ width: `${data.neutral}%` }} />
                        <div className="bg-semantic-danger" style={{ width: `${data.negative}%` }} />
                      </div>
                      <div className="flex gap-3 mt-1 text-[10px] text-ink-muted">
                        <span>+{data.positive}%</span>
                        <span>~{data.neutral}%</span>
                        <span>-{data.negative}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4">Channels</h3>
                <div className="space-y-2">
                  {channels.map((ch) => (
                    <div key={ch.name} className="flex items-center justify-between p-3 bg-canvas rounded-lg">
                      <div className="flex items-center gap-2">
                        <ch.icon className="h-4 w-4 text-ink-muted" />
                        <span className="text-xs text-ink">{ch.name}</span>
                      </div>
                      <span className="text-xs font-medium text-ink">{ch.count}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right column - topics and feed */}
            <div className="lg:col-span-2 space-y-6">
              {/* Topics */}
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4">Top Topics</h3>
                <div className="grid grid-cols-2 gap-3">
                  {topics.map((topic) => (
                    <div key={topic.name} className="p-3 bg-canvas rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-medium text-ink">{topic.name}</span>
                        <div className="flex items-center gap-1">
                          {topic.trend === "up" ? (
                            <TrendingUp className="h-3 w-3 text-semantic-success" />
                          ) : topic.trend === "down" ? (
                            <TrendingDown className="h-3 w-3 text-semantic-danger" />
                          ) : (
                            <Minus className="h-3 w-3 text-ink-muted" />
                          )}
                          <span className={`text-[10px] ${topic.trend === "up" ? "text-semantic-success" : topic.trend === "down" ? "text-semantic-danger" : "text-ink-muted"}`}>
                            {topic.delta > 0 ? "+" : ""}{topic.delta}%
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-[10px] text-ink-muted">
                        <span>{topic.mentions} mentions</span>
                        <span>{topic.sentiment}% positive</span>
                      </div>
                      <div className="w-full h-1.5 bg-surface rounded-full mt-2">
                        <div
                          className={`h-full rounded-full ${topic.sentiment >= 70 ? "bg-semantic-success" : topic.sentiment >= 50 ? "bg-report-yellow" : "bg-semantic-danger"}`}
                          style={{ width: `${topic.sentiment}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Live feed */}
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-medium text-ink">Live Sentiment Feed</h3>
                  <div className="flex items-center gap-1.5 text-[10px] text-ink-muted">
                    <div className="w-1.5 h-1.5 rounded-full bg-semantic-success animate-pulse" />
                    Real-time
                  </div>
                </div>
                <div className="space-y-3">
                  {recentSentiments.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="p-3 bg-canvas rounded-lg"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className={`w-1.5 h-1.5 rounded-full ${
                            item.sentiment === "positive" ? "bg-semantic-success" :
                            item.sentiment === "negative" ? "bg-semantic-danger" : "bg-report-yellow"
                          }`} />
                          <span className="text-[10px] font-medium text-ink-muted uppercase">{item.source}</span>
                          <span className="text-[10px] text-ink-tertiary">&middot;</span>
                          <span className="text-[10px] text-fin-orange font-medium">{item.topic}</span>
                        </div>
                        <span className="text-[10px] text-ink-muted">{item.time}</span>
                      </div>
                      <p className="text-xs text-ink leading-relaxed">{item.text}</p>
                    </motion.div>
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
