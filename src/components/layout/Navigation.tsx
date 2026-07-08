"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";
import { NAV_LINKS } from "@/lib/constants";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-[100] transition-all duration-300",
        scrolled
          ? "bg-canvas/95 backdrop-blur-md border-b border-hairline"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5">
            <div className={cn(
              "flex h-9 w-9 items-center justify-center rounded-lg transition-colors",
              scrolled ? "bg-ink" : "bg-white/20 backdrop-blur-sm"
            )}>
              <GraduationCap className={cn("h-5 w-5", scrolled ? "text-white" : "text-white")} />
            </div>
            <span
              className={cn(
                "text-xl font-medium tracking-tight transition-colors",
                scrolled ? "text-ink" : "text-white"
              )}
            >
              Lithos
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={cn(
                  "px-4 py-2 text-sm font-medium rounded-lg transition-colors",
                  scrolled
                    ? "text-ink-muted hover:text-ink hover:bg-surface-2"
                    : "text-white/80 hover:text-white hover:bg-white/10"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/auth/login"
              className={cn(
                "px-4 py-2 text-sm font-medium rounded-lg transition-colors",
                scrolled
                  ? "text-ink-muted hover:text-ink"
                  : "text-white/80 hover:text-white"
              )}
            >
              Log in
            </Link>
            <Link
              href="/auth/signup"
              className="px-5 py-2.5 text-sm font-semibold rounded-lg bg-ink text-white hover:bg-ink/90 transition-colors"
            >
              Sign Up
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={cn(
              "md:hidden p-2 rounded-lg transition-colors",
              scrolled
                ? "text-ink hover:bg-surface-2"
                : "text-white hover:bg-white/10"
            )}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-canvas border-b border-hairline animate-slide-up">
          <div className="px-4 py-4 space-y-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-3 text-sm font-medium text-ink rounded-lg hover:bg-surface-2 transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2 border-t border-hairline">
              <Link
                href="/auth/login"
                className="block px-4 py-3 text-sm font-medium text-ink-muted rounded-lg hover:bg-surface-2 transition-colors"
              >
                Log in
              </Link>
              <Link
                href="/auth/signup"
                className="block px-4 py-3 text-sm font-semibold text-white bg-ink rounded-lg text-center hover:bg-ink/90 transition-colors"
              >
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
