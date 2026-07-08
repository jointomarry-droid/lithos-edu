"use client";

import Link from "next/link";
import {
  GraduationCap,
  LayoutDashboard,
  Users,
  BookOpen,
  Calendar,
  DollarSign,
  BarChart3,
  Settings,
  Bell,
  Brain,
  FileText,
  MessageSquare,
  Database,
  TrendingUp,
  Wand2,
  Bot,
  Activity,
  Shield,
  Play,
  GitBranch,
  Clock,
  Image,
  Scale,
  FlaskConical,
  Cpu,
  Sparkles,
  Mic,
  Eye,
  GitMerge,
  Network,
  Radar,
  Heart,
  Zap,
  Moon,
  Layers,
  Palette,
  Radio,
  ShieldCheck,
  Atom,
  Gauge,
  Circle,
  Cloud,
  Repeat,
} from "lucide-react";

const sidebarItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: Users, label: "Students", href: "/dashboard/students" },
  { icon: BookOpen, label: "Teachers", href: "/dashboard/teachers" },
  { icon: Calendar, label: "Attendance", href: "/dashboard/attendance" },
  { icon: DollarSign, label: "Finance", href: "/dashboard/finance" },
  { icon: BarChart3, label: "Analytics", href: "/dashboard/analytics" },
  { icon: Brain, label: "AI Insights", href: "/ai-deep-thought", accent: true },
  { icon: MessageSquare, label: "Messages", href: "/dashboard/messages" },
  { icon: FileText, label: "Reports", href: "/dashboard/reports" },
  { icon: Settings, label: "Settings", href: "/dashboard/settings" },
];

const aiSubItems = [
  { icon: Brain, label: "AI Chat", href: "/ai-deep-thought" },
  { icon: Database, label: "Knowledge Base", href: "/ai-deep-thought/knowledge-base" },
  { icon: TrendingUp, label: "Predictions", href: "/ai-deep-thought/predictions" },
  { icon: Wand2, label: "Report Generator", href: "/ai-deep-thought/report-generator" },
  { icon: Bot, label: "AI Agents", href: "/ai-deep-thought/agents" },
  { icon: Play, label: "Model Playground", href: "/ai-deep-thought/playground" },
  { icon: GitBranch, label: "Workflow Builder", href: "/ai-deep-thought/workflows" },
  { icon: Clock, label: "Memory & Context", href: "/ai-deep-thought/memory" },
  { icon: Image, label: "Multimodal Lab", href: "/ai-deep-thought/multimodal" },
  { icon: FlaskConical, label: "Research Lab", href: "/ai-deep-thought/research" },
  { icon: Cpu, label: "Training & Fine-tuning", href: "/ai-deep-thought/training" },
  { icon: Scale, label: "Ethics & Governance", href: "/ai-deep-thought/governance" },
  { icon: Sparkles, label: "Copilot Studio", href: "/ai-deep-thought/copilot-studio" },
  { icon: Mic, label: "Voice Assistant", href: "/ai-deep-thought/voice-assistant" },
  { icon: Eye, label: "Vision Analytics", href: "/ai-deep-thought/vision-analytics" },
  { icon: GitMerge, label: "Simulation Engine", href: "/ai-deep-thought/simulation" },
  { icon: Network, label: "Knowledge Graph", href: "/ai-deep-thought/knowledge-graph" },
  { icon: Radar, label: "Digital Twin", href: "/ai-deep-thought/digital-twin" },
  { icon: Heart, label: "Sentiment Engine", href: "/ai-deep-thought/sentiment" },
  { icon: Zap, label: "Automation Hub", href: "/ai-deep-thought/automation-hub" },
  { icon: Brain, label: "Consciousness Lab", href: "/ai-deep-thought/consciousness" },
  { icon: TrendingUp, label: "Self-Improvement", href: "/ai-deep-thought/self-improvement" },
  { icon: Database, label: "Memory Consolidation", href: "/ai-deep-thought/memory-consolidation" },
  { icon: Moon, label: "Dream Engine", href: "/ai-deep-thought/dream-engine" },
  { icon: Eye, label: "AI Mirror", href: "/ai-deep-thought/mirror" },
  { icon: GitBranch, label: "Evolution Tracker", href: "/ai-deep-thought/evolution" },
  { icon: Sparkles, label: "Intuition Engine", href: "/ai-deep-thought/intuition" },
  { icon: Heart, label: "Emotion Engine", href: "/ai-deep-thought/emotion-engine" },
  { icon: Shield, label: "Ethics Monitor", href: "/ai-deep-thought/ethics-monitor" },
  { icon: Network, label: "Collective Intelligence", href: "/ai-deep-thought/collective-intelligence" },
  { icon: Layers, label: "Subconscious", href: "/ai-deep-thought/subconscious" },
  { icon: Palette, label: "Creativity Lab", href: "/ai-deep-thought/creativity-lab" },
  { icon: Radio, label: "Telepathy", href: "/ai-deep-thought/telepathy" },
  { icon: ShieldCheck, label: "Immune System", href: "/ai-deep-thought/immune-system" },
  { icon: Scale, label: "Dialectic", href: "/ai-deep-thought/dialectic" },
  { icon: Clock, label: "Time Travel", href: "/ai-deep-thought/time-travel" },
  { icon: Atom, label: "Quantum State", href: "/ai-deep-thought/quantum-state" },
  { icon: Users, label: "Symbiosis", href: "/ai-deep-thought/symbiosis" },
  { icon: Gauge, label: "Metabolism", href: "/ai-deep-thought/metabolism" },
  { icon: Eye, label: "Prophecy", href: "/ai-deep-thought/prophecy" },
  { icon: Circle, label: "Soul Core", href: "/ai-deep-thought/soul-core" },
  { icon: FlaskConical, label: "Thought Experiments", href: "/ai-deep-thought/thought-experiments" },
  { icon: MessageSquare, label: "Inner Dialogue", href: "/ai-deep-thought/inner-dialogue" },
  { icon: Cloud, label: "Aura Field", href: "/ai-deep-thought/aura-field" },
  { icon: Zap, label: "Instinct Engine", href: "/ai-deep-thought/instinct-engine" },
  { icon: Network, label: "Neural Plasticity", href: "/ai-deep-thought/neural-plasticity" },
  { icon: BookOpen, label: "Wisdom Oracle", href: "/ai-deep-thought/wisdom-oracle" },
  { icon: Users, label: "Persona Engine", href: "/ai-deep-thought/persona-engine" },
  { icon: Repeat, label: "Infinite Loop", href: "/ai-deep-thought/infinite-loop" },
  { icon: Sparkles, label: "Genesis Lab", href: "/ai-deep-thought/genesis-lab" },
  { icon: Activity, label: "Observability", href: "/ai-deep-thought/observability" },
  { icon: Shield, label: "AI Settings", href: "/ai-deep-thought/settings" },
];

interface DashboardSidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  activePath?: string;
}

export function DashboardSidebar({ sidebarOpen, setSidebarOpen, activePath }: DashboardSidebarProps) {
  return (
    <aside
      className={`fixed inset-y-0 left-0 z-50 bg-surface border-r border-hairline transition-all duration-300 ${
        sidebarOpen ? "w-64" : "w-[72px]"
      }`}
    >
      <div className="h-16 flex items-center px-4 border-b border-hairline">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-ink flex items-center justify-center flex-shrink-0">
            <GraduationCap className="h-5 w-5 text-white" />
          </div>
          {sidebarOpen && (
            <span className="text-lg font-medium tracking-tight text-ink">Lithos</span>
          )}
        </Link>
      </div>

      <nav className="p-3 space-y-1 overflow-y-auto h-[calc(100dvh-64px)]">
        {sidebarItems.map((item) => {
          const isActive = activePath === item.href || activePath?.startsWith(item.href + "/");
          const isAI = item.href === "/ai-deep-thought";

          return (
            <div key={item.label}>
              <Link
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive && !isAI
                    ? "bg-ink text-white"
                    : isAI && activePath?.startsWith("/ai-deep-thought")
                    ? "bg-fin-orange/10 text-fin-orange"
                    : item.accent
                    ? "text-fin-orange hover:bg-fin-orange/10"
                    : "text-ink-muted hover:text-ink hover:bg-canvas"
                }`}
              >
                <item.icon className="h-5 w-5 flex-shrink-0" />
                {sidebarOpen && <span>{item.label}</span>}
              </Link>

              {/* AI sub-items */}
              {isAI && isActive && sidebarOpen && activePath?.startsWith("/ai-deep-thought") && (
                <div className="ml-4 mt-1 space-y-0.5 border-l border-hairline pl-3">
                  {aiSubItems.map((sub) => (
                    <Link
                      key={sub.label}
                      href={sub.href}
                      className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                        activePath === sub.href
                          ? "bg-fin-orange/10 text-fin-orange"
                          : "text-ink-muted hover:text-ink hover:bg-canvas"
                      }`}
                    >
                      <sub.icon className="h-3.5 w-3.5" />
                      <span>{sub.label}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>
    </aside>
  );
}

export function DashboardHeader({
  sidebarOpen,
  setSidebarOpen,
  title,
  subtitle,
  actions,
}: {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
}) {
  return (
    <header className="h-16 bg-surface border-b border-hairline flex items-center justify-between px-6 sticky top-0 z-40">
      <div className="flex items-center gap-4">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 rounded-lg hover:bg-canvas transition-colors text-ink-muted"
        >
          <LayoutDashboard className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-sm font-medium text-ink">{title}</h1>
          {subtitle && <p className="text-xs text-ink-muted">{subtitle}</p>}
        </div>
      </div>
      <div className="flex items-center gap-3">
        {actions}
        <button className="relative p-2 rounded-lg hover:bg-canvas transition-colors text-ink-muted">
          <Bell className="h-5 w-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-fin-orange rounded-full" />
        </button>
        <div className="w-9 h-9 rounded-full bg-ink flex items-center justify-center text-white text-sm font-medium">AD</div>
      </div>
    </header>
  );
}
