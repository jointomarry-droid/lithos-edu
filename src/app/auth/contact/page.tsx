"use client";

import { useState } from "react";
import Link from "next/link";
import { GraduationCap, Mail, Phone, Building2, MessageSquare, ArrowRight, CheckCircle } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen bg-canvas">
      {/* Header */}
      <div className="bg-ink">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <Link href="/" className="flex items-center gap-2.5 mb-8">
            <div className="w-10 h-10 rounded-lg bg-fin-orange flex items-center justify-center">
              <GraduationCap className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-medium tracking-tight text-white">Lithos</span>
          </Link>
          <h1 className="text-4xl sm:text-5xl font-medium tracking-tight text-white mb-4">
            Contact Sales
          </h1>
          <p className="text-lg text-white/60 max-w-2xl">
            Get in touch with our enterprise team. We&apos;ll help you find the right
            solution for your institution.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-medium text-ink mb-4">Get in touch</h3>
              <p className="text-sm text-ink-muted leading-relaxed">
                Our enterprise team is ready to help you transform your
                educational institution with AI-powered management.
              </p>
            </div>

            <div className="space-y-4">
              {[
                { icon: Mail, label: "Email", value: "enterprise@lithos-edu.com" },
                { icon: Phone, label: "Phone", value: "+1 (555) 123-4567" },
                { icon: Building2, label: "Office", value: "San Francisco, CA" },
                { icon: MessageSquare, label: "Live Chat", value: "Available 24/7" },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-fin-orange/10 flex items-center justify-center flex-shrink-0">
                    <item.icon className="h-5 w-5 text-fin-orange" />
                  </div>
                  <div>
                    <div className="text-xs text-ink-muted">{item.label}</div>
                    <div className="text-sm font-medium text-ink">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-surface rounded-xl p-6 border border-hairline">
              <h4 className="text-sm font-medium text-ink mb-3">Enterprise Features</h4>
              <ul className="space-y-2">
                {["Custom integrations", "Dedicated support", "SLA guarantee", "On-premise option", "White-labeling"].map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-ink-muted">
                    <CheckCircle className="h-4 w-4 text-semantic-success flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <div className="bg-surface rounded-2xl border border-hairline p-8">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-semantic-success/10 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="h-8 w-8 text-semantic-success" />
                  </div>
                  <h3 className="text-xl font-medium text-ink mb-2">Thank you!</h3>
                  <p className="text-sm text-ink-muted">
                    Our enterprise team will contact you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-ink mb-1.5">First name *</label>
                      <input type="text" required className="w-full px-4 py-2.5 bg-canvas border border-hairline rounded-lg text-sm text-ink focus:outline-none focus:border-ink/20 transition-colors" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-ink mb-1.5">Last name *</label>
                      <input type="text" required className="w-full px-4 py-2.5 bg-canvas border border-hairline rounded-lg text-sm text-ink focus:outline-none focus:border-ink/20 transition-colors" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-ink mb-1.5">Work email *</label>
                    <input type="email" required placeholder="you@school.edu" className="w-full px-4 py-2.5 bg-canvas border border-hairline rounded-lg text-sm text-ink placeholder:text-ink-tertiary focus:outline-none focus:border-ink/20 transition-colors" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-ink mb-1.5">School/Organization *</label>
                    <input type="text" required className="w-full px-4 py-2.5 bg-canvas border border-hairline rounded-lg text-sm text-ink focus:outline-none focus:border-ink/20 transition-colors" />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-ink mb-1.5">Number of students</label>
                      <select className="w-full px-4 py-2.5 bg-canvas border border-hairline rounded-lg text-sm text-ink focus:outline-none focus:border-ink/20 transition-colors">
                        <option>Under 500</option>
                        <option>500 - 2,000</option>
                        <option>2,000 - 10,000</option>
                        <option>10,000+</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-ink mb-1.5">Phone</label>
                      <input type="tel" className="w-full px-4 py-2.5 bg-canvas border border-hairline rounded-lg text-sm text-ink focus:outline-none focus:border-ink/20 transition-colors" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-ink mb-1.5">Message</label>
                    <textarea rows={4} placeholder="Tell us about your needs..." className="w-full px-4 py-2.5 bg-canvas border border-hairline rounded-lg text-sm text-ink placeholder:text-ink-tertiary focus:outline-none focus:border-ink/20 transition-colors resize-none" />
                  </div>

                  <button type="submit" className="flex items-center justify-center gap-2 w-full py-3 bg-fin-orange hover:bg-fin-orange-dark text-white font-semibold rounded-lg transition-colors">
                    Request Demo
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <p className="text-xs text-ink-tertiary text-center">
                    By submitting, you agree to our Privacy Policy and Terms of Service.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
