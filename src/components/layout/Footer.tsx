import Link from "next/link";
import { GraduationCap } from "lucide-react";

const footerLinks = {
  Platform: [
    { label: "Student Management", href: "#" },
    { label: "Teacher Portal", href: "#" },
    { label: "Parent Portal", href: "#" },
    { label: "LMS", href: "#" },
    { label: "Analytics", href: "#" },
  ],
  "AI Features": [
    { label: "AI Teacher Assistant", href: "#" },
    { label: "AI Analytics", href: "#" },
    { label: "AI Chatbot", href: "#" },
    { label: "Predictions", href: "#" },
    { label: "Auto Reports", href: "#" },
  ],
  Company: [
    { label: "About", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Contact", href: "#" },
    { label: "Partners", href: "#" },
  ],
  Resources: [
    { label: "Documentation", href: "#" },
    { label: "API Reference", href: "#" },
    { label: "Status", href: "#" },
    { label: "Security", href: "#" },
    { label: "GDPR", href: "#" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-canvas border-t border-hairline">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8">
          {/* Brand */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-ink">
                <GraduationCap className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-medium tracking-tight text-ink">
                Lithos
              </span>
            </Link>
            <p className="text-sm text-ink-muted leading-relaxed max-w-xs mb-6">
              Enterprise AI-powered school management system. Trusted by 10,000+
              institutions worldwide.
            </p>
            <div className="flex items-center gap-3">
              {["Twitter", "LinkedIn", "GitHub"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-surface border border-hairline flex items-center justify-center text-ink-muted hover:text-ink hover:border-ink/20 transition-colors text-xs font-medium"
                >
                  {social[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-xs font-semibold text-ink uppercase tracking-wider mb-4">
                {category}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-ink-muted hover:text-ink transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-hairline flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-ink-tertiary">
            &copy; {new Date().getFullYear()} Lithos Education Inc. All rights
            reserved.
          </p>
          <div className="flex items-center gap-6">
            {["Privacy", "Terms", "Cookies"].map((item) => (
              <Link
                key={item}
                href="#"
                className="text-xs text-ink-tertiary hover:text-ink-muted transition-colors"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
