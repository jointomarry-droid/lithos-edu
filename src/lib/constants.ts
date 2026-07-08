export const SITE_CONFIG = {
  name: "Lithos",
  description: "Enterprise AI-Powered School Management System",
  url: "https://lithos-edu.com",
} as const;

export const NAV_LINKS = [
  { label: "Platform", href: "#platform" },
  { label: "AI Features", href: "#ai-features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Enterprise", href: "#enterprise" },
] as const;

export const FEATURES = [
  {
    title: "AI-Powered Analytics",
    description: "Predictive student performance, attendance trends, and dropout risk analysis using advanced machine learning models.",
    icon: "Brain",
  },
  {
    title: "Smart Attendance",
    description: "Biometric and AI-powered attendance tracking with face recognition and real-time parent notifications.",
    icon: "Fingerprint",
  },
  {
    title: "Intelligent Scheduling",
    description: "AI-optimized timetables that adapt to teacher availability, room capacity, and student preferences.",
    icon: "Calendar",
  },
  {
    title: "Financial Intelligence",
    description: "Automated fee collection, scholarship management, and financial forecasting with Stripe and PayPal integration.",
    icon: "DollarSign",
  },
  {
    title: "Learning Management",
    description: "Complete LMS with video streaming, interactive lessons, SCORM compliance, and AI-generated content.",
    icon: "BookOpen",
  },
  {
    title: "Communication Hub",
    description: "Multi-channel messaging via Email, SMS, WhatsApp, and push notifications with AI-powered templates.",
    icon: "MessageSquare",
  },
] as const;

export const AI_FEATURES = [
  {
    title: "AI Teacher Assistant",
    description: "Generate lesson plans, quizzes, assignments, and Bloom's Taxonomy questions automatically.",
    capabilities: ["Lesson Plans", "Quiz Generation", "Rubric Creation", "Curriculum Design"],
  },
  {
    title: "AI Student Performance",
    description: "Predict academic performance, identify learning gaps, and recommend personalized learning paths.",
    capabilities: ["Performance Prediction", "Learning Gaps", "Personalized Paths", "Risk Analysis"],
  },
  {
    title: "AI Report Generator",
    description: "Automatically generate report cards, parent letters, and administrative reports with AI summaries.",
    capabilities: ["Report Cards", "Parent Letters", "Admin Reports", "Data Visualization"],
  },
  {
    title: "AI Chatbot",
    description: "RAG-powered chatbot for students, parents, and teachers with school-specific knowledge base.",
    capabilities: ["Student Support", "Parent Queries", "Teacher Assistance", "Knowledge Base"],
  },
] as const;

export const PRICING_PLANS = [
  {
    name: "Starter",
    description: "Perfect for small schools",
    price: { monthly: 49, annual: 39 },
    features: [
      "Up to 200 students",
      "5 teacher accounts",
      "Basic analytics",
      "Email support",
      "Core modules",
    ],
    cta: "Start Free Trial",
    featured: false,
  },
  {
    name: "Professional",
    description: "For growing institutions",
    price: { monthly: 149, annual: 119 },
    features: [
      "Up to 2,000 students",
      "50 teacher accounts",
      "AI-powered analytics",
      "Priority support",
      "All modules",
      "API access",
      "Custom branding",
    ],
    cta: "Start Free Trial",
    featured: true,
  },
  {
    name: "Enterprise",
    description: "For large organizations",
    price: { monthly: 399, annual: 319 },
    features: [
      "Unlimited students",
      "Unlimited teachers",
      "Advanced AI platform",
      "Dedicated support",
      "Custom integrations",
      "White-labeling",
      "SLA guarantee",
      "On-premise option",
    ],
    cta: "Contact Sales",
    featured: false,
  },
] as const;

export const TESTIMONIALS = [
  {
    quote: "Lithos transformed our school operations completely. The AI analytics helped us identify at-risk students 3 months earlier than our previous system.",
    author: "Dr. Sarah Mitchell",
    role: "Principal",
    school: "Oakwood International School",
    avatar: "SM",
  },
  {
    quote: "The automated reporting saves our admin team 20 hours per week. The AI-generated report cards are remarkably accurate and personalized.",
    author: "James Chen",
    role: "Vice Principal",
    school: "Pacific Academy",
    avatar: "JC",
  },
  {
    quote: "Parents love the real-time notifications and the AI chatbot. Our parent engagement increased by 340% in the first semester.",
    author: "Maria Rodriguez",
    role: "School Owner",
    school: "Sunshine Montessori",
    avatar: "MR",
  },
];

export const STATS = [
  { value: "10,000+", label: "Schools" },
  { value: "2M+", label: "Students" },
  { value: "99.9%", label: "Uptime" },
  { value: "50+", label: "Countries" },
] as const;
