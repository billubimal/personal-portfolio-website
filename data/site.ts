import {
  Bot,
  BrainCircuit,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  FileText,
  Globe2,
  Mail,
  Megaphone,
  PenTool,
  Search,
  Share2,
  Sparkles,
  Target,
  WandSparkles,
  Workflow
} from "lucide-react";
import type { BlogPost, Service } from "@/types";

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" }
];

export const stats = [
  { value: 50, suffix: "+", label: "Projects" },
  { value: 100, suffix: "+", label: "Clients" },
  { value: 5, suffix: "+", label: "Years Experience" },
  { value: 95, suffix: "%", label: "Client Satisfaction" }
];

export const services: Service[] = [
  {
    title: "AI Marketing Strategy",
    slug: "ai-marketing",
    description:
      "A practical AI roadmap that connects automation, content, lead generation, and revenue goals.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1400&auto=format&fit=crop",
    benefits: ["Clear growth roadmap", "AI-ready workflows", "Revenue-focused prioritization"],
    tools: ["ChatGPT", "Claude", "Zapier", "Notion AI"],
    faqs: [
      {
        question: "Who is this strategy for?",
        answer: "It is ideal for founders, coaches, agencies, and local businesses ready to use AI for measurable growth."
      },
      {
        question: "How long does the strategy take?",
        answer: "Most strategy engagements are completed in one to two weeks depending on business complexity."
      }
    ],
    icon: BrainCircuit
  },
  {
    title: "SEO Optimization",
    slug: "seo-optimization",
    description: "Technical, content, and AI-assisted SEO systems that help qualified buyers discover your business.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1400&auto=format&fit=crop",
    benefits: ["Keyword strategy", "On-page improvements", "Content clusters"],
    tools: ["Google Search Console", "Ahrefs", "Surfer", "Schema"],
    faqs: [
      { question: "Do you handle local SEO?", answer: "Yes, local visibility and Google Business Profile optimization can be included." },
      { question: "Is AI content safe for SEO?", answer: "Yes when it is edited for expertise, originality, search intent, and user value." }
    ],
    icon: Search
  },
  {
    title: "Content Marketing",
    slug: "content-marketing",
    description: "Authority-building content systems for blogs, social posts, newsletters, and sales assets.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1400&auto=format&fit=crop",
    benefits: ["Content calendar", "Brand voice", "Multi-channel repurposing"],
    tools: ["ChatGPT", "Canva", "Notion", "Grammarly"],
    faqs: [
      { question: "Can you create a monthly plan?", answer: "Yes, content calendars can be built around offers, audience pain points, and launch cycles." },
      { question: "Do you write the content?", answer: "Content production, editing, and AI workflow setup can be included." }
    ],
    icon: FileText
  },
  {
    title: "Social Media Marketing",
    slug: "social-media-marketing",
    description: "Campaigns and repeatable systems for stronger reach, engagement, and trust across social platforms.",
    image: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?q=80&w=1400&auto=format&fit=crop",
    benefits: ["Platform strategy", "Creative direction", "Engagement systems"],
    tools: ["Meta Business Suite", "LinkedIn", "Canva", "Buffer"],
    faqs: [
      { question: "Which platforms do you support?", answer: "Facebook, Instagram, LinkedIn, TikTok, and YouTube strategy can be supported." },
      { question: "Can you help with personal brands?", answer: "Yes, founder-led and expert-led social systems are a core focus." }
    ],
    icon: Share2
  },
  {
    title: "Marketing Automation",
    slug: "marketing-automation",
    description: "Automated journeys that nurture leads, follow up faster, and remove repetitive marketing tasks.",
    image: "https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?q=80&w=1400&auto=format&fit=crop",
    benefits: ["Lead routing", "CRM workflows", "Follow-up automation"],
    tools: ["Zapier", "Make", "HubSpot", "Airtable"],
    faqs: [
      { question: "Can this work with my current tools?", answer: "Most modern CRMs, forms, spreadsheets, and email tools can be connected." },
      { question: "Will automation replace my team?", answer: "No, it removes repetitive work so your team can focus on judgment and relationships." }
    ],
    icon: Workflow
  },
  {
    title: "Email Marketing",
    slug: "email-marketing",
    description: "Email sequences, newsletters, and segmentation that convert attention into booked calls and sales.",
    image: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1400&auto=format&fit=crop",
    benefits: ["Welcome sequences", "Segmentation", "Conversion copy"],
    tools: ["Mailchimp", "ConvertKit", "Brevo", "Klaviyo"],
    faqs: [
      { question: "Do you write email copy?", answer: "Yes, strategy and conversion-focused copy can be delivered together." },
      { question: "Can you clean my list?", answer: "List hygiene and segmentation can be part of the setup." }
    ],
    icon: Mail
  },
  {
    title: "Personal Branding",
    slug: "personal-branding",
    description: "Positioning, content pillars, and visibility systems for founders, coaches, and consultants.",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1400&auto=format&fit=crop",
    benefits: ["Authority positioning", "Profile optimization", "Thought leadership"],
    tools: ["LinkedIn", "Canva", "Notion AI", "Descript"],
    faqs: [
      { question: "Is this only for influencers?", answer: "No, it is designed for professionals who want trust, authority, and better opportunities." },
      { question: "Do I need to post daily?", answer: "No, consistency matters more than volume. The system is designed around your capacity." }
    ],
    icon: BriefcaseBusiness
  },
  {
    title: "AI Consulting",
    slug: "ai-consulting",
    description: "Hands-on advisory to identify high-impact AI use cases and train your team to apply them.",
    image: "https://images.unsplash.com/photo-1675557009875-436f714574d7?q=80&w=1400&auto=format&fit=crop",
    benefits: ["Use-case discovery", "Team training", "Implementation support"],
    tools: ["OpenAI", "Claude", "Gemini", "Perplexity"],
    faqs: [
      { question: "Can you train my team?", answer: "Yes, workshops can be tailored for marketing, sales, operations, or leadership teams." },
      { question: "Do we need technical skills?", answer: "No, the consulting is designed for practical business users." }
    ],
    icon: Bot
  },
  {
    title: "Prompt Engineering",
    slug: "prompt-engineering",
    description: "Reusable prompt systems that improve creative output, analysis, research, and campaign execution.",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1400&auto=format&fit=crop",
    benefits: ["Prompt libraries", "Reusable templates", "Quality control"],
    tools: ["ChatGPT", "Claude", "Custom GPTs", "Prompt libraries"],
    faqs: [
      { question: "Will I receive reusable prompts?", answer: "Yes, prompts are documented so your team can use them repeatedly." },
      { question: "Can prompts match my brand voice?", answer: "Yes, prompts can include tone, audience, objections, and offer details." }
    ],
    icon: WandSparkles
  },
  {
    title: "Lead Generation",
    slug: "lead-generation",
    description: "AI-assisted prospecting, landing pages, funnels, and outreach systems that create qualified demand.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1400&auto=format&fit=crop",
    benefits: ["Lead magnets", "Prospecting systems", "Qualification flows"],
    tools: ["Apollo", "LinkedIn Sales Navigator", "HubSpot", "Typeform"],
    faqs: [
      { question: "Do you build cold outreach systems?", answer: "Yes, compliant outreach strategy, messaging, and tracking can be included." },
      { question: "Can you help improve lead quality?", answer: "Yes, qualification and segmentation are built into the process." }
    ],
    icon: Target
  },
  {
    title: "Sales Funnel Creation",
    slug: "sales-funnel-creation",
    description: "End-to-end funnels that move visitors from awareness to trust, consultation, and purchase.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1400&auto=format&fit=crop",
    benefits: ["Offer mapping", "Landing pages", "Conversion tracking"],
    tools: ["Webflow", "Next.js", "Stripe", "Meta Pixel"],
    faqs: [
      { question: "Can you design the entire funnel?", answer: "Yes, strategy, landing page structure, copy, and automation can be connected." },
      { question: "Do you include analytics?", answer: "Yes, conversion tracking and improvement recommendations are part of the funnel plan." }
    ],
    icon: ChartNoAxesCombined
  },
  {
    title: "Website Optimization",
    slug: "website-optimization",
    description: "Conversion, speed, UX, and messaging improvements for websites that should generate more revenue.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1400&auto=format&fit=crop",
    benefits: ["UX audit", "Conversion improvements", "Performance guidance"],
    tools: ["Google Analytics", "Hotjar", "PageSpeed", "Vercel"],
    faqs: [
      { question: "Can you audit my current website?", answer: "Yes, audits include messaging, layout, conversion flow, speed, and SEO opportunities." },
      { question: "Do you redesign websites?", answer: "Yes, optimization can include page redesign recommendations or full implementation." }
    ],
    icon: Globe2
  }
];

export const whyChoose = [
  { title: "AI Expertise", icon: Sparkles },
  { title: "Marketing Automation", icon: Workflow },
  { title: "Lead Generation", icon: Target },
  { title: "Personal Branding", icon: BriefcaseBusiness },
  { title: "Content Strategy", icon: PenTool },
  { title: "SEO", icon: Search },
  { title: "Paid Advertising", icon: Megaphone },
  { title: "AI Workflow Automation", icon: Bot }
];

export const processSteps = [
  { title: "Discovery Call", description: "Clarify your business, audience, offers, and biggest growth constraints." },
  { title: "Strategy", description: "Design a focused AI marketing roadmap with quick wins and scalable systems." },
  { title: "Implementation", description: "Build campaigns, automations, content systems, and tracking foundations." },
  { title: "Growth", description: "Review results, improve conversion, and compound what is working." }
];

export const testimonials = [
  {
    name: "Sanjay Gurung",
    business: "Founder, Pokhara Tours",
    review:
      "Bimal helped us turn scattered marketing into a simple AI-powered system. Leads became easier to manage and follow-up improved quickly.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop"
  },
  {
    name: "Anita Sharma",
    business: "Coach & Creator",
    review:
      "The positioning and content strategy finally made my offers clear. I now have a workflow that saves hours every week.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop"
  },
  {
    name: "Rabin Thapa",
    business: "Agency Partner",
    review:
      "A rare mix of AI knowledge and practical marketing thinking. The automation setup paid for itself faster than expected.",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400&auto=format&fit=crop"
  }
];

export const blogPosts: BlogPost[] = [
  {
    title: "How AI Marketing Systems Turn Follow-Up Into Revenue",
    slug: "ai-marketing-systems-follow-up-revenue",
    excerpt: "A practical guide to using AI and automation to respond faster, nurture better, and close more opportunities.",
    category: "Automation",
    date: "2026-01-12",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=1400&auto=format&fit=crop",
    author: "Bimal Pokhrel",
    tags: ["AI", "Automation", "Lead Generation"],
    content:
      "Most businesses do not lose leads because demand is missing. They lose leads because response time is slow, messages are inconsistent, and the sales process depends too much on memory. AI marketing systems solve this by connecting forms, CRM tools, email sequences, and smart prompts into one repeatable workflow. The best systems start with a clear trigger, segment leads by intent, send useful follow-up, and alert the right person at the right moment. When implemented carefully, automation does not make marketing feel robotic. It makes the business feel more responsive, organized, and reliable."
  },
  {
    title: "The Founder-Led Content Engine for Small Businesses",
    slug: "founder-led-content-engine",
    excerpt: "Build trust with content pillars, AI-assisted research, and repeatable publishing without burning out.",
    category: "Content",
    date: "2026-02-04",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1400&auto=format&fit=crop",
    author: "Bimal Pokhrel",
    tags: ["Branding", "Content", "Strategy"],
    content:
      "Founder-led content works because people trust people before they trust brands. The challenge is consistency. A simple content engine starts with three to five pillars: expertise, proof, process, beliefs, and offers. AI can help turn raw notes, calls, and ideas into outlines, captions, newsletters, and scripts. The goal is not to sound like everyone else. The goal is to create a system that captures your real thinking and distributes it in formats your buyers already consume."
  },
  {
    title: "SEO in the AI Era: What Still Matters",
    slug: "seo-in-the-ai-era",
    excerpt: "Search is changing, but helpful structure, authority, and user intent still create durable visibility.",
    category: "SEO",
    date: "2026-03-18",
    image: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?q=80&w=1400&auto=format&fit=crop",
    author: "Bimal Pokhrel",
    tags: ["SEO", "AI Search", "Content"],
    content:
      "AI has changed how people discover information, but SEO fundamentals still matter. Businesses need clear pages, strong topical coverage, original expertise, fast experiences, and structured data. AI can speed research and drafting, but it cannot replace understanding the buyer. The strongest SEO programs combine technical quality, useful content, local trust signals, and conversion-focused pages. Visibility is valuable only when it attracts the right visitors and helps them take the next step."
  },
  {
    title: "Prompt Engineering for Better Marketing Decisions",
    slug: "prompt-engineering-marketing-decisions",
    excerpt: "Reusable prompts can improve campaign analysis, customer research, offer positioning, and creative direction.",
    category: "AI Consulting",
    date: "2026-04-09",
    image: "https://images.unsplash.com/photo-1535223289827-42f1e9919769?q=80&w=1400&auto=format&fit=crop",
    author: "Bimal Pokhrel",
    tags: ["Prompt Engineering", "AI", "Strategy"],
    content:
      "Great prompts are not magic phrases. They are structured thinking. A strong marketing prompt gives the AI context, audience, goal, constraints, examples, and evaluation criteria. This helps teams create better first drafts, compare options, find blind spots, and make decisions faster. The most useful prompts become operating assets: campaign review prompts, customer interview prompts, offer refinement prompts, and content repurposing prompts."
  }
];

export const skills = [
  "AI Strategy",
  "SEO",
  "Content Systems",
  "Funnel Design",
  "Email Marketing",
  "Paid Ads",
  "Prompt Engineering",
  "CRM Automation",
  "Analytics",
  "Personal Branding"
];

export const tools = [
  "ChatGPT",
  "Claude",
  "Gemini",
  "Perplexity",
  "Zapier",
  "Make",
  "HubSpot",
  "Notion",
  "Google Analytics",
  "Canva"
];
