"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Brain,
  Fingerprint,
  Calendar,
  DollarSign,
  BookOpen,
  MessageSquare,
} from "lucide-react";
import { FEATURES } from "@/lib/constants";

const iconMap = {
  Brain,
  Fingerprint,
  Calendar,
  DollarSign,
  BookOpen,
  MessageSquare,
};

export function FeaturesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="platform" className="py-24 sm:py-32 bg-canvas" ref={ref}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-fin-orange/10 text-fin-orange text-sm font-medium mb-6"
          >
            <Brain className="h-4 w-4" />
            AI-Powered Platform
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-ink mb-6"
          >
            Everything your school needs,
            <br />
            <span className="text-ink-muted">powered by artificial intelligence</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-ink-muted leading-relaxed"
          >
            From admissions to alumni, Lithos manages every aspect of your
            educational institution with intelligent automation and predictive
            analytics.
          </motion.p>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature, index) => {
            const Icon = iconMap[feature.icon as keyof typeof iconMap];
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 * (index + 2) }}
                className="group bg-surface rounded-xl p-6 border border-hairline hover:border-ink/10 transition-all duration-300 hover:shadow-lg hover:shadow-ink/5"
              >
                <div className="w-12 h-12 rounded-lg bg-canvas flex items-center justify-center mb-5 group-hover:bg-fin-orange/10 transition-colors">
                  <Icon className="h-6 w-6 text-ink group-hover:text-fin-orange transition-colors" />
                </div>
                <h3 className="text-lg font-medium text-ink mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
