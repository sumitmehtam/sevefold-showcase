import {
  BellRing,
  Bot,
  Building2,
  CalendarCheck,
  ChartNoAxesCombined,
  CheckCircle2,
  ClipboardCheck,
  FileSearch,
  Globe2,
  HeartPulse,
  MapPin,
  MessageCircle,
  MessageSquareText,
  SearchCheck,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  Users,
} from "lucide-react";

export const navItems = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/#services" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "AI Solutions", href: "/clinic-ai-automation" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const trustLogos = [
  "Healthcare Businesses",
  "Clinics",
  "Hospitals",
  "Medical Centers",
  "Dental Clinics",
  "Specialty Practices",
];

export const services = [
  {
    title: "Website Maintenance",
    slug: "doctor-website-maintenance",
    description:
      "A managed care plan for your clinic website: updates, security, monitoring, backups and speed optimization.",
    icon: ShieldCheck,
    items: ["Updates", "Security", "Monitoring", "Backups", "Speed Optimization"],
  },
  {
    title: "Healthcare SEO",
    slug: "healthcare-seo",
    description:
      "Technical SEO, local SEO and content strategy built around how patients search for treatment and care.",
    icon: SearchCheck,
    items: ["Technical SEO", "Local SEO", "Content SEO", "Keyword Strategy"],
  },
  {
    title: "AI Automations",
    slug: "clinic-ai-automation",
    description:
      "Patient inquiry workflows that qualify leads, send WhatsApp follow-ups and reduce manual admin work.",
    icon: Bot,
    items: ["Appointment Reminders", "WhatsApp Automation", "Lead Qualification"],
  },
  {
    title: "Reputation Management",
    slug: "reputation-management",
    description:
      "Systems for Google reviews, patient feedback, service recovery and reputation reporting.",
    icon: Star,
    items: ["Google Reviews", "Patient Feedback"],
  },
  {
    title: "Google Business Profile",
    slug: "google-business-profile",
    description:
      "Ongoing profile optimization that improves maps ranking and local discovery for high-intent searches.",
    icon: MapPin,
    items: ["Maps Ranking", "Local Visibility"],
  },
  {
    title: "Conversion Optimization",
    slug: "contact",
    description:
      "Landing pages, lead funnels and clinic-specific conversion paths that turn traffic into consults.",
    icon: ChartNoAxesCombined,
    items: ["Landing Pages", "Lead Funnels"],
  },
];

export const benefits = [
  "Healthcare Industry Specialists",
  "AI Powered Growth",
  "Monthly Reporting",
  "Dedicated Support",
  "SEO Experts",
  "Fast Response Time",
];

export const caseStudies = [
  {
    title: "Local SEO Lift for Multi-Specialty Clinic",
    slug: "local-seo-lift-for-multi-specialty-clinic",
    client: "Northline Medical Group",
    industry: "Multi-specialty clinic",
    aboutClient:
      "Northline Medical Group is a growing multi-specialty clinic serving family medicine, diagnostics and specialist consults across one busy local market.",
    challenge:
      "The clinic had low map visibility and inconsistent service pages across high-value specialties.",
    solution:
      "We rebuilt local service architecture, optimized Google Business Profile signals and shipped monthly content clusters.",
    results:
      "Search visibility improved across core specialties while appointment leads became easier to attribute.",
    trafficGrowth: 164,
    keywordGrowth: 118,
    leadGrowth: 72,
    image: "/images/case-studies/multispecialty-clinic.webp",
    imageAlt: "Multi-specialty clinic lobby and reception",
  },
  {
    title: "AI Follow-Up System for Dental Practice",
    slug: "ai-follow-up-system-for-dental-practice",
    client: "SmileCare Studio",
    industry: "Dental clinic",
    aboutClient:
      "SmileCare Studio is a private dental clinic with high-intent patient inquiries coming from forms, calls and WhatsApp conversations.",
    challenge:
      "New patient inquiries were spread across forms, WhatsApp and missed calls with no reliable follow-up cadence.",
    solution:
      "We launched WhatsApp automation, lead scoring and timed appointment reminder sequences.",
    results:
      "The practice reduced manual calls and recovered leads that previously went unanswered.",
    trafficGrowth: 96,
    keywordGrowth: 61,
    leadGrowth: 138,
    image: "/images/case-studies/dental-practice.webp",
    imageAlt: "Modern dental clinic treatment room",
  },
  {
    title: "Website Care for Hospital Department",
    slug: "website-care-for-hospital-department",
    client: "Everwell Heart Center",
    industry: "Cardiology center",
    aboutClient:
      "Everwell Heart Center is a specialist hospital department that depends on fast service pages and stable campaign landing pages.",
    challenge:
      "Slow pages, plugin issues and outdated landing pages were affecting patient trust and campaign performance.",
    solution:
      "We introduced maintenance sprints, performance monitoring, backup automation and conversion-focused page updates.",
    results:
      "The department saw faster pages, fewer support tickets and improved campaign conversion rates.",
    trafficGrowth: 82,
    keywordGrowth: 47,
    leadGrowth: 54,
    image: "/images/case-studies/cardiology-center.webp",
    imageAlt: "Clinician holding a heart-shaped stethoscope",
  },
  {
    title: "Review Recovery for Dermatology Clinic",
    slug: "review-recovery-for-dermatology-clinic",
    client: "Luma Dermatology",
    industry: "Dermatology clinic",
    aboutClient:
      "Luma Dermatology is a specialty clinic where patient trust, local reputation and service-line visibility directly influence consultation bookings.",
    challenge:
      "Reviews were coming in inconsistently, service recovery was manual and new patients could not easily validate the clinic online.",
    solution:
      "We built a review request workflow, patient feedback routing and reputation reporting that helped the team respond faster.",
    results:
      "The clinic gained a steadier review pipeline while local service pages and reputation signals supported more qualified consults.",
    trafficGrowth: 57,
    keywordGrowth: 39,
    leadGrowth: 84,
    image: "/images/case-studies/dermatology-suite.webp",
    imageAlt: "Dermatology consultation in a clinic treatment room",
  },
  {
    title: "Google Business Profile Growth for Pediatric Clinic",
    slug: "google-business-profile-growth-for-pediatric-clinic",
    client: "BrightPath Pediatrics",
    industry: "Pediatric clinic",
    aboutClient:
      "BrightPath Pediatrics is a neighborhood pediatric clinic that needed stronger maps discovery for parent-led searches.",
    challenge:
      "The profile had outdated categories, thin service detail and weak photo and post activity compared with nearby competitors.",
    solution:
      "We optimized GBP categories, services, weekly posts, photos and local landing page alignment around pediatric search intent.",
    results:
      "Maps visibility improved for priority pediatric searches and the clinic earned more calls from nearby families.",
    trafficGrowth: 121,
    keywordGrowth: 86,
    leadGrowth: 64,
    image: "/images/case-studies/pediatric-clinic.webp",
    imageAlt: "Pediatrician examining a baby with a parent",
  },
];

export const automationSteps = [
  {
    label: "Patient Inquiry",
    description: "Website forms, calls, WhatsApp and Google messages are captured the moment they arrive.",
    icon: MessageSquareText,
  },
  {
    label: "AI Agent Replies",
    description: "An AI assistant answers common questions in seconds and qualifies the patient.",
    icon: Bot,
  },
  {
    label: "WhatsApp Follow-Up",
    description: "Friendly, timely follow-ups make sure no inquiry goes cold.",
    icon: MessageCircle,
  },
  {
    label: "Appointment Booked",
    description: "Patients pick a slot and get confirmations and reminders automatically.",
    icon: CalendarCheck,
  },
  {
    label: "Review Request",
    description: "After the visit, a polite review request goes out at the right moment.",
    icon: BellRing,
  },
  {
    label: "Google Review",
    description: "Happy patients leave reviews that help the next patient choose you.",
    icon: Star,
  },
];

export const pricingPlans = [
  {
    name: "Starter",
    monthly: 249,
    annual: 204,
    description: "For practices that need reliable website care and local visibility basics.",
    features: [
      "Website maintenance",
      "Security monitoring",
      "Monthly SEO health check",
      "Google Business Profile tune-up",
      "Email support",
    ],
  },
  {
    name: "Growth",
    monthly: 899,
    annual: 737,
    description: "For clinics ready to grow organic demand and automate patient follow-up.",
    features: [
      "Everything in Starter",
      "Healthcare SEO campaigns",
      "AI lead follow-up workflow",
      "Monthly reporting dashboard",
      "Priority support",
    ],
    highlighted: true,
  },
  {
    name: "Scale",
    monthly: 1999,
    annual: 1639,
    startingFrom: true,
    description: "For multi-location practices and healthcare groups with complex growth needs.",
    features: [
      "Everything in Growth",
      "Multi-location local SEO",
      "Advanced automation design",
      "Reputation management",
      "Dedicated strategy lead",
    ],
  },
];

export const testimonials = [
  {
    name: "Dr. Maya Sen",
    designation: "Clinic Director",
    company: "Northline Medical Group",
    review:
      "RankAndCare gave us the kind of clarity we needed: better rankings, faster patient follow-up and clean monthly reporting.",
  },
  {
    name: "Dr. Aaron Patel",
    designation: "Founder",
    company: "SmileCare Studio",
    review:
      "Their automation work helped our front desk respond faster without making the patient experience feel robotic.",
  },
  {
    name: "Elena Morris",
    designation: "Operations Lead",
    company: "Everwell Heart Center",
    review:
      "The maintenance plan has been quiet in the best way. Pages load faster and issues are handled before they become urgent.",
  },
  {
    name: "Dr. Hana Brooks",
    designation: "Managing Partner",
    company: "Luma Dermatology",
    review:
      "The team understands healthcare search intent. Our service pages finally match the way patients actually look for care.",
  },
];

export const faqs = [
  {
    question: "How is healthcare SEO different from normal SEO?",
    answer:
      "Healthcare SEO has stricter trust, accuracy and local-intent requirements. RankAndCare builds technical, local and content systems around patient search behavior, practice credibility and service-line discoverability.",
  },
  {
    question: "Can you maintain an existing clinic website?",
    answer:
      "Yes. We can manage updates, backups, monitoring, speed improvements and small content changes for an existing WordPress, headless or custom clinic website.",
  },
  {
    question: "What AI automations are safest for clinics?",
    answer:
      "We focus on operational workflows such as reminders, lead follow-up, routing and review requests. Clinical advice and diagnosis workflows should stay under professional medical supervision.",
  },
  {
    question: "Do you support Google Business Profile optimization?",
    answer:
      "Yes. We optimize profiles, service categories, posts, review signals and local landing pages to improve maps visibility and lead quality.",
  },
  {
    question: "How quickly will we see results?",
    answer:
      "Website care and patient follow-up automation start working within the first few weeks. SEO and Google Business Profile gains build over several months, and we report progress every month so you can see what is changing.",
  },
];

export const servicePageContent = {
  "doctor-website-maintenance": {
    title: "Doctor Website Maintenance",
    heading: "Keep Your Clinic Website Fast, Secure and Always Up To Date",
    summary:
      "Managed website care for healthcare practices that cannot afford downtime, broken forms or outdated patient information.",
    icon: Globe2,
    outcomes: [
      "Weekly update management",
      "Security hardening",
      "Uptime and form monitoring",
      "Backups and recovery planning",
      "Performance optimization",
    ],
  },
  "healthcare-seo": {
    title: "Healthcare SEO",
    heading: "Build Sustainable Patient Demand From Search",
    summary:
      "A full healthcare SEO system covering technical foundations, local search, content strategy and conversion-focused service pages.",
    icon: FileSearch,
    outcomes: [
      "Technical SEO audits",
      "Service-line keyword strategy",
      "Local SEO architecture",
      "Healthcare content roadmaps",
      "Monthly growth reporting",
    ],
  },
  "clinic-ai-automation": {
    title: "Clinic AI Automation",
    heading: "Automate Patient Follow-Up Without Losing the Human Touch",
    summary:
      "AI-powered workflows for appointment reminders, WhatsApp automation, lead qualification and review requests.",
    icon: Sparkles,
    outcomes: [
      "Inquiry capture and routing",
      "WhatsApp follow-up sequences",
      "Appointment reminders",
      "Lead qualification logic",
      "Review request automation",
    ],
  },
  "reputation-management": {
    title: "Reputation Management",
    heading: "Turn Patient Feedback Into a Reliable Growth Channel",
    summary:
      "A reputation engine that requests reviews, surfaces patient concerns and protects trust across local search.",
    icon: ClipboardCheck,
    outcomes: [
      "Google review request flows",
      "Patient feedback routing",
      "Response templates",
      "Review performance reporting",
      "Service recovery alerts",
    ],
  },
  "google-business-profile": {
    title: "Google Business Profile Optimization",
    heading: "Improve Maps Visibility for High-Intent Local Searches",
    summary:
      "Ongoing profile optimization for clinics, hospitals and specialty practices that depend on local patient discovery.",
    icon: Building2,
    outcomes: [
      "Category and service optimization",
      "Photo and post cadence",
      "Local ranking signals",
      "Review strategy",
      "Maps visibility reporting",
    ],
  },
};

export const dashboardStats = [
  { label: "Website Health Score", value: "98%", icon: HeartPulse },
  { label: "SEO Growth", value: "+150%", icon: TrendingUp },
  { label: "AI Automation", value: "Active", icon: Bot },
  { label: "Reminder Sent", value: "2m ago", icon: CheckCircle2 },
  { label: "Lead Captured", value: "New", icon: Users },
];
