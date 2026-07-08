import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Lithos | Enterprise AI-Powered School Management System",
  description:
    "Transform your educational institution with AI-powered analytics, smart attendance, intelligent scheduling, and comprehensive student management. Built for scale, designed for simplicity.",
  keywords: [
    "school management system",
    "AI education",
    "student management",
    "ERP for schools",
    "learning management system",
  ],
  openGraph: {
    title: "Lithos | Enterprise AI-Powered School Management System",
    description:
      "Transform your educational institution with AI-powered analytics and comprehensive management tools.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen bg-canvas text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
