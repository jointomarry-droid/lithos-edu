"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  DashboardSidebar,
  DashboardHeader,
} from "@/components/layout/DashboardSidebar";
import {
  BookOpen,
  GraduationCap,
  Target,
  TrendingUp,
  Award,
  RefreshCw,
  ChevronRight,
  Layers,
  Scroll,
  Lightbulb,
  Brain,
  Globe,
  Clock,
  Star,
  Sparkles,
  Users,
} from "lucide-react";

const stats = [
  { label: "Wisdom Items", value: "4,521", icon: BookOpen, color: "text-yellow-500" },
  { label: "Avg Wisdom Score", value: "87.3/100", icon: Target, color: "text-amber-500" },
  { label: "Lessons Applied", value: "12,450", icon: GraduationCap, color: "text-yellow-600" },
  { label: "Advice Acceptance", value: "78.4%", icon: TrendingUp, color: "text-semantic-success" },
  { label: "Cross-Domain", value: "234", icon: Globe, color: "text-fin-purple" },
  { label: "Legacy Insights", value: "156", icon: Star, color: "text-fin-orange" },
];

const wisdomCategories = [
  { category: "Academic", count: 1247, icon: BookOpen, color: "bg-yellow-500/10 text-yellow-600", description: "Teaching methods and learning strategies" },
  { category: "Behavioral", count: 892, icon: Users, color: "bg-amber-500/10 text-amber-600", description: "Student conduct and social dynamics" },
  { category: "Administrative", count: 756, icon: GraduationCap, color: "bg-yellow-700/10 text-yellow-700", description: "Operations and management insights" },
  { category: "Strategic", count: 434, icon: Target, color: "bg-fin-purple/10 text-fin-purple", description: "Long-term planning and vision" },
  { category: "Ethical", count: 312, icon: Star, color: "bg-fin-orange/10 text-fin-orange", description: "Moral guidance and values" },
];

const wisdomItems = [
  {
    id: "WIS-001",
    title: "The Patience Principle",
    category: "Behavioral",
    content: "Students who struggle with behavior often respond best to consistent, patient engagement rather than punitive measures.",
    score: 94,
    applications: 287,
    source: "Pattern analysis of 10,000+ student interactions",
    legacy: true,
    dateDistilled: "3 months ago",
  },
  {
    id: "WIS-002",
    title: "Early Intervention Window",
    category: "Academic",
    content: "The optimal window for academic intervention is 2 weeks after first signs of struggle. Earlier may overwhelm, later reduces effectiveness by 40%.",
    score: 91,
    applications: 156,
    source: "Longitudinal study of student performance trajectories",
    legacy: true,
    dateDistilled: "6 months ago",
  },
  {
    id: "WIS-003",
    title: "Parent Communication Tone",
    category: "Strategic",
    content: "Parents respond 3x better to messages that start with acknowledgment of their child's strengths before addressing concerns.",
    score: 88,
    applications: 432,
    source: "Analysis of 5,000+ parent email responses",
    legacy: false,
    dateDistilled: "1 month ago",
  },
  {
    id: "WIS-004",
    title: "Staff Retention Insight",
    category: "Administrative",
    content: "Teacher retention improves 45% when professional development opportunities align with individual career aspirations.",
    score: 86,
    applications: 89,
    source: "HR data correlation and exit interview analysis",
    legacy: false,
    dateDistilled: "2 months ago",
  },
];

const wisdomVsKnowledge = [
  {
    aspect: "Data Processing",
    wisdom: "Understanding WHY a pattern matters",
    knowledge: "KNOWING the pattern exists",
    score: 89,
  },
  {
    aspect: "Decision Making",
    wisdom: "Applying context and nuance",
    knowledge: "Following rules and protocols",
    score: 92,
  },
  {
    aspect: "Problem Solving",
    wisdom: "Seeing the bigger picture",
    knowledge: "Applying known solutions",
    score: 85,
  },
  {
    aspect: "Communication",
    wisdom: "Adapting to emotional context",
    knowledge: "Using correct grammar and tone",
    score: 94,
  },
];

const crossDomainWisdom = [
  {
    insight: "Student attendance patterns predict parent engagement levels",
    domains: ["Academic", "Administrative"],
    strength: 87,
    applications: 156,
  },
  {
    insight: "Teacher workload distribution affects student grade distribution",
    domains: ["Behavioral", "Academic"],
    strength: 91,
    applications: 234,
  },
  {
    insight: "Parent communication frequency correlates with student behavior improvement",
    domains: ["Strategic", "Behavioral"],
    strength: 78,
    applications: 89,
  },
];

const wisdomGaps = [
  {
    area: "Cultural Nuances",
    severity: "high",
    description: "Limited understanding of diverse cultural backgrounds and their impact on learning",
    progress: 34,
  },
  {
    area: "Neurodiversity",
    severity: "medium",
    description: "Insufficient wisdom on adapting approaches for neurodiverse students",
    progress: 56,
  },
  {
    area: "Long-term Outcomes",
    severity: "medium",
    description: "Difficulty predicting 10+ year impact of educational interventions",
    progress: 42,
  },
];

const legacyWisdom = [
  {
    id: "LEG-001",
    title: "The Socratic Method Endures",
    age: "2,400 years",
    relevance: 96,
    insight: "Question-based learning remains the most effective method for deep understanding across all ages.",
  },
  {
    id: "LEG-002",
    title: "Maslow Before Bloom",
    age: "80 years",
    relevance: 98,
    insight: "Students cannot learn effectively if their basic needs (safety, belonging, esteem) are not met first.",
  },
  {
    id: "LEG-003",
    title: "Growth Mindset Foundation",
    age: "40 years",
    relevance: 94,
    insight: "Belief in the ability to grow intelligence significantly impacts student achievement and resilience.",
  },
];

export default function WisdomOraclePage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/wisdom-oracle" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Wisdom Oracle"
          subtitle="Long-term knowledge synthesis, life lessons distilled, and accumulated wisdom"
          actions={
            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-yellow-500/10 text-yellow-600 rounded-lg text-xs font-medium hover:bg-yellow-500/20 transition-colors">
              <Scroll className="h-3.5 w-3.5" />
              Consult Oracle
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

          {/* Wisdom Visualization */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-surface rounded-xl border border-hairline p-6 mb-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-medium text-ink flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-yellow-500" />
                Wisdom Library
              </h3>
              <div className="text-[10px] text-ink-muted">Curated collection of insights distilled from thousands of interactions</div>
            </div>
            <div className="relative h-48 bg-gradient-to-br from-yellow-500/5 via-amber-500/5 to-yellow-600/5 rounded-lg overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-32 h-32 rounded-full bg-yellow-500/20 border-2 border-yellow-500/30 flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full bg-yellow-500/30 border-2 border-yellow-500/40 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-yellow-500/40 border-2 border-yellow-500/50 flex items-center justify-center">
                      <Scroll className="h-6 w-6 text-yellow-600" />
                    </div>
                  </div>
                </div>
              </div>
              {/* Floating wisdom items */}
              {[
                { label: "Patience", x: "15%", y: "20%", size: "w-14 h-14" },
                { label: "Empathy", x: "75%", y: "15%", size: "w-12 h-12" },
                { label: "Insight", x: "85%", y: "65%", size: "w-10 h-10" },
                { label: "Context", x: "10%", y: "70%", size: "w-11 h-11" },
                { label: "Nuance", x: "50%", y: "85%", size: "w-13 h-13" },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: item.x, top: item.y }}
                >
                  <div className={`${item.size} rounded-full bg-yellow-500/20 border border-yellow-500/30 flex items-center justify-center`}>
                    <span className="text-[9px] font-medium text-yellow-700">{item.label}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Left column - Lesson Categories & Wisdom Score */}
            <div className="space-y-6">
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4 flex items-center gap-2">
                  <Layers className="h-4 w-4 text-yellow-500" />
                  Lesson Categories
                </h3>
                <div className="space-y-3">
                  {wisdomCategories.map((cat) => (
                    <div key={cat.category} className="flex items-center justify-between p-3 bg-canvas rounded-lg">
                      <div className="flex items-center gap-2">
                        <div className={`w-8 h-8 rounded-lg ${cat.color} flex items-center justify-center`}>
                          <cat.icon className="h-4 w-4" />
                        </div>
                        <div>
                          <span className="text-xs font-medium text-ink">{cat.category}</span>
                          <div className="text-[10px] text-ink-muted">{cat.count} insights</div>
                        </div>
                      </div>
                      <ChevronRight className="h-4 w-4 text-ink-muted" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4 flex items-center gap-2">
                  <Target className="h-4 w-4 text-yellow-500" />
                  Wisdom Score Breakdown
                </h3>
                <div className="space-y-4">
                  <div className="text-center p-4 bg-canvas rounded-lg">
                    <div className="text-3xl font-bold text-yellow-600">87.3</div>
                    <div className="text-xs text-ink-muted">Overall Wisdom Score</div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 bg-canvas rounded-lg text-center">
                      <div className="text-lg font-semibold text-yellow-600">92%</div>
                      <div className="text-[10px] text-ink-muted">Depth</div>
                    </div>
                    <div className="p-3 bg-canvas rounded-lg text-center">
                      <div className="text-lg font-semibold text-amber-600">88%</div>
                      <div className="text-[10px] text-ink-muted">Relevance</div>
                    </div>
                    <div className="p-3 bg-canvas rounded-lg text-center">
                      <div className="text-lg font-semibold text-yellow-700">85%</div>
                      <div className="text-[10px] text-ink-muted">Actionability</div>
                    </div>
                    <div className="p-3 bg-canvas rounded-lg text-center">
                      <div className="text-lg font-semibold text-fin-purple">91%</div>
                      <div className="text-[10px] text-ink-muted">Timelessness</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right column - Accumulated Insights & Advice Quality */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-medium text-ink flex items-center gap-2">
                    <Lightbulb className="h-4 w-4 text-yellow-500" />
                    Accumulated Insights
                  </h3>
                  <button className="text-xs text-yellow-600 hover:underline">View All</button>
                </div>
                <div className="space-y-3">
                  {wisdomItems.map((item, i) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="p-4 bg-canvas rounded-lg border border-hairline hover:border-yellow-500/30 transition-colors"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-[10px] font-mono text-ink-muted">{item.id}</span>
                            <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${
                              item.category === "Academic" ? "bg-yellow-500/10 text-yellow-600" :
                              item.category === "Behavioral" ? "bg-amber-500/10 text-amber-600" :
                              item.category === "Administrative" ? "bg-yellow-700/10 text-yellow-700" :
                              "bg-fin-purple/10 text-fin-purple"
                            }`}>
                              {item.category}
                            </span>
                            {item.legacy && (
                              <span className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-fin-orange/10 text-fin-orange">
                                Legacy
                              </span>
                            )}
                          </div>
                          <h4 className="text-sm font-medium text-ink">{item.title}</h4>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-semibold text-yellow-600">{item.score}%</div>
                          <div className="text-[10px] text-ink-muted">wisdom score</div>
                        </div>
                      </div>
                      <p className="text-xs text-ink-muted mb-2 leading-relaxed">{item.content}</p>
                      <div className="flex items-center gap-4 text-[10px] text-ink-muted">
                        <span>{item.applications} applications</span>
                        <span>{item.source}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Advice Quality */}
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4 flex items-center gap-2">
                  <Award className="h-4 w-4 text-yellow-500" />
                  Advice Quality
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 bg-canvas rounded-lg border border-hairline">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-ink">Acceptance Rate</span>
                      <span className="text-lg font-semibold text-yellow-600">78.4%</span>
                    </div>
                    <div className="w-full h-2 bg-surface rounded-full">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "78.4%" }}
                        transition={{ duration: 1 }}
                        className="h-full rounded-full bg-yellow-500"
                      />
                    </div>
                    <div className="text-[10px] text-ink-muted mt-2">How often humans follow the AI's advice</div>
                  </div>
                  <div className="p-4 bg-canvas rounded-lg border border-hairline">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-ink">Follow-up Success</span>
                      <span className="text-lg font-semibold text-semantic-success">84.2%</span>
                    </div>
                    <div className="w-full h-2 bg-surface rounded-full">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "84.2%" }}
                        transition={{ duration: 1 }}
                        className="h-full rounded-full bg-semantic-success"
                      />
                    </div>
                    <div className="text-[10px] text-ink-muted mt-2">Positive outcomes after following advice</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom row - Wisdom vs Knowledge & Cross-Domain & Legacy */}
          <div className="grid lg:grid-cols-3 gap-6 mt-6">
            <div className="bg-surface rounded-xl border border-hairline p-5">
              <h3 className="font-medium text-ink mb-4 flex items-center gap-2">
                <Brain className="h-4 w-4 text-yellow-500" />
                Wisdom vs Knowledge
              </h3>
              <div className="space-y-4">
                {wisdomVsKnowledge.map((item) => (
                  <div key={item.aspect} className="p-3 bg-canvas rounded-lg">
                    <div className="text-xs font-medium text-ink mb-2">{item.aspect}</div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-yellow-500" />
                        <span className="text-[10px] text-ink-muted">Wisdom: {item.wisdom}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-ink-muted" />
                        <span className="text-[10px] text-ink-muted">Knowledge: {item.knowledge}</span>
                      </div>
                    </div>
                    <div className="mt-2 flex items-center gap-2">
                      <span className="text-[10px] text-ink-muted">Score:</span>
                      <div className="flex-1 h-1 bg-surface rounded-full">
                        <div className="h-full rounded-full bg-yellow-500" style={{ width: `${item.score}%` }} />
                      </div>
                      <span className="text-[10px] font-medium text-yellow-600">{item.score}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-surface rounded-xl border border-hairline p-5">
              <h3 className="font-medium text-ink mb-4 flex items-center gap-2">
                <Globe className="h-4 w-4 text-yellow-500" />
                Cross-Domain Wisdom
              </h3>
              <div className="space-y-3">
                {crossDomainWisdom.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="p-3 bg-canvas rounded-lg border-l-2 border-yellow-500"
                  >
                    <p className="text-xs text-ink font-medium mb-2 leading-relaxed">{item.insight}</p>
                    <div className="flex flex-wrap gap-1.5 mb-2">
                      {item.domains.map((domain) => (
                        <span key={domain} className="px-2 py-0.5 bg-yellow-500/10 text-yellow-600 rounded-full text-[10px] font-medium">
                          {domain}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between text-[10px] text-ink-muted">
                      <span>{item.applications} applications</span>
                      <span className="font-medium text-yellow-600">{item.strength}% strength</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="bg-surface rounded-xl border border-hairline p-5">
              <h3 className="font-medium text-ink mb-4 flex items-center gap-2">
                <Star className="h-4 w-4 text-yellow-500" />
                Legacy Wisdom
              </h3>
              <div className="space-y-3">
                {legacyWisdom.map((item) => (
                  <div key={item.id} className="p-3 bg-canvas rounded-lg border border-hairline hover:border-yellow-500/30 transition-colors">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-mono text-ink-muted">{item.id}</span>
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-yellow-500/10 text-yellow-600">
                        {item.age}
                      </span>
                    </div>
                    <h4 className="text-xs font-medium text-ink mb-1">{item.title}</h4>
                    <p className="text-[10px] text-ink-muted mb-2 leading-relaxed">{item.insight}</p>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-ink-muted">Relevance:</span>
                      <div className="flex-1 h-1 bg-surface rounded-full">
                        <div className="h-full rounded-full bg-yellow-500" style={{ width: `${item.relevance}%` }} />
                      </div>
                      <span className="text-[10px] font-medium text-yellow-600">{item.relevance}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Wisdom Gaps */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-surface rounded-xl border border-hairline p-5 mt-6"
          >
            <h3 className="font-medium text-ink mb-4 flex items-center gap-2">
              <Clock className="h-4 w-4 text-yellow-500" />
              Wisdom Gaps
            </h3>
            <div className="grid md:grid-cols-3 gap-4">
              {wisdomGaps.map((gap, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="p-4 bg-canvas rounded-lg border border-hairline"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-ink">{gap.area}</span>
                    <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${
                      gap.severity === "high" ? "bg-semantic-danger/10 text-semantic-danger" :
                      gap.severity === "medium" ? "bg-report-yellow/10 text-report-yellow" :
                      "bg-semantic-success/10 text-semantic-success"
                    }`}>
                      {gap.severity}
                    </span>
                  </div>
                  <p className="text-[10px] text-ink-muted mb-3 leading-relaxed">{gap.description}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-ink-muted">Progress:</span>
                    <div className="flex-1 h-1.5 bg-surface rounded-full">
                      <div
                        className="h-full rounded-full bg-yellow-500"
                        style={{ width: `${gap.progress}%` }}
                      />
                    </div>
                    <span className="text-[10px] font-medium text-yellow-600">{gap.progress}%</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}