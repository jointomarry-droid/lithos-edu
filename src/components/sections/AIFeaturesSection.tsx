"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Sparkles,
  Bot,
  BarChart3,
  FileText,
  ChevronRight,
  Zap,
} from "lucide-react";
import { AI_FEATURES } from "@/lib/constants";
import Link from "next/link";

const iconMap = [Bot, BarChart3, FileText, Sparkles];

export function AIFeaturesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="ai-features" className="py-24 sm:py-32 bg-surface" ref={ref}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-fin-orange/10 text-fin-orange text-sm font-medium mb-6"
            >
              <Sparkles className="h-4 w-4" />
              Deep Thought AI
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-ink mb-6"
            >
              Intelligence that
              <br />
              <span className="font-playfair italic text-fin-orange">
                transforms education
              </span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg text-ink-muted leading-relaxed mb-10"
            >
              Our Deep Thought AI engine analyzes millions of data points to
              provide actionable insights, automate routine tasks, and predict
              outcomes before they happen.
            </motion.p>

            {/* AI Feature tabs */}
            <div className="space-y-3">
              {AI_FEATURES.map((feature, index) => {
                const Icon = iconMap[index];
                return (
                  <motion.button
                    key={feature.title}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.1 * (index + 2) }}
                    onClick={() => setActiveTab(index)}
                    className={`w-full text-left p-4 rounded-xl border transition-all duration-300 ${
                      activeTab === index
                        ? "bg-ink text-white border-ink"
                        : "bg-canvas border-hairline hover:border-ink/20"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                          activeTab === index
                            ? "bg-fin-orange/20"
                            : "bg-surface"
                        }`}
                      >
                        <Icon
                          className={`h-5 w-5 ${
                            activeTab === index
                              ? "text-fin-orange"
                              : "text-ink-muted"
                          }`}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-medium text-sm">
                            {feature.title}
                          </h4>
                          <ChevronRight
                            className={`h-4 w-4 transition-transform ${
                              activeTab === index ? "rotate-90" : ""
                            }`}
                          />
                        </div>
                        {activeTab === index && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            transition={{ duration: 0.3 }}
                          >
                            <p
                              className={`text-sm mt-2 ${
                                activeTab === index
                                  ? "text-white/70"
                                  : "text-ink-muted"
                              }`}
                            >
                              {feature.description}
                            </p>
                            <div className="flex flex-wrap gap-2 mt-3">
                              {feature.capabilities.map((cap) => (
                                <span
                                  key={cap}
                                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium ${
                                    activeTab === index
                                      ? "bg-white/10 text-white/80"
                                      : "bg-surface text-ink-muted"
                                  }`}
                                >
                                  <Zap className="h-3 w-3" />
                                  {cap}
                                </span>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Right: AI Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="relative"
          >
            <div className="bg-canvas rounded-2xl border border-hairline overflow-hidden">
              {/* Mock dashboard header */}
              <div className="px-6 py-4 border-b border-hairline flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-fin-orange flex items-center justify-center">
                    <Sparkles className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-ink">
                      Deep Thought Analytics
                    </div>
                    <div className="text-xs text-ink-muted">
                      Real-time insights
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-semantic-success animate-pulse" />
                  <span className="text-xs text-ink-muted">Live</span>
                </div>
              </div>

              {/* Mock chart area */}
              <div className="p-6">
                <div className="grid grid-cols-3 gap-4 mb-6">
                  {[
                    { label: "Students at Risk", value: "23", change: "-12%", color: "text-semantic-error" },
                    { label: "Performance Score", value: "87%", change: "+5%", color: "text-semantic-success" },
                    { label: "Attendance Rate", value: "94%", change: "+2%", color: "text-report-blue" },
                  ].map((metric) => (
                    <div
                      key={metric.label}
                      className="bg-surface rounded-xl p-4 border border-hairline"
                    >
                      <div className="text-xs text-ink-muted mb-1">
                        {metric.label}
                      </div>
                      <div className="text-2xl font-medium text-ink">
                        {metric.value}
                      </div>
                      <div className={`text-xs font-medium mt-1 ${metric.color}`}>
                        {metric.change}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Mock chart bars */}
                <div className="bg-surface rounded-xl p-4 border border-hairline">
                  <div className="text-xs font-medium text-ink mb-4">
                    Student Performance Trends
                  </div>
                  <div className="flex items-end gap-2 h-32">
                    {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88].map(
                      (height, i) => (
                        <div
                          key={i}
                          className="flex-1 rounded-t-md transition-all duration-500"
                          style={{
                            height: `${height}%`,
                            backgroundColor:
                              i === 9
                                ? "var(--color-fin-orange)"
                                : "var(--color-ink)",
                            opacity: i === 9 ? 1 : 0.15,
                          }}
                        />
                      )
                    )}
                  </div>
                  <div className="flex justify-between mt-2">
                    <span className="text-[10px] text-ink-tertiary">Jan</span>
                    <span className="text-[10px] text-ink-tertiary">Dec</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating badges */}
            <div className="absolute -top-4 -right-4 bg-fin-orange text-white text-xs font-medium px-3 py-1.5 rounded-full animate-float shadow-lg shadow-fin-orange/20">
              AI Powered
            </div>
            <div className="absolute -bottom-3 -left-3 bg-ink text-white text-xs font-medium px-3 py-1.5 rounded-full animate-float shadow-lg" style={{ animationDelay: "1s" }}>
              99.9% Accuracy
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
