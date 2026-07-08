"use client";

import { useState } from "react";
import Link from "next/link";
import { GraduationCap, Eye, EyeOff, Mail, Lock, ArrowRight } from "lucide-react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen bg-canvas flex">
      {/* Left side - Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 mb-10">
            <div className="w-10 h-10 rounded-lg bg-ink flex items-center justify-center">
              <GraduationCap className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-medium tracking-tight text-ink">
              Lithos
            </span>
          </Link>

          <h1 className="text-3xl font-medium tracking-tight text-ink mb-2">
            Welcome back
          </h1>
          <p className="text-sm text-ink-muted mb-8">
            Sign in to your account to continue
          </p>

          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            {/* Email */}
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

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-tertiary" />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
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

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-hairline text-ink focus:ring-ink/20" />
                <span className="text-sm text-ink-muted">Remember me</span>
              </label>
              <Link href="/auth/forgot" className="text-sm text-fin-orange hover:underline">
                Forgot password?
              </Link>
            </div>

            <Link
              href="/dashboard"
              className="flex w-full items-center justify-center gap-2 py-3 bg-ink hover:bg-ink/90 text-white font-semibold rounded-lg transition-colors"
            >
              Sign In
              <ArrowRight className="h-4 w-4" />
            </Link>
          </form>

          <div className="mt-6 relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-hairline" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="px-3 bg-canvas text-ink-tertiary">or continue with</span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center gap-2 py-2.5 bg-surface border border-hairline rounded-lg text-sm font-medium text-ink hover:border-ink/20 transition-colors">
              Google
            </button>
            <button className="flex items-center justify-center gap-2 py-2.5 bg-surface border border-hairline rounded-lg text-sm font-medium text-ink hover:border-ink/20 transition-colors">
              Microsoft
            </button>
          </div>

          <p className="text-center text-sm text-ink-muted mt-8">
            Don&apos;t have an account?{" "}
            <Link href="/auth/signup" className="text-fin-orange hover:underline font-medium">
              Sign up free
            </Link>
          </p>
        </div>
      </div>

      {/* Right side - Branding */}
      <div className="hidden lg:flex flex-1 bg-ink items-center justify-center p-12">
        <div className="max-w-md text-center">
          <div className="w-16 h-16 rounded-2xl bg-fin-orange/20 flex items-center justify-center mx-auto mb-8">
            <GraduationCap className="h-8 w-8 text-fin-orange" />
          </div>
          <h2 className="text-3xl font-medium text-white mb-4">
            Transform your school with AI
          </h2>
          <p className="text-white/60 leading-relaxed">
            Join 10,000+ schools worldwide using Lithos to manage operations,
            empower teachers, and inspire students.
          </p>
          <div className="grid grid-cols-3 gap-6 mt-10">
            {[
              { value: "10K+", label: "Schools" },
              { value: "2M+", label: "Students" },
              { value: "99.9%", label: "Uptime" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl font-medium text-white">{stat.value}</div>
                <div className="text-xs text-white/50">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
