"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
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
  Search,
  Sparkles,
  Brain,
  Send,
  Bot,
  User,
  TrendingUp,
  AlertTriangle,
  Lightbulb,
  FileText,
  Zap,
  RefreshCw,
  Copy,
  ThumbsUp,
  ThumbsDown,
  ChevronDown,
  ArrowUpRight,
  MessageSquare,
} from "lucide-react";

const sidebarItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: Users, label: "Students", href: "/dashboard/students" },
  { icon: BookOpen, label: "Teachers", href: "/dashboard/teachers" },
  { icon: Calendar, label: "Attendance", href: "/dashboard/attendance" },
  { icon: DollarSign, label: "Finance", href: "/dashboard/finance" },
  { icon: BarChart3, label: "Analytics", href: "/dashboard/analytics" },
  { icon: Brain, label: "AI Insights", href: "/ai-deep-thought", active: true, accent: true },
  { icon: MessageSquare, label: "Messages", href: "/dashboard/messages" },
  { icon: FileText, label: "Reports", href: "/dashboard/reports" },
  { icon: Settings, label: "Settings", href: "/dashboard/settings" },
];

const suggestedPrompts = [
  "Analyze student performance trends for Q4",
  "Generate a parent report for Grade 10",
  "Identify at-risk students based on attendance",
  "Create a lesson plan for Biology unit on genetics",
  "Predict dropout probability for current semester",
  "Optimize the weekly timetable for teacher efficiency",
];

const aiCapabilities = [
  { icon: Brain, title: "Deep Analysis", desc: "Multi-dimensional data analysis across all school metrics" },
  { icon: TrendingUp, title: "Predictions", desc: "Forecast student performance, enrollment, and financial trends" },
  { icon: Lightbulb, title: "Recommendations", desc: "Actionable insights for improving academic outcomes" },
  { icon: FileText, title: "Auto Reports", desc: "Generate comprehensive reports with AI-written summaries" },
];

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const mockResponses: Record<string, string> = {
  "analyze": `## Student Performance Analysis - Q4 2025

### Key Findings

**Overall Performance:**
- Average GPA improved by **0.3 points** compared to Q3
- **78%** of students met or exceeded grade-level expectations
- Mathematics showed the highest improvement (+12.4%)

**At-Risk Students:**
- 23 students identified with declining performance
- Primary factors: attendance (<85%) and missing assignments
- 8 students in the "critical" category require immediate intervention

**Top Performers:**
- 156 students maintained a GPA above 3.8
- Science olympiad team showed exceptional growth
- Creative arts participation increased by 34%

### AI Recommendations

1. **Immediate Action:** Schedule parent conferences for the 8 critical students
2. **Short-term:** Implement peer tutoring program for mathematics
3. **Long-term:** Consider differentiated learning tracks for Grade 9-10

### Predicted Outcomes
If current trends continue:
- Q1 2026 average GPA: **3.42** (up from 3.28)
- Graduation rate: **97.2%** (up from 95.8%)`,

  "default": `I've analyzed your query and here are my findings:

### Analysis Summary

Based on the data across your school's systems, I've identified several key patterns and insights that can help improve outcomes.

**Key Metrics:**
- Student engagement score: **8.4/10** (up from 7.9)
- Teacher satisfaction: **92%** positive feedback
- Parent involvement: **67%** active in portal

### Insights

The data shows positive trends across most areas. I recommend focusing on:

1. **Attendance Optimization** - Targeted interventions for the 23 identified students
2. **Academic Support** - Peer tutoring and AI-generated study materials
3. **Communication** - Increased parent engagement through automated updates

### Next Steps

Would you like me to:
- Generate a detailed report for any specific area?
- Create action plans for the identified issues?
- Set up automated monitoring for these metrics?`,
};

export default function AIDeepThoughtPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hello! I'm your **Deep Thought AI Assistant**. I can help you analyze school data, generate reports, predict outcomes, and provide actionable insights.\n\nWhat would you like to explore today?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const lowerInput = input.toLowerCase();
      let response = mockResponses.default;
      for (const [key, value] of Object.entries(mockResponses)) {
        if (key !== "default" && lowerInput.includes(key)) {
          response = value;
          break;
        }
      }

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: response,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500 + Math.random() * 1000);
  };

  return (
    <div className="min-h-screen bg-canvas flex">
      {/* Sidebar */}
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
              <span className="text-lg font-medium tracking-tight text-ink">
                Lithos
              </span>
            )}
          </Link>
        </div>
        <nav className="p-3 space-y-1">
          {sidebarItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                item.active
                  ? "bg-ink text-white"
                  : item.accent
                  ? "text-fin-orange hover:bg-fin-orange/10"
                  : "text-ink-muted hover:text-ink hover:bg-canvas"
              }`}
            >
              <item.icon className="h-5 w-5 flex-shrink-0" />
              {sidebarOpen && <span>{item.label}</span>}
            </Link>
          ))}
        </nav>
      </aside>

      {/* Main */}
      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        {/* Top bar */}
        <header className="h-16 bg-surface border-b border-hairline flex items-center justify-between px-6 sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-lg hover:bg-canvas transition-colors text-ink-muted"
            >
              <LayoutDashboard className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-fin-orange flex items-center justify-center">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
              <div>
                <h2 className="text-sm font-medium text-ink">Deep Thought AI</h2>
                <p className="text-xs text-semantic-success flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-semantic-success animate-pulse" />
                  Online &middot; Ready to analyze
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 rounded-lg hover:bg-canvas transition-colors text-ink-muted">
              <RefreshCw className="h-5 w-5" />
            </button>
            <button className="relative p-2 rounded-lg hover:bg-canvas transition-colors text-ink-muted">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-fin-orange rounded-full" />
            </button>
          </div>
        </header>

        {/* Chat area */}
        <div className="flex flex-col h-[calc(100dvh-64px)]">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {messages.length === 1 && (
              <div className="max-w-4xl mx-auto">
                {/* Capabilities grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                  {aiCapabilities.map((cap) => (
                    <div
                      key={cap.title}
                      className="bg-surface rounded-xl p-4 border border-hairline hover:border-fin-orange/30 transition-colors cursor-pointer"
                      onClick={() => setInput(cap.desc)}
                    >
                      <div className="w-10 h-10 rounded-lg bg-fin-orange/10 flex items-center justify-center mb-3">
                        <cap.icon className="h-5 w-5 text-fin-orange" />
                      </div>
                      <h4 className="text-sm font-medium text-ink mb-1">{cap.title}</h4>
                      <p className="text-xs text-ink-muted">{cap.desc}</p>
                    </div>
                  ))}
                </div>

                {/* Suggested prompts */}
                <div className="text-center mb-6">
                  <h3 className="text-lg font-medium text-ink mb-2">Try asking about...</h3>
                  <p className="text-sm text-ink-muted">Click a prompt or type your own question</p>
                </div>
                <div className="flex flex-wrap justify-center gap-2">
                  {suggestedPrompts.map((prompt) => (
                    <button
                      key={prompt}
                      onClick={() => setInput(prompt)}
                      className="px-4 py-2 bg-surface border border-hairline rounded-full text-sm text-ink-muted hover:text-ink hover:border-ink/20 transition-colors"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <AnimatePresence>
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`max-w-4xl mx-auto ${
                    message.role === "user" ? "flex justify-end" : ""
                  }`}
                >
                  <div
                    className={`flex gap-3 max-w-[85%] ${
                      message.role === "user" ? "flex-row-reverse" : ""
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        message.role === "user"
                          ? "bg-ink text-white"
                          : "bg-fin-orange text-white"
                      }`}
                    >
                      {message.role === "user" ? (
                        <User className="h-4 w-4" />
                      ) : (
                        <Bot className="h-4 w-4" />
                      )}
                    </div>
                    <div
                      className={`rounded-xl px-5 py-4 ${
                        message.role === "user"
                          ? "bg-ink text-white"
                          : "bg-surface border border-hairline"
                      }`}
                    >
                      <div className="text-sm leading-relaxed whitespace-pre-wrap">
                        {message.content.split("\n").map((line, i) => {
                          if (line.startsWith("## "))
                            return <h2 key={i} className="text-lg font-semibold mb-2 mt-4">{line.replace("## ", "")}</h2>;
                          if (line.startsWith("### "))
                            return <h3 key={i} className="text-base font-semibold mb-2 mt-3">{line.replace("### ", "")}</h3>;
                          if (line.startsWith("**") && line.endsWith("**"))
                            return <p key={i} className="font-semibold mb-1">{line.replace(/\*\*/g, "")}</p>;
                          if (line.startsWith("- **"))
                            return <li key={i} className="ml-4 mb-1 list-disc">{line.replace("- ", "").replace(/\*\*/g, "")}</li>;
                          if (line.startsWith("- "))
                            return <li key={i} className="ml-4 mb-1 list-disc">{line.replace("- ", "")}</li>;
                          if (/^\d+\./.test(line))
                            return <p key={i} className="ml-4 mb-1">{line}</p>;
                          if (line.trim() === "") return <br key={i} />;
                          return <p key={i} className="mb-1">{line}</p>;
                        })}
                      </div>
                      {message.role === "assistant" && (
                        <div className="flex items-center gap-2 mt-4 pt-3 border-t border-hairline">
                          <button className="p-1.5 rounded-md hover:bg-canvas transition-colors text-ink-tertiary hover:text-ink-muted">
                            <Copy className="h-3.5 w-3.5" />
                          </button>
                          <button className="p-1.5 rounded-md hover:bg-canvas transition-colors text-ink-tertiary hover:text-semantic-success">
                            <ThumbsUp className="h-3.5 w-3.5" />
                          </button>
                          <button className="p-1.5 rounded-md hover:bg-canvas transition-colors text-ink-tertiary hover:text-semantic-error">
                            <ThumbsDown className="h-3.5 w-3.5" />
                          </button>
                          <button className="p-1.5 rounded-md hover:bg-canvas transition-colors text-ink-tertiary hover:text-ink-muted">
                            <RefreshCw className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {isTyping && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="max-w-4xl mx-auto"
              >
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-lg bg-fin-orange flex items-center justify-center flex-shrink-0">
                    <Bot className="h-4 w-4 text-white" />
                  </div>
                  <div className="bg-surface border border-hairline rounded-xl px-5 py-4">
                    <div className="flex items-center gap-2">
                      <div className="flex gap-1">
                        <span className="w-2 h-2 bg-ink-tertiary rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                        <span className="w-2 h-2 bg-ink-tertiary rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                        <span className="w-2 h-2 bg-ink-tertiary rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                      </div>
                      <span className="text-xs text-ink-tertiary">Analyzing data...</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input area */}
          <div className="border-t border-hairline bg-surface p-4">
            <div className="max-w-4xl mx-auto">
              <div className="relative flex items-end gap-3 bg-canvas rounded-xl border border-hairline focus-within:border-fin-orange/50 transition-colors p-3">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  placeholder="Ask Deep Thought AI anything about your school..."
                  className="flex-1 bg-transparent resize-none text-sm text-ink placeholder:text-ink-tertiary focus:outline-none min-h-[24px] max-h-[120px]"
                  rows={1}
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || isTyping}
                  className="w-9 h-9 rounded-lg bg-fin-orange hover:bg-fin-orange-dark disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors flex-shrink-0"
                >
                  <Send className="h-4 w-4 text-white" />
                </button>
              </div>
              <p className="text-[10px] text-ink-tertiary text-center mt-2">
                Deep Thought AI analyzes your school data to provide insights. Responses are generated by AI and should be verified.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
