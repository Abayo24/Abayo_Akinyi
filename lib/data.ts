export const profile = {
  name: "Abayo Akinyi",
  role: "Full Stack Software Engineer",
  tagline:
    "I build scalable web and mobile products — from Kenyan retail dashboards to community platforms — turning business problems into clean, fast, reliable software.",
  email: "akinyi.dev@gmail.com",
  phone: "+254-769-622-996",
  whatsapp:
    "https://wa.me/254769622996?text=" +
    encodeURIComponent("Hi Abayo, I saw your portfolio and I'd like to talk about a project."),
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
    slug: "kibandaski",
    title: "Kibandaski",
    description:
      "A countrywide marketplace for finding and ordering from kibandaskis — Kenya's neighbourhood food kiosks.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL"],
    demo: "https://kibandaskiapp.vercel.app/",
    github: "https://github.com/Abayo24/kibandaski",
    problem:
      "Kibandaskis feed a huge number of Kenyans but are hard to find online, and their owners have no simple way to publish a menu or take orders.",
    solution:
      "A marketplace where customers find kibandaskis by GPS or county and order in the app or on WhatsApp, while owners run their menu, hours and delivery from their phone.",
    features: [
      "Near-me and county search",
      "In-app ordering with order tracking",
      "Vendor dashboard for menus, hours and delivery",
      "Admin approvals protected by 2-step verification",
    ],
    challenges:
      "Keeping customer, vendor, rider and admin data separate, with access rules enforced in the database and covered by automated checks.",
    results: "Deployed and live on the web.",
  },
  {
    slug: "kazidocs",
    title: "KaziDocs",
    description:
      "A free invoice, quotation and receipt maker for Kenyan businesses, with branded PDF downloads.",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Supabase"],
    demo: "https://kazidocs.top/",
    problem:
      "Small businesses need professional paperwork, but most invoicing tools ignore local details such as M-Pesa tills and KRA PINs.",
    solution:
      "A fast document builder with local payment and tax fields built in, vector PDF export and optional accounts that sync across devices.",
    features: [
      "Eight document layouts",
      "True vector A4 PDF export",
      "KRA PIN, M-Pesa and 16% VAT fields",
      "Client directory and WhatsApp sharing",
    ],
    challenges:
      "Producing sharp, consistent PDFs in the browser while keeping the app usable offline.",
    results: "Live on its own domain and free to use.",
  },
  {
    slug: "ivorris-care",
    title: "Ivorris Care",
    description:
      "The website of a nurse-led home care and care coordination service in Nairobi.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel Blob"],
    demo: "https://ivorriscare.co.ke/",
    problem:
      "A healthcare service needed a credible online presence and a simple way for families to explore services and get in touch.",
    solution:
      "A content-led site with WhatsApp enquiries, detailed service pages and a built-in dashboard where the team publishes its own articles.",
    features: [
      "Service, equipment and care coordination pages",
      "WhatsApp click-to-chat enquiries",
      "Article dashboard with a rich-text editor",
      "In-browser FAQ assistant and structured data for search",
    ],
    challenges:
      "Communicating trust for a healthcare brand while keeping publishing simple for a non-technical team.",
    results: "Live on its own domain as the service's main online presence.",
  },
  {
    slug: "reach-education",
    title: "REACH-Education",
    description:
      "The website of a Kenyan non-profit bringing education to nomadic, pastoralist and refugee communities.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "PayPal API"],
    demo: "https://reach4education.com/",
    problem:
      "The organisation's previous WordPress site lacked working online donations, search metadata and solid accessibility.",
    solution:
      "A full rebuild that keeps the brand, content and URLs, and adds server-verified donations, stronger security and better search visibility.",
    features: [
      "One-time and monthly PayPal giving flows",
      "Contact, partner and volunteer enquiries",
      "Search metadata and structured data",
      "Automated unit, integration and smoke tests",
    ],
    challenges:
      "Moving an established site to a new stack without losing its content or breaking existing links.",
    results: "Live, replacing the previous WordPress site.",
  },
  {
    slug: "st-stephens",
    title: "St. Stephen's Cathedral",
    description:
      "The website of ACK St. Stephen's Cathedral Kisumu, with a dashboard church staff use to update it.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Sanity"],
    demo: "https://ststephenscathedralkisumu.org/",
    problem:
      "The cathedral needed an accessible hub for services, ministries, events and announcements that staff could maintain themselves.",
    solution:
      "A content-first site backed by a customised Sanity dashboard, so staff can post events, notices, bulletins and photos without a developer.",
    features: [
      "Recurring events calendar",
      "Announcements, bulletins and photo albums",
      "Contact messages and prayer request inbox",
      "Structured data for local search",
    ],
    challenges: "Making the dashboard simple enough for long-term, non-technical upkeep.",
    results: "Live as the cathedral's official website.",
  },
  {
    slug: "best-global-tutors",
    title: "Best Global Tutors",
    description:
      "An online tutoring platform for IGCSE and A-Level lessons and study materials.",
    tech: ["TanStack Start", "React", "TypeScript", "Tailwind CSS", "Supabase"],
    demo: "https://bestglobaltutors.com/",
    problem:
      "Students in different countries needed one place to book lessons, buy study materials and pay in a way that suits them.",
    solution:
      "A platform combining lesson booking, a study-material shop and several payment options, with an admin area to manage it all.",
    features: [
      "Lesson booking and booking lookup",
      "Study-material sales",
      "M-Pesa, bank and PayPal payment options",
      "Receipts and admin tools",
    ],
    challenges: "Supporting local and international payment methods in one straightforward checkout.",
    results: "Live on its own domain.",
  },
  {
    slug: "pragdev",
    title: "PragDev Software",
    description:
      "The website of PragDev, a software studio building websites and apps for Kenyan businesses.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    demo: "https://pragdev.vercel.app/",
    github: "https://github.com/Abayo24/PragDev",
    problem:
      "The studio needed a site that explains its services clearly and can be found by people searching for developers in Kenya.",
    solution:
      "A fast, distinctive marketing site with artwork drawn in code and content structured for search engines and AI assistants.",
    features: [
      "Service and portfolio sections",
      "Custom artwork drawn in code",
      "Search and answer-engine optimisation",
    ],
    challenges: "Giving the brand a strong visual identity while keeping pages light.",
    results: "Live as the studio's main website.",
  },
  {
    slug: "cost-calculator",
    title: "Software Cost Calculator",
    description:
      "An interactive tool that estimates what a website or app will cost in Kenyan shillings.",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Express.js"],
    demo: "https://cost-estimator-kappa.vercel.app/",
    github: "https://github.com/Abayo24/COST-ESTIMATOR",
    problem: "Business owners rarely know what software should cost before they ask for a quote.",
    solution:
      "A guided, step-by-step calculator that turns project choices into a clear KES estimate and an easy way to start a conversation.",
    features: [
      "Step-by-step project builder",
      "Running cost summary in KES",
      "Saved estimates and a pricing guide",
      "WhatsApp handoff",
    ],
    challenges: "Turning technical scope decisions into questions a non-technical client can answer.",
    results: "Deployed and live on the web.",
  },
  {
    slug: "mtindo",
    title: "Mtindo",
    description:
      "A multi-tenant booking and management platform for Kenyan salons, barbershops and spas.",
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "M-Pesa API"],
    problem:
      "Beauty businesses juggle bookings, walk-ins, commissions and M-Pesa payments across notebooks and chats.",
    solution:
      "One platform for appointments, staff, payments, stock and reports, with a public booking page for each business.",
    features: [
      "Online booking with double-booking protection",
      "Walk-ins that work offline",
      "M-Pesa payment integration",
      "Role-based access and subscription plans",
    ],
    challenges:
      "Keeping each business's data isolated and guaranteeing that two customers can never win the same slot.",
    results: "Core platform built, with automated tests for tenant isolation and booking conflicts.",
  },
  {
    slug: "ivorris-home-care",
    title: "IVORRIS Home Care SaaS",
    description:
      "A home-care management platform connecting agencies, caregivers, nurses and families.",
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "M-Pesa API"],
    problem:
      "Home-care agencies need to coordinate visits, care plans, billing and family updates without losing track of anyone.",
    solution:
      "A multi-tenant workspace with scheduling, care plans and invoicing, plus a caregiver app and a family portal.",
    features: [
      "Visit scheduling with conflict detection",
      "Caregiver check-in with offline support",
      "Family portal with visit summaries",
      "Invoicing, reports and agency branding",
    ],
    challenges:
      "Handling sensitive records for many agencies and roles while keeping the caregiver experience simple on a phone.",
    results: "Working platform built, with demo data for every role.",
  },
  {
    slug: "inventory360",
    title: "Inventory360",
    description:
      "A point-of-sale and inventory system for small and medium African businesses that keeps selling offline.",
    tech: ["Next.js", "React", "TypeScript", "Prisma", "Tailwind CSS"],
    problem:
      "Shops lose sales and stock accuracy when the internet drops or when the till and the stock book disagree.",
    solution:
      "A single app for the till, stock, credit, suppliers and reports that runs on the phone a shopkeeper already owns.",
    features: [
      "Offline sales queue with automatic sync",
      "Barcode scanning with a phone camera",
      "Split payments and shareable PDF receipts",
      "Role-based staff permissions",
    ],
    challenges:
      "Making sure stock balances and money totals always reconcile, even when offline sales are retried.",
    results: "Working system built, with automated checks on its money, stock and access rules.",
  },
  {
    slug: "mizizi",
    title: "Mizizi",
    description:
      "A private workspace for Kenyan family associations to manage members, contributions and welfare.",
    tech: ["TanStack Start", "React", "TypeScript", "Supabase", "PostgreSQL"],
    github: "https://github.com/Abayo24/mizizi-family-haven",
    problem:
      "Family welfare groups track contributions and decisions across chats and spreadsheets, which makes trust hard to maintain.",
    solution:
      "A shared workspace with verified M-Pesa payment records, welfare approvals, finances, events and votes.",
    features: [
      "Contribution plans, dues and arrears",
      "Treasurer-verified payments with numbered receipts",
      "Multi-person welfare approvals",
      "Secret-ballot votes and an activity log",
    ],
    challenges: "Enforcing every permission in the database rather than relying on the interface.",
    results: "Application built, with an automated database security test suite.",
  },
  {
    slug: "courtboard",
    title: "CourtBoard",
    description:
      "A touch-first basketball coaching board for iOS and Android that animates plays step by step.",
    tech: ["React Native", "Expo", "TypeScript", "Reanimated"],
    problem:
      "Coaches need to explain plays quickly, but many digital boards are fiddly to use courtside.",
    solution:
      "A coaching board with large controls where players run the arrows you draw, and the whole play can be animated.",
    features: [
      "Draw cuts, passes, dribbles and screens",
      "Animated step-by-step playback",
      "Export plays as images or video",
      "Large touch targets and screen reader support",
    ],
    challenges: "Keeping dragging and playback smooth while making the board accessible.",
    results: "App built for iOS and Android with a web preview.",
  },
  {
    slug: "build-with-mentor",
    title: "Build With Mentor",
    description:
      "A subscription mentorship platform where students learn to build with AI and get their work reviewed.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Claude API"],
    problem:
      "Learners who follow developers on social media often lack a structured path and feedback on their work.",
    solution:
      "A mobile-first, project-based curriculum with free and Pro tiers, mentor review and a community.",
    features: [
      "Lessons, projects and knowledge checks",
      "Mentor review of submitted work",
      "Server-verified M-Pesa and card payments",
      "AI study helper and admin CMS",
    ],
    challenges: "Making payments and Pro access reliable without ever trusting the browser.",
    results: "Platform built with a full sample curriculum and a demo mode.",
  },
  {
    slug: "tress",
    title: "TRESS",
    description: "An editorial e-commerce storefront for a premium human hair wig brand.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Stripe"],
    problem:
      "Premium wigs are a considered purchase, and generic shop templates do little to build confidence in the product.",
    solution:
      "An art-directed storefront with rich product pages, buying guides and a WhatsApp ordering fallback.",
    features: [
      "Shop filters by texture and lace",
      "Bag, wishlist and secure checkout flow",
      "Hair guide and search landing pages",
      "Keyboard-friendly, accessible interface",
    ],
    challenges: "Balancing rich motion and imagery with speed and accessibility.",
    results: "Storefront frontend built and ready for the brand's own photography and catalogue.",
  },
  {
    slug: "fundiloop",
    title: "FundiLoop",
    description:
      "A mobile-first service marketplace connecting Kenyan households with local skilled tradespeople.",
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
