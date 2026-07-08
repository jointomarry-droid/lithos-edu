"use client";

import { useState } from "react";
import Link from "next/link";
import { GraduationCap, Eye, EyeOff, Mail, Lock, User, Building2, ArrowRight } from "lucide-react";

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen bg-canvas flex">
      {/* Left side - Branding */}
      <div className="hidden lg:flex flex-1 bg-ink items-center justify-center p-12">
        <div className="max-w-md text-center">
          <div className="w-16 h-16 rounded-2xl bg-fin-orange/20 flex items-center justify-center mx-auto mb-8">
            <GraduationCap className="h-8 w-8 text-fin-orange" />
          </div>
          <h2 className="text-3xl font-medium text-white mb-4">
            Start your free trial
          </h2>
          <p className="text-white/60 leading-relaxed">
            14 days free. No credit card required. Full access to all features.
          </p>
          <div className="mt-10 text-left space-y-4">
            {[
              "AI-powered analytics and predictions",
              "Unlimited students and teachers",
              "24/7 priority support",
              "Custom integrations available",
            ].map((feature) => (
              <div key={feature} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-fin-orange/20 flex items-center justify-center flex-shrink-0">
                  <div className="w-2 h-2 rounded-full bg-fin-orange" />
                </div>
                <span className="text-sm text-white/80">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right side - Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <Link href="/" className="flex items-center gap-2.5 mb-10">
            <div className="w-10 h-10 rounded-lg bg-ink flex items-center justify-center">
              <GraduationCap className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-medium tracking-tight text-ink">
              Lithos
            </span>
          </Link>

          <h1 className="text-3xl font-medium tracking-tight text-ink mb-2">
            Create your account
          </h1>
          <p className="text-sm text-ink-muted mb-8">
            Get started with Lithos in minutes
          </p>

          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-ink mb-1.5">
                  First name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-tertiary" />
                  <input
                    type="text"
                    placeholder="John"
                    className="w-full pl-10 pr-4 py-2.5 bg-surface border border-hairline rounded-lg text-sm text-ink placeholder:text-ink-tertiary focus:outline-none focus:border-ink/20 transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-ink mb-1.5">
                  Last name
                </label>
                <input
                  type="text"
                  placeholder="Doe"
                  className="w-full px-4 py-2.5 bg-surface border border-hairline rounded-lg text-sm text-ink placeholder:text-ink-tertiary focus:outline-none focus:border-ink/20 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">
                School name
              </label>
              <div className="relative">
                <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-tertiary" />
                <input
                  type="text"
                  placeholder="Oakwood International School"
                  className="w-full pl-10 pr-4 py-2.5 bg-surface border border-hairline rounded-lg text-sm text-ink placeholder:text-ink-tertiary focus:outline-none focus:border-ink/20 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">
                Email address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-tertiary" />
                <input
                  type="email"
                  placeholder="admin@school.edu"
                  className="w-full pl-10 pr-4 py-2.5 bg-surface border border-hairline rounded-lg text-sm text-ink placeholder:text-ink-tertiary focus:outline-none focus:border-ink/20 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-tertiary" />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a strong password"
                  className="w-full pl-10 pr-10 py-2.5 bg-surface border border-hairline rounded-lg text-sm text-ink placeholder:text-ink-tertiary focus:outline-none focus:border-ink/20 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-tertiary hover:text-ink-muted transition-colors"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <label className="flex items-start gap-2 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 mt-0.5 rounded border-hairline text-ink focus:ring-ink/20" />
              <span className="text-xs text-ink-muted leading-relaxed">
                I agree to the{" "}
                <Link href="#" className="text-fin-orange hover:underline">Terms of Service</Link>
                {" "}and{" "}
                <Link href="#" className="text-fin-orange hover:underline">Privacy Policy</Link>
              </span>
            </label>

            <Link
              href="/dashboard"
              className="flex w-full items-center justify-center gap-2 py-3 bg-fin-orange hover:bg-fin-orange-dark text-white font-semibold rounded-lg transition-colors"
            >
              Create Account
              <ArrowRight className="h-4 w-4" />
            </Link>
          </form>

          <p className="text-center text-sm text-ink-muted mt-8">
            Already have an account?{" "}
            <Link href="/auth/login" className="text-fin-orange hover:underline font-medium">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
