export const profile = {
  name: "Abayo Akinyi",
  role: "Full Stack Software Engineer",
  tagline:
    "I build scalable web and mobile products — from Kenyan retail dashboards to community platforms — turning business problems into clean, fast, reliable software.",
  email: "akinyi.dev@gmail.com",
  phone: "+254-769-622-996",
  location: "Nairobi, Kenya",
  github: "https://github.com/Abayo24",
  linkedin: "https://www.linkedin.com/in/abayoakinyi",
  x: "https://x.com/abayo_akinyi",
  site: "https://abayo-dev.vercel.app",
  yearsExperience: 2,
  summary:
    "Results-driven software developer with experience building scalable web and mobile applications across startups, nonprofits, and growing digital brands. I specialize in translating business and operational needs into clean, high-performing technical solutions — with a particular focus on products built for the Kenyan market, from M-Pesa integrations to mobile-first service marketplaces.",
};

export const skillGroups = [
  {
    label: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML", "CSS"],
  },
  {
    label: "Backend",
    skills: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    label: "Database",
    skills: ["MongoDB", "PostgreSQL", "MySQL", "Supabase"],
  },
  {
    label: "Cloud & DevOps",
    skills: ["Docker", "Git", "Redis", "Vercel"],
  },
  {
    label: "Tools & Design",
    skills: ["Figma", "VS Code", "Postman", "M-Pesa API"],
  },
];

export const experience = [
  {
    company: "Self-Employed",
    role: "Freelance Web Developer & Designer",
    duration: "2024 — Present",
    location: "Remote · Nairobi, Kenya",
    points: [
      "Design and develop responsive websites for startups, small businesses, and service brands across Kenya.",
      "Own projects end-to-end — architecture, UI layout, user flow, deployment, and client communication.",
      "Translate client ideas into clean, functional digital experiences aligned with real business goals.",
      "Ship mobile-first, SEO-ready products that improve brand credibility and conversion.",
    ],
  },
  {
    company: "Fertitude",
    role: "Software Engineer",
    duration: "Aug 2025 — Oct 2025",
    location: "Remote",
    points: [
      "Built reusable React components powering a full company website redesign.",
      "Improved development workflows through structured commit and collaboration practices.",
      "Tested and validated applications for usability and code-quality compliance.",
    ],
  },
  {
    company: "Memail Global",
    role: "UI/UX Designer",
    duration: "Oct 2024 — Jul 2025",
    location: "Hybrid",
    points: [
      "Designed user-centered mobile interfaces and interactive prototypes in Figma.",
      "Built and maintained a scalable design system used across the product.",
      "Ran usability testing cycles and shipped iterative design improvements.",
    ],
  },
  {
    company: "Konza Technopolis Development Authority",
    role: "Attachee — Software & IT Support",
    duration: "May 2023 — Aug 2023",
    location: "On-site",
    points: [
      "Developed website features using HTML, CSS, and JavaScript.",
      "Integrated emerging web technologies into existing platforms.",
      "Collaborated cross-departmentally within Agile workflows.",
    ],
  },
];

export type Project = {
  slug: string;
  title: string;
  description: string;
  image: string;
  tech: string[];
  demo?: string;
  github?: string;
  problem: string;
  solution: string;
  features: string[];
  challenges: string;
  results: string;
};

export const projects: Project[] = [
  {
    slug: "fundiloop",
    title: "FundiLoop",
    description:
      "A mobile-first service marketplace connecting Kenyan households with local skilled tradespeople.",
    image: "/projects/fundiloop.svg",
    tech: ["Next.js 14", "TypeScript", "Tailwind CSS", "MongoDB", "NextAuth.js"],
    problem:
      "Kenyan households struggle to find vetted, nearby fundis (tradespeople) quickly, while skilled workers lack a simple digital channel to reach new clients.",
    solution:
      "A mobile-first marketplace with location-aware search, verified profiles, and a booking flow designed around low-bandwidth, mobile-first usage patterns.",
    features: [
      "Mobile-first service discovery by category and location",
      "Secure auth with NextAuth.js and role-based dashboards",
      "MongoDB-backed profiles, reviews, and booking history",
      "Premium, emoji-free UI with a custom editorial type system",
    ],
    challenges:
      "Balancing a premium visual identity with fast load times on the mid-range Android devices most common among the target users.",
    results:
      "Delivered a cohesive, production-ready design system now used as the foundation for all remaining product screens.",
  },
  {
    slug: "stockpilot",
    title: "StockPilot",
    description:
      "An enterprise inventory management dashboard for Kenyan retail and wholesale businesses.",
    image: "/projects/stockpilot.svg",
    tech: ["React", "Recharts", "Lucide", "M-Pesa API"],
    problem:
      "Retail and wholesale operators needed real-time stock visibility with local payment context — most existing tools ignore KES formatting and M-Pesa reconciliation.",
    solution:
      "A dark-mode-first analytics dashboard with KES-native currency formatting, M-Pesa transaction integration, and rich inventory visualizations.",
    features: [
      "Real-time stock and sales analytics with Recharts",
      "KES currency formatting throughout",
      "M-Pesa transaction reconciliation",
      "Dark-mode-first, data-dense enterprise UI",
    ],
    challenges:
      "Designing information-dense dashboards that stay legible and fast without overwhelming non-technical retail staff.",
    results: "A polished, demo-ready frontend used to pitch the product to prospective retail clients.",
  },
  {
    slug: "sisterhood",
    title: "SisterHood",
    description:
      "A platform helping female basketball players find courts, join games, and connect with each other.",
    image: "/projects/sisterhood.svg",
    tech: ["React", "Vite", "Supabase", "PostgreSQL", "TanStack Query", "React Router"],
    demo: undefined,
    problem:
      "Female basketball players are frequently sidelined in male-dominated spaces, with no easy way to find courts, games, or other women to play with.",
    solution:
      "A full-stack community platform for discovering courts and games, built on a 19-component React architecture with a Supabase/PostgreSQL backend.",
    features: [
      "Court and game discovery with real-time data via TanStack Query",
      "Supabase-backed authentication and PostgreSQL data layer",
      "Responsive, component-driven architecture (19 components)",
      "React Router v6 multi-page navigation",
    ],
    challenges:
      "Structuring a scalable component architecture solo, without over-engineering for a first version.",
    results:
      "Shipped a working full-stack MVP end to end, directly motivated by firsthand experience in the sport.",
  },
  {
    slug: "ivorris-care",
    title: "Ivorris Care Platform",
    description:
      "A responsive marketing site for a healthcare startup, built to establish its online presence.",
    image: "/projects/ivorris.svg",
    tech: ["React", "TypeScript", "Tailwind CSS", "Next.js"],
    demo: "https://ivorris-care.vercel.app/",
    problem:
      "A healthcare startup needed a credible online presence and a simple way for visitors to explore services and reach the business.",
    solution:
      "A clean, modern marketing site with a WhatsApp-first inquiry and booking flow, built on reusable Next.js/Tailwind components.",
    features: [
      "Service showcase with a clear visual hierarchy",
      "WhatsApp deep-link inquiries and bookings",
      "Reusable, scalable component library for future growth",
    ],
    challenges: "Communicating trust and professionalism for a healthcare brand with a lean content set.",
    results: "Launched a production site now serving as the startup's primary online presence.",
  },
  {
    slug: "st-stephens",
    title: "St. Stephen's Cathedral Website",
    description:
      "A responsive website strengthening the church's online presence for members and visitors.",
    image: "/projects/ststephens.svg",
    tech: ["React", "TypeScript", "Tailwind CSS", "Next.js"],
    demo: "https://ststephenscathedralkisumu.org/",
    problem:
      "The cathedral needed an accessible, easy-to-maintain hub for services, ministries, events, and announcements.",
    solution:
      "An intuitive, content-first site architecture with reusable components for ongoing updates by non-technical staff.",
    features: [
      "Service times, ministries, and event listings",
      "Announcements and contact information hub",
      "Reusable, scalable frontend components for future content",
    ],
    challenges: "Keeping the information architecture simple enough for long-term, non-technical upkeep.",
    results: "Delivered and paid in full, now live as the cathedral's official website.",
  },
];

export const certifications = [
  { name: "Google Cloud Skills", issuer: "Google" },
  { name: "Virtual Assistance", issuer: "ALX" },
  { name: "Freelance Academy", issuer: "ALX" },
  { name: "AI Starter Kit", issuer: "ALX" },
  { name: "Cyberschool Secure+", issuer: "Acyberschool" },
  { name: "Software Engineering", issuer: "ALX" },
  { name: "Foundations of UX Design", issuer: "Google" },
  { name: "Introduction to Cybersecurity", issuer: "Cisco" },
  { name: "NSE 1 Network Security Associate", issuer: "Fortinet" },
  { name: "JavaScript Essentials", issuer: "Cisco Networking Academy" },
  { name: "Oracle Primavera P6 Training", issuer: "Oracle Academy" },
  { name: "Web Development Boot Camp", issuer: "eMobilis" },
  { name: "Certificate in Business IT", issuer: "Institute of Advanced Technology" },
];

export const education = {
  degree: "Bachelor of Computer Science",
  school: "Riara University",
  duration: "Jan 2021 — Jun 2024",
  coursework: "Data Structures, Algorithms, Operating Systems, OOP in C++, Compilers",
};

// Sample placeholder testimonials — replace with real client quotes before launch.
export const testimonials = [
  {
    quote:
      "Abayo took a vague idea and turned it into a site that actually looked like our brand. Communication was clear from day one to launch.",
    name: "Ivy Khaguli",
    role: "Founder, Ivorris Care",
  },
  {
    quote:
      "She works fast without cutting corners. Our dashboard is genuinely easier to use than the one we paid an agency for previously.",
    name: "Kenny Morufu",
    role: "CTO, Memail Global",
  },
  {
    quote:
      "Reliable, detail-oriented, and easy to brief. She caught requirements we hadn't even articulated yet.",
    name: "Kieva",
    role: "Founder, Fertitude",
  },
];

// Placeholder posts 
export const posts = [
  {
    slug: "learning-js-in-public",
    title: "What learning JavaScript in public taught me about shipping",
    excerpt:
      "Notes from turning MDN deep-dives into carousel posts — and why explaining a concept is the fastest way to actually learn it.",
    date: "2026-05-12",
    readMinutes: 6,
  },
  {
    slug: "mpesa-integrations-kenya",
    title: "Designing for M-Pesa: what most tutorials get wrong",
    excerpt:
      "Lessons from wiring M-Pesa SMS parsing and reconciliation into real products for Kenyan businesses.",
    date: "2026-04-02",
    readMinutes: 8,
  },
  {
    slug: "solo-dev-component-architecture",
    title: "Structuring a 19-component app as a solo developer",
    excerpt:
      "How I planned SisterHood's component architecture before writing a single line of UI.",
    date: "2026-02-18",
    readMinutes: 5,
  },
];
