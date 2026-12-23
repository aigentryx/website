export interface SystemBlueprint {
  id: string;
  name: string;
  category: string;
  headlineMetric: string;
  subMetric: string;
  summary: string;
  deliverables: string[];
  stats: { label: string; value: string }[];
  chartType: "bars" | "metrics";
  beforeVal?: number;
  afterVal?: number;
  gradient: string;
}

export const CLIENT_RAIL = [
  { id: "custom-crm", name: "Custom CRMs", metric: "Built from scratch for your workflow" },
  { id: "ai-agents", name: "AI Agents", metric: "Qualify, route & book 24/7" },
  { id: "web-systems", name: "Conversion Websites", metric: "Built to turn visits into calls" },
  { id: "integrations", name: "API & Stack Sync", metric: "Connects any tool or database" },
  { id: "full-ownership", name: "100% Ownership", metric: "Your code, your data, zero lock-in" },
];

export const SYSTEM_BLUEPRINTS: SystemBlueprint[] = [
  {
    id: "custom-crm-build",
    name: "Custom CRM & Booking Engine",
    category: "Built From Scratch",
    headlineMetric: "One unified system tailored to how you actually sell",
    subMetric: "Custom database · Pipeline · Calendar · Automated follow-ups",
    summary:
      "When off-the-shelf CRMs feel bloated or rigid, we design and build a custom CRM and client portal from scratch, complete with lead scoring, instant booking, and automated reminders.",
    deliverables: [
      "Custom pipeline stages & role permissions",
      "Built-in calendar booking & deposit collection",
      "Automated SMS/email follow-up sequences",
    ],
    stats: [
      { label: "Reply speed", value: "< 60s" },
      { label: "Ownership", value: "100%" },
      { label: "Seat fees", value: "$0" },
    ],
    chartType: "bars",
    beforeVal: 18,
    afterVal: 38,
    gradient: "from-[#EAF1FF] via-[#F4F7FF] to-[#FFFFFF]",
  },
  {
    id: "ai-receptionist",
    name: "24/7 AI Receptionist & Intake",
    category: "Inbound Conversion",
    headlineMetric: "Every call, chat, and form answered in under 60 seconds",
    subMetric: "Voice · SMS · Web Chat · Direct Calendar Sync",
    summary:
      "Never lose an enquiry to voicemail or slow replies. Our AI receptionist qualifies leads against your criteria, answers questions from your knowledge base, and books directly into your calendar.",
    deliverables: [
      "Instant missed-call SMS text-back",
      "Guided qualification before calendar access",
      "Seamless human handoff when requested",
    ],
    stats: [
      { label: "Availability", value: "24/7" },
      { label: "Response", value: "< 60s" },
    ],
    chartType: "metrics",
    gradient: "from-[#E1ECFF] via-[#EEF4FF] to-[#F7F7F4]",
  },
  {
    id: "automated-onboarding",
    name: "Client Onboarding & Portals",
    category: "Operations",
    headlineMetric: "Proposal acceptance to live workspace in one click",
    subMetric: "Contracts · Stripe Deposits · Portal Provisioning",
    summary:
      "Eliminate manual back-and-forth after a prospect says yes. Approving a proposal automatically collects the deposit, creates their client portal, and triggers kick-off tasks.",
    deliverables: [
      "Interactive scope & tier selection",
      "Automated invoice & Stripe deposit",
      "Instant welcome sequence & task creation",
    ],
    stats: [
      { label: "Manual steps", value: "-90%" },
      { label: "Handoff", value: "Instant" },
    ],
    chartType: "metrics",
    gradient: "from-[#DCE8FF] via-[#EAF1FF] to-[#FFFFFF]",
  },
  {
    id: "stack-integrations",
    name: "Custom API & Tool Sync",
    category: "Integrations",
    headlineMetric: "Connect your CRM, billing, and ops without manual entry",
    subMetric: "Webhooks · Rate-Limiting · 24/7 Error Alerts",
    summary:
      "Whether you run HubSpot, GoHighLevel, QuickBooks, Shopify, or a custom backend, we wire reliable, error-monitored syncs so data flows automatically.",
    deliverables: [
      "Two-way CRM & accounting sync",
      "Automated retry & fallback routing",
      "Real-time Slack/email alert monitoring",
    ],
    stats: [
      { label: "Data entry", value: "Zero" },
      { label: "Monitoring", value: "24/7" },
    ],
    chartType: "metrics",
    gradient: "from-[#EAF1FF] via-[#E5EEFF] to-[#F7F7F4]",
  },
  {
    id: "ai-workflows",
    name: "Autonomous AI Agents",
    category: "Internal Ops",
    headlineMetric: "Drafting, routing, and enrichment with human approvals",
    subMetric: "Custom LLM Agents · Approval Gates · Audit Logs",
    summary:
      "Custom AI agents that research incoming leads, draft tailored proposals, and update records while pausing for your team's approval on anything client-facing.",
    deliverables: [
      "Lead enrichment & scoring on arrival",
      "AI-drafted proposals & call briefs",
      "Human-in-the-loop approval controls",
    ],
    stats: [
      { label: "Human control", value: "100%" },
      { label: "Admin saved", value: "20+ hrs/wk" },
    ],
    chartType: "metrics",
    gradient: "from-[#E8F0FF] via-[#F2F6FF] to-[#FFFFFF]",
  },
  {
    id: "conversion-web",
    name: "High-Converting Web Funnels",
    category: "Web & Booking",
    headlineMetric: "Websites engineered to turn visitors into booked calls",
    subMetric: "Interactive Estimators · Live Calendars · Fast Load",
    summary:
      "We replace static brochure sites with interactive scope estimators, clear pricing anchors, and frictionless embedded calendars designed around one goal: qualified bookings.",
    deliverables: [
      "Interactive scope & budget qualifier",
      "Embedded calendar (no external redirects)",
      "Mobile-first speed & conversion copy",
    ],
    stats: [
      { label: "Friction", value: "Minimal" },
      { label: "Goal", value: "Booked calls" },
    ],
    chartType: "metrics",
    gradient: "from-[#EAF1FF] via-[#F7F7F4] to-[#E4EDFF]",
  },
];

export const OLD_VS_NEW = {
  oldWay: [
    "Manual replies take hours or days",
    "Missed calls go to voicemail",
    "Bloated, rigid SaaS CRMs",
    "Per-seat fees for unused tools",
  ],
  aiWay: [
    "Helpful reply in < 60 seconds",
    "24/7 AI books calls directly",
    "Custom CRM built for your flow",
    "100% owned code & zero lock-in",
  ],
};

export const OPTION_COMPARISON = [
  {
    feature: "Custom CRM & full-stack builds",
    diy: "Limited to rigid templates",
    freelancer: "Rarely handles both UI & AI",
    aigentryx: "Built from scratch or integrated",
  },
  {
    feature: "Works with your existing tools",
    diy: "Manual Zapier glue",
    freelancer: "Usually 1–2 platforms only",
    aigentryx: "Custom APIs, webhooks & MCP",
  },
  {
    feature: "Who owns what is built",
    diy: "Locked in SaaS subscriptions",
    freelancer: "Often hosted on their accounts",
    aigentryx: "100% yours (code, CRM & data)",
  },
  {
    feature: "After launch & reliability",
    diy: "You debug broken workflows",
    freelancer: "Hard to reach post-delivery",
    aigentryx: "24/7 alerts & ongoing tuning",
  },
  {
    feature: "Best for",
    diy: "Simple solo tasks",
    freelancer: "Isolated one-off scripts",
    aigentryx: "Businesses scaling booked revenue",
  },
];

export const INCLUDED_EXTRA_PILLS = [
  {
    id: "custom-crm",
    label: "Custom CRM builds",
    title: "Built from scratch around your exact sales process",
    description:
      "Stop paying per-seat for bloated CRMs. We design and build custom pipelines, client portals, and internal dashboards tailored to your team.",
    href: "#results",
  },
  {
    id: "ai-receptionist",
    label: "24/7 AI receptionist",
    title: "Every call & chat answered and booked",
    description:
      "Answers inbound calls and website chats, qualifies leads against your criteria, books directly into your calendar, and logs every detail.",
    href: "#responses",
  },
  {
    id: "sandbox-qa",
    label: "Sandbox-first QA",
    title: "Isolated staging before anything goes live",
    description:
      "We build and load-test every custom CRM module, webhook, and AI agent in an isolated staging environment before cutover.",
    href: "#launch",
  },
  {
    id: "ownership",
    label: "100% client ownership",
    title: "Your code, your accounts, zero lock-in",
    description:
      "Everything is deployed in your own repositories, servers, or accounts. You keep full admin ownership from day one.",
    href: "#guarantees",
  },
];

export const AFTERCARE_CARDS = [
  {
    id: "monitoring",
    title: "24/7 error alerts",
    subtitle: "Optimize & monitor",
    description:
      "Round-the-clock monitoring and fallback alerts catch edge cases and API hiccups before your customers ever notice.",
    tilt: "-rotate-6",
    bg: "from-[#EAF1FF] to-[#D4E3FF]",
  },
  {
    id: "human-approvals",
    title: "Human-in-the-loop",
    subtitle: "Safe approvals",
    description:
      "AI agents draft, route, and prepare actions while requiring explicit team approval on sensitive billing or client-facing decisions.",
    tilt: "-rotate-2",
    bg: "from-[#FFFFFF] to-[#EAF1FF]",
  },
  {
    id: "stack-tuning",
    title: "Monthly tuning",
    subtitle: "Conversion lift",
    description:
      "Each month we audit enquiry-to-booking drop-offs and refine prompts, routing rules, and follow-up timing.",
    tilt: "rotate-2",
    bg: "from-[#DCE8FF] to-[#EAF1FF]",
  },
  {
    id: "dedicated-architect",
    title: "Dedicated architect",
    subtitle: "Direct Slack / calls",
    description:
      "Work directly with the engineers who built your custom CRM and AI workflows, with no generic support ticket queues.",
    tilt: "rotate-6",
    bg: "from-[#EAF1FF] to-[#C8DBFF]",
  },
];

export const GUARANTEES = [
  {
    id: "ownership",
    metric: "100% ownership",
    headline: "Your code, your CRM, your accounts, with zero lock-in.",
    summary:
      "Whether we build a custom CRM from scratch or automate your existing tools, everything lives in your own repositories and accounts.",
    terms:
      "You retain full admin credentials, source code, and workflow blueprints upon launch, whether you stay on a monthly optimization plan or manage in-house.",
  },
  {
    id: "fixed-quote",
    metric: "Fixed quote",
    headline: "Written architecture & fixed price before we build.",
    summary:
      "After your free 30-minute Strategy Audit, you receive a written system blueprint, phased roadmap, and exact fixed-cost quote before any work begins.",
    terms:
      "Zero surprise hourly overruns. Scope changes requested mid-build are quoted and approved in writing before implementation.",
  },
  {
    id: "60-seconds",
    metric: "< 60 seconds",
    headline: "Speed-to-lead & phased sandbox-to-live delivery.",
    summary:
      "Tracked enquiries and missed calls receive a respectful automated reply in under 60 seconds, with delivery timelines scoped cleanly to your project.",
    terms:
      "Project timelines are confirmed in writing after your audit based on custom build scope, integrations, and approval gates.",
  },
];

export const FAQS = [
  {
    q: "Do you build custom CRMs from scratch or integrate with existing tools?",
    a: "Both. If you want a custom CRM, client portal, or internal app built from scratch without per-seat SaaS fees, we engineer it for you. If you already run HubSpot, GoHighLevel, Salesforce, or QuickBooks, we build AI agents and automations inside your existing stack.",
  },
  {
    q: "How much does a custom AI or CRM build cost?",
    a: "It depends on whether we are building a custom system from scratch or wiring automations into existing tools. After your free Strategy Audit, we give you a written blueprint and an exact fixed-cost quote before anything is built.",
  },
  {
    q: "Do we own the code, CRM, and automations you build?",
    a: "Yes, 100%. We deploy inside your own repositories, servers, and accounts. You keep full admin ownership of every custom CRM, AI agent, workflow, and piece of data with zero vendor lock-in.",
  },
  {
    q: "Does the AI sound robotic or replace our team?",
    a: "Never. Every automated message clearly identifies itself as your company's automated assistant, uses calm and professional language, and hands over to your team the moment a prospect asks for a person.",
  },
  {
    q: "How do you make sure live customer data is safe?",
    a: "We build and load-test everything in an isolated staging sandbox first. Nothing ships to production until peak load, edge cases, and failure alerts pass QA sign-off.",
  },
  {
    q: "How long does a project take?",
    a: "Timelines depend on the complexity of your custom CRM, integrations, and approval gates. After your free audit, we provide a clear phased roadmap alongside your fixed quote.",
  },
];
