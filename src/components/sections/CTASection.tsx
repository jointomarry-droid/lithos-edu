"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

export function CTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="enterprise" className="py-24 sm:py-32 bg-surface" ref={ref}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="relative bg-ink rounded-2xl p-12 sm:p-16 text-center overflow-hidden"
        >
          {/* Background decoration */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-fin-orange rounded-full blur-[120px]" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-blue rounded-full blur-[120px]" />
          </div>

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-white/80 text-sm font-medium mb-6">
              <Sparkles className="h-4 w-4 text-fin-orange" />
              Enterprise Ready
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white mb-6 max-w-3xl mx-auto">
              Ready to transform your
              <br />
              educational institution?
            </h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto mb-10">
              Join thousands of schools worldwide that trust Lithos to manage
              their operations, empower their teachers, and inspire their
              students.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/auth/signup"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-fin-orange hover:bg-fin-orange-dark text-white font-semibold rounded-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                Start Free Trial
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/auth/contact"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-white/10 hover:bg-white/15 text-white font-medium rounded-lg transition-colors border border-white/10"
              >
                Talk to Sales
              </Link>
            </div>
            <p className="text-xs text-white/40 mt-6">
              14-day free trial &middot; No credit card required &middot; Cancel
              anytime
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
