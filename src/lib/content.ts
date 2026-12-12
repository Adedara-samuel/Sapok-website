import { z } from "zod";

/*
 * Everything on the public site that the admin portal can edit.
 * The schema doubles as validation for the admin "save content" API.
 */

const text = (max = 400) => z.string().trim().max(max);
const url = z.union([z.literal(""), z.string().trim().max(600).regex(/^(https?:\/\/|\/|mailto:|tel:)/, "Must be a link (https://, /, mailto: or tel:)")]);

export const productMarks = ["oja", "onegrid", "pay", "ai", "withu", "vibesphere", "ivf"] as const;
export const industryIcons = ["health", "property", "retail", "education", "finance", "faith", "manufacturing", "services", "logistics", "government"] as const;

const slug = z.string().trim().regex(/^[a-z0-9-]{2,60}$/, "lowercase letters, numbers and dashes");
const lines = (max = 12, len = 200) => z.array(text(len)).max(max).default([]);

/** URL-safe slug from a title: "Websites & web apps" → "websites-web-apps". */
export function slugify(s: string) {
  return s.toLowerCase().replace(/&/g, " ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export const contentSchema = z.object({
  company: z.object({
    name: text(60),
    tagline: text(120),
    founded: text(40),
    owner: text(80),
    ownerTitle: text(80),
  }),
  hero: z.object({
    eyebrow: text(120),
    headline: text(120),
    highlight: text(80),
    subtitle: text(400),
    ideas: z.array(text(120)).max(12),
  }),
  about: z.object({
    heading: text(160),
    paragraphs: z.array(text(900)).max(6),
  }),
  // The idea behind the company (About page): small ideas joining like atoms.
  idea: z.object({
    heading: text(80),
    highlight: text(80),
    paragraphs: z.array(text(900)).max(5),
  }),
  mission: text(900),
  vision: text(900),
  values: z.array(z.object({ title: text(60), body: text(300) })).max(8),
  services: z
    .array(
      z.object({
        title: text(80),
        body: text(400),
        tags: z.array(text(40)).max(6),
        // Detail page (/services/[slug]); the slug comes from the title.
        intro: text(1500).default(""),
        features: lines(10),
        deliverables: lines(8),
      }),
    )
    .max(12),
  industries: z
    .array(
      z.object({
        slug,
        name: text(60),
        icon: z.enum(industryIcons),
        summary: text(400),
        problems: lines(8),
        solutions: lines(8),
      }),
    )
    .max(16)
    .default([]),
  caseStudies: z
    .array(
      z.object({
        slug,
        client: text(80),
        title: text(140),
        sector: text(60),
        year: text(20),
        kind: z.enum(["Client project", "Our product"]),
        summary: text(400),
        challenge: text(1500),
        solution: text(1500),
        features: lines(12),
        stack: lines(12, 40),
        link: url,
        logo: url,
        featured: z.boolean().default(false),
      }),
    )
    .max(40)
    .default([]),
  testimonials: z.array(z.object({ quote: text(600), name: text(80), role: text(120) })).max(20).default([]),
  insights: z
    .array(
      z.object({
        slug,
        title: text(160),
        category: text(40),
        date: z.string().trim().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD"),
        excerpt: text(400),
        // Plain text: blank line between paragraphs, "## " for headings, "- " for bullet points.
        body: text(20000),
      }),
    )
    .max(100)
    .default([]),
  process: z.array(z.object({ title: text(40), body: text(300) })).max(8),
  products: z
    .array(
      z.object({
        slug: z.string().trim().regex(/^[a-z0-9-]{2,40}$/, "lowercase letters, numbers and dashes"),
        name: text(60),
        category: text(60),
        status: z.enum(["Live", "In progress", "Coming soon"]),
        summary: text(400),
        features: z.array(text(160)).max(8),
        link: url,
        mark: z.enum(productMarks),
      }),
    )
    .max(10),
  clients: z.array(z.object({ name: text(80), logo: url, link: url, sector: text(60) })).max(24),
  stats: z.array(z.object({ value: z.number().int().min(0).max(1_000_000), suffix: text(6), label: text(60) })).max(6),
  contact: z.object({
    email: z.string().trim().max(120).pipe(z.email()),
    phone: text(40),
    whatsapp: text(40),
    address: text(240),
    hours: text(120),
  }),
  socials: z.array(z.object({ label: text(40), href: url })).max(10),
});

export type SiteContent = z.infer<typeof contentSchema>;
export type Product = SiteContent["products"][number];

export const defaultContent: SiteContent = {
  company: {
    name: "SAPOK TECH",
    tagline: "Building solutions. Empowering futures.",
    founded: "January 2025",
    owner: "Adedara Samuel Sapok",
    ownerTitle: "Founder & CEO",
  },
  hero: {
    eyebrow: "Technology company · Consulting · Product studio",
    headline: "If you can think it,",
    highlight: "we can build it.",
    subtitle:
      "SAPOK TECH turns ideas into working technology — websites, apps, platforms, payments and AI — designed, engineered and supported end to end.",
    ideas: [
      "A booking app for my salon",
      "An online store with Paystack checkout",
      "A school portal for results and fees",
      "A hospital records system for my clinic",
      "An AI assistant for my customer service",
      "A real-estate site with an admin panel",
    ],
  },
  about: {
    heading: "An all-round technology partner for ideas of every size.",
    paragraphs: [
      "SAPOK TECH is a technology and consulting company. Bring us a problem, a sketch or a half-formed idea, and we take it the whole way: strategy, design, engineering, launch and the support that keeps it running.",
      "We build for clients across healthcare, real estate, retail, faith communities and finance — and we build our own products too, so we know what it takes to run software, not just ship it.",
    ],
  },
  idea: {
    heading: "Small ideas, joined together,",
    highlight: "become something big.",
    paragraphs: [
      "Everything around us, however large, is made of atoms too small to see. One atom joins another to form a molecule, molecules join more molecules, and in time they become something you can hold, live in or look up at.",
      "We believe ideas work the same way. A little idea can look like nothing on its own. Join it to another, add the right people, design and engineering, and it grows into something big.",
      "That is the idea behind SAPOK: every little idea can come true.",
    ],
  },
  mission:
    "To make every little idea come true. We take ideas of any size, join them with the right design, engineering and care, and turn them into technology that goes beyond what our clients imagined.",
  vision:
    "A world where no idea is too small to become something big, and where SAPOK TECH is Africa's most trusted place to bring an idea and watch it grow.",
  values: [
    { title: "Beyond satisfaction", body: "We aim past “good enough” — the goal is a client who is genuinely delighted." },
    { title: "Built to last", body: "Clean architecture, security and support, so what we build keeps working for years." },
    { title: "Imagination first", body: "If you can think it, it can be real. No idea is too early or too ambitious to start." },
    { title: "Partnership", body: "We stay with you after launch — iterating, supporting and growing the product with you." },
  ],
  services: [
    {
      title: "Tech consulting",
      body: "Not sure where to start? We shape the idea, pick the right technology and map the road from concept to launch.",
      tags: ["Strategy", "Architecture", "Roadmaps"],
      intro: "Most expensive technology mistakes happen before any code is written: the wrong product, the wrong stack, or a plan that cannot survive real users. We sit with you, understand the business, and turn a rough idea into a clear, costed plan you can act on, whether you build with us or not.",
      features: ["Discovery workshops to define users, goals and success", "Product scoping and MVP definition", "Technology and vendor selection", "System architecture and data design", "Digital transformation roadmaps", "Technical due diligence on existing systems"],
      deliverables: ["Written product brief", "Architecture diagram", "Phased roadmap with estimates", "Risk and decision log"],
    },
    {
      title: "Websites & web apps",
      body: "Fast, beautiful sites and full web platforms with admin panels you can run yourself.",
      tags: ["Next.js", "CMS", "SEO"],
      intro: "Your website is often the first conversation a customer has with you. We build sites and web platforms that load fast, rank on Google, convert visitors into enquiries, and come with an admin panel so you can update content, products and listings without calling a developer.",
      features: ["Company and marketing websites", "Web platforms and customer portals", "Admin dashboards you control", "E-commerce with secure checkout", "SEO, performance and analytics set-up", "Accessible, responsive design for every screen"],
      deliverables: ["Designed and developed website or app", "Admin panel and training", "Hosting and domain set-up", "Source code and documentation"],
    },
    {
      title: "Mobile & desktop apps",
      body: "Native-feeling apps for Android, iOS and desktop that share one robust backend.",
      tags: ["React Native", "Tauri", "Offline-ready"],
      intro: "We build apps people keep on their home screen: fast, intuitive and reliable even on patchy networks. One shared backend powers your Android, iOS, web and desktop apps, so features ship everywhere at once and your data stays consistent.",
      features: ["Android and iOS apps from one codebase", "Desktop apps for Windows and macOS", "Offline-first data and sync", "Push notifications and realtime updates", "In-app payments and subscriptions", "App Store and Play Store publishing"],
      deliverables: ["Published apps", "Backend and API", "Admin dashboard", "Release pipeline and crash monitoring"],
    },
    {
      title: "Enterprise systems",
      body: "Hospital, school, HR, document and operations systems with roles, audit trails and reports.",
      tags: ["RBAC", "Audit logs", "Dashboards"],
      intro: "When spreadsheets and paper start slowing the organisation down, it is time for a system built around how you actually work. We design hospital, school, HR, cooperative and operations platforms with proper roles, approvals, audit trails and reports that management can trust.",
      features: ["Role-based access and approvals", "Audit trails on every important change", "Reports and management dashboards", "Integration with existing tools and data", "Multi-branch and multi-organisation support", "Data migration from spreadsheets and legacy systems"],
      deliverables: ["Configured system and modules", "Migrated data", "Staff training", "Support and maintenance plan"],
    },
    {
      title: "Payments & fintech",
      body: "Wallets, checkouts, payouts and reconciliation — integrated properly with Paystack and banks.",
      tags: ["Paystack", "Wallets", "Ledgers"],
      intro: "Moving money is where software has to be perfect. We build checkouts, wallets, payouts and ledgers on Paystack and banking partners, with server-side verification, webhooks, double-entry records and reconciliation, so every naira is accounted for.",
      features: ["Online checkout and payment links", "Wallets and double-entry ledgers", "Bulk payouts and payroll payments", "Subscriptions and recurring billing", "Webhooks, verification and reconciliation", "Fraud controls and transaction monitoring"],
      deliverables: ["Integrated payment flows", "Ledger and reconciliation reports", "Admin and finance dashboards", "Security review"],
    },
    {
      title: "AI & automation",
      body: "Assistants, smart search and automations that save hours — always respecting who can see what.",
      tags: ["AI assistants", "RAG", "Automation"],
      intro: "AI is most useful when it is connected to your own information and workflows. We build assistants that answer from your documents, smart search across your knowledge, and automations that take repetitive work off your team, all with permissions so people only see what they are allowed to see.",
      features: ["Customer-service and internal assistants", "Search and Q&A over your documents", "Document reading and data extraction", "Workflow automation across your tools", "Permission-aware answers", "Usage, cost and quality monitoring"],
      deliverables: ["Working assistant or automation", "Knowledge pipeline", "Admin controls", "Usage reporting"],
    },
    {
      title: "UI/UX & branding",
      body: "Logos, brand identities and product design that make people trust you at first glance.",
      tags: ["Brand", "UI/UX", "Design systems"],
      intro: "People decide whether to trust a business in seconds. We create logos, identities and product interfaces that look professional, feel consistent everywhere, and are designed around how your users really behave.",
      features: ["Logo and visual identity", "Brand guidelines", "User research and journeys", "Wireframes and interactive prototypes", "Product UI design", "Design systems for growing teams"],
      deliverables: ["Logo and brand files", "Brand guide", "Clickable prototype", "Design system and handover"],
    },
    {
      title: "Cloud & support",
      body: "Hosting, monitoring, backups and ongoing care so your product stays fast and online.",
      tags: ["Cloud", "Maintenance", "Security"],
      intro: "Launch day is the beginning, not the end. We host, monitor, back up, secure and improve your product so it stays fast and online, and we are there when you need a change or something needs attention.",
      features: ["Cloud hosting and deployment", "Uptime and performance monitoring", "Automated backups and recovery", "Security updates and patching", "Bug fixes and small improvements", "Scaling as you grow"],
      deliverables: ["Managed hosting", "Monitoring and alerts", "Monthly maintenance", "Agreed response times"],
    },
  ],
  industries: [
    {
      slug: "healthcare", name: "Healthcare", icon: "health",
      summary: "Hospitals, clinics and health villages running on connected records instead of paper folders.",
      problems: ["Patient files lost or duplicated between departments", "Long queues at registration and billing", "No clear view of revenue, stock or performance", "Sensitive health data stored without proper controls"],
      solutions: ["Hospital and clinic management systems", "IVF and fertility clinic software (see Overcare IVF)", "Electronic medical records with role-based access", "Appointments, reminders and patient portals", "Pharmacy, laboratory and billing modules", "Management dashboards and reports"],
    },
    {
      slug: "real-estate", name: "Real estate", icon: "property",
      summary: "Property companies that win more enquiries with listing websites, portals and simple admin.",
      problems: ["Listings scattered across social media and WhatsApp", "Buyers cannot search or filter properly", "Enquiries missed or answered late", "No easy way to update listings yourself"],
      solutions: ["Listing websites with search and filters", "Property detail pages with galleries", "WhatsApp and enquiry integration", "Admin panels to manage listings", "Client dashboards and saved properties"],
    },
    {
      slug: "retail-ecommerce", name: "Retail & e-commerce", icon: "retail",
      summary: "Brands and manufacturers selling online with secure checkout and real-time stock.",
      problems: ["Orders taken by phone and DM with no records", "Stock that never matches the shelf", "Manual payment confirmation", "No data on best-selling products"],
      solutions: ["Oja, our own online-store platform (oja.sapoktech.xyz)", "Online stores with Paystack checkout", "Inventory and order management", "Delivery tracking and notifications", "Customer accounts and loyalty", "Sales dashboards"],
    },
    {
      slug: "education", name: "Education", icon: "education",
      summary: "Schools and training centres with portals for results, fees, learning and parents.",
      problems: ["Results computed by hand and released late", "Fees tracked in notebooks", "Parents with no visibility", "Learning materials scattered everywhere"],
      solutions: ["School management and result portals", "Fee collection and receipts", "Parent and student apps", "Learning management systems", "Admissions and enrolment"],
    },
    {
      slug: "finance", name: "Finance & cooperatives", icon: "finance",
      summary: "Cooperatives, lenders and fintechs that need ledgers, savings, loans and payments done right.",
      problems: ["Savings and loans tracked in spreadsheets", "Members unable to check balances", "Reconciliation that takes days", "Weak controls on approvals"],
      solutions: ["Cooperative and savings platforms", "Loan origination and repayment tracking", "Wallets, transfers and payouts", "Member apps and statements", "Audit trails and approval workflows"],
    },
    {
      slug: "faith-ngos", name: "Faith communities & NGOs", icon: "faith",
      summary: "Churches, ministries and non-profits organising members, giving, events and outreach.",
      problems: ["Member records spread across registers", "Giving and donations hard to track", "Events organised over chats", "Little insight into attendance and growth"],
      solutions: ["Membership and cell management", "Online giving and donation tracking", "Event registration and check-in", "Communication and announcements", "Attendance dashboards"],
    },
    {
      slug: "manufacturing", name: "Manufacturing", icon: "manufacturing",
      summary: "Producers and distributors connecting production, stock, distributors and sales.",
      problems: ["No live view of production and stock", "Distributor orders handled manually", "Sales and delivery data in different places", "Hard to plan from real numbers"],
      solutions: ["Production and inventory tracking", "Distributor and order portals", "E-commerce for direct sales", "Delivery and route management", "Operations dashboards"],
    },
    {
      slug: "services-hospitality", name: "Services & hospitality", icon: "services",
      summary: "Salons, hotels, restaurants and service businesses taking bookings and payments online.",
      problems: ["Bookings by phone and DM get double-booked", "No-shows with no deposits", "Customer details never captured", "Staff schedules managed on paper"],
      solutions: ["Online booking and calendars", "Deposits and payments", "Reminders by SMS, email and WhatsApp", "Customer records and loyalty", "Staff scheduling"],
    },
  ],
  caseStudies: [
    {
      slug: "future-homes-properties", client: "Future Homes Properties", kind: "Client project",
      title: "A complete real-estate platform for a Lagos property company",
      sector: "Real estate", year: "2025", featured: true,
      summary: "A property website where buyers and tenants search, save and enquire about homes across Lagos, backed by guides that build trust.",
      challenge: "Future Homes Properties, a Lekki-based real-estate company offering sales, rentals, property management, investment advisory and conveyancing, needed a web presence that matched its premium positioning and turned visitors into qualified enquiries.",
      solution: "We designed and built a full property platform organised around how people actually look for homes: by buying or renting, by location and by property type. Visitors can search, browse areas such as Lekki, Ikoyi, Victoria Island and Ajah, save favourites to a wishlist, read buyer guides and FAQs, and reach the team instantly on WhatsApp.",
      features: ["Buy, rent and list-your-property journeys", "Property search with location and type categories", "Wishlist for saved properties", "Buyer's guide, FAQ and resources blog", "Testimonials and newsletter signup", "One-tap WhatsApp enquiries"],
      stack: ["Next.js", "React", "Tailwind CSS", "Vercel"],
      link: "https://futurehomesproperties.vercel.app", logo: "/clients/future-homes.png",
    },
    {
      slug: "ruomax-properties", client: "Ruomax Properties", kind: "Client project",
      title: "A premium property showcase with listings and enquiries",
      sector: "Real estate", year: "2025", featured: true,
      summary: "A modern real-estate site presenting properties to buy, rent or lease, with detailed listing pages and a quick enquiry flow.",
      challenge: "Ruomax Properties wanted a premium online presence to showcase residential and commercial properties for buying, renting and leasing, and an easy way for prospective clients to get in touch.",
      solution: "We built a fast, elegant property site with featured listing cards showing price, location, rooms and size, a dedicated details page for every property, service pages for buying, renting and leasing, and a quick enquiry form and quote request on every journey.",
      features: ["Featured property listings", "Property detail pages", "Buy, rent and lease service pages", "Quick enquiry form and quote requests", "Client dashboard entry point", "Privacy, terms and sitemap pages"],
      stack: ["Next.js", "React", "Tailwind CSS", "Vercel"],
      link: "https://ruomax.vercel.app", logo: "/clients/ruomax.png",
    },
    {
      slug: "oja", client: "Oja by SAPOK", kind: "Our product",
      title: "Oja: online stores for Nigerian businesses",
      sector: "E-commerce · Retail", year: "2026", featured: true,
      summary: "Our own e-commerce platform: any business gets a branded online store, takes payment through its own Paystack account and runs orders, stock and delivery from one dashboard.",
      challenge: "Many Nigerian businesses still sell through DMs and phone calls: orders get lost, stock never matches the shelf, payments are confirmed by hand and there is no record of who bought what. Foreign store builders charge in dollars and do not handle Nigerian delivery and payment realities.",
      solution: "We built Oja end to end. Each business gets its own store address and can choose and customise a ready-made design. Customers pay through Paystack straight into the business's own account, with every payment verified on the server before an order is confirmed. Behind the store, one dashboard runs products and variants, inventory, orders and delivery zones by state and city, discounts, customer reviews, staff roles and sales reports. A paid live demo lets businesses try the whole thing before they sign up.",
      features: ["Branded storefronts with their own address", "Payments into the vendor's own Paystack account", "Delivery fees by state and city, riders and order tracking", "Inventory that never oversells", "Discount codes and verified-buyer reviews", "Store designer with drafts and version history", "Staff roles and permissions", "Naira pricing with monthly, quarterly and yearly plans"],
      stack: ["Next.js", "React", "PostgreSQL", "Paystack", "Vercel"],
      link: "https://oja.sapoktech.xyz", logo: "/products/oja.svg",
    },
    {
      slug: "withu", client: "WITHU", kind: "Our product",
      title: "WITHU: a private space for two people who are apart",
      sector: "Lifestyle · Social", year: "2025", featured: true,
      summary: "Our own live product: realtime chat, games, watch-together and a shared memory book for couples and close friends.",
      challenge: "People in long-distance relationships juggle several apps to stay close, and none of them feel like a shared space just for the two of them.",
      solution: "We designed and built WITHU end to end: a private, realtime space for two with chat, games to play together, synchronised watching and listening, and a memory book that grows over time, available on web and mobile.",
      features: ["Realtime chat", "Games together", "Watch and listen together", "Shared memory book", "Web and mobile"],
      stack: ["React", "Realtime sync", "Mobile", "Cloud"],
      link: "https://withu-web-seven.vercel.app", logo: "/products/withu.jpg",
    },
  ],
  testimonials: [],
  insights: [
    {
      slug: "from-idea-to-mvp", title: "From idea to MVP: how to scope the first version of your product", category: "Product", date: "2026-12-05",
      excerpt: "The fastest way to a successful product is a small first version that solves one problem well. Here is how to decide what goes in it.",
      body: "Every great product started smaller than its founder imagined. The goal of a first version, often called a minimum viable product (MVP), is not to build everything. It is to learn, as quickly and cheaply as possible, whether real people will use what you are building.\n\n## Start with one person and one problem\n\nWrite down who your first user is and the single problem you solve for them. \"Salon owners who lose money to no-shows\" is far more useful than \"businesses that take bookings\". Every feature you consider should be judged against that one problem.\n\n## List features, then cut hard\n\nMake a list of everything the product could do, then sort it into three groups:\n\n- Must have: without it, the core problem is not solved.\n- Should have: valuable, but users can live without it for a few months.\n- Later: nice ideas that can wait for real feedback.\n\nYour MVP is the first group only. It usually feels uncomfortably small. That is a good sign.\n\n## Do not skip the boring essentials\n\nSmall does not mean careless. Even a first version needs secure sign-in, reliable data storage, backups and a simple admin view so you can support your users. These are cheap to do properly at the start and expensive to fix later.\n\n## Decide how you will measure success\n\nBefore launch, agree on two or three numbers that tell you whether it is working: sign-ups, bookings made, repeat usage. Then put basic analytics in place so you can see them from day one.\n\n## Launch, listen, improve\n\nRelease to a small group, watch how they use it, and talk to them. The second version should be shaped by what you learn, not by the original wish list.\n\nIf you have an idea and want help deciding what belongs in version one, a short consulting session can save months of building the wrong thing.",
    },
    {
      slug: "accepting-payments-online-nigeria", title: "Accepting payments online in Nigeria: how to integrate Paystack the right way", category: "Payments", date: "2026-12-05",
      excerpt: "Adding a pay button is easy. Making sure every payment is real, recorded once and reconciled is where most integrations go wrong.",
      body: "Online payments are one of the quickest ways to grow a Nigerian business, and gateways such as Paystack make the first step simple. But a payment flow that only works on the happy path will eventually cost you money. These are the practices we follow on every integration.\n\n## Never trust the browser alone\n\nWhen a customer completes payment, the browser is redirected back to your site. That redirect can be faked or interrupted. Always confirm the transaction on your server by calling the gateway's verify endpoint with the transaction reference, and check the amount and currency match what you expected.\n\n## Use webhooks as the source of truth\n\nPayments sometimes succeed after the customer has closed the tab. Webhooks let the gateway tell your server directly when a charge succeeds. Verify the webhook signature, then update the order. This is what keeps orders from being stuck in \"pending\".\n\n## Make every update idempotent\n\nWebhooks can arrive more than once, and verification can run twice. Store each transaction reference and make sure processing the same reference again does nothing. This prevents double credits, double deliveries and angry customers.\n\n## Keep a proper ledger\n\nFor wallets, marketplaces and anything that holds a balance, record money movements as ledger entries rather than editing a balance field. Every credit has a matching debit, and the balance is always the sum of entries. It makes audits and dispute resolution straightforward.\n\n## Reconcile daily\n\nCompare your records against the gateway's settlement reports regularly. Automated reconciliation catches failed webhooks, refunds and chargebacks before they become accounting problems.\n\n## Protect keys and customer data\n\nKeep secret keys on the server only, rotate them if they are ever exposed, and never store card details yourself. Let the gateway handle card data so your own systems stay out of its scope.\n\nDone properly, payments become something you stop worrying about. That is the standard we build to.",
    },
    {
      slug: "website-web-app-or-mobile-app", title: "Website, web app or mobile app: what does your business actually need?", category: "Strategy", date: "2026-12-05",
      excerpt: "They sound similar, cost very differently and solve different problems. A plain-language guide to choosing.",
      body: "\"We need an app\" is one of the most common things we hear. Sometimes that is right. Often, a website or web app would serve customers better and cost far less. Here is how to tell the difference.\n\n## A website: to be found and trusted\n\nA website tells people who you are, what you offer and how to reach you. It should load fast, look professional on a phone, appear on Google and turn visitors into enquiries. If your main goal is credibility and leads, start here.\n\n## A web app: to let people do things\n\nA web app goes further: customers log in, book, pay, track orders or manage their accounts, and staff use an admin panel behind it. It runs in any browser, needs no download and updates instantly for everyone. Most business systems, portals and dashboards belong here.\n\n## A mobile app: for daily habits and device features\n\nA mobile app earns its place when people will use it often, need notifications, work offline, or use the camera, location or other phone features. Building one also means app store reviews and updates on two platforms.\n\n## Questions that settle it\n\n- How often will a customer use it? Daily favours an app; occasionally favours the web.\n- Do you need notifications, offline use or device features?\n- Is your first goal to be found, or to let people transact?\n- What budget and timeline do you have?\n\n## The common smart path\n\nMany successful products start with a strong website and a web app, then add mobile apps once usage proves the demand. With a shared backend, the mobile apps reuse the same data and logic, so nothing is wasted.\n\nNot sure which path fits? Tell us what you want customers to do, and we will recommend the simplest option that works.",
    },
    {
      slug: "practical-ai-for-business", title: "Practical AI for business: where it pays off today", category: "AI", date: "2026-12-05",
      excerpt: "Skip the hype. These are the AI projects that save real time and money for organisations right now, and how to do them safely.",
      body: "AI can feel like a buzzword, but some uses are already delivering measurable value for businesses of every size. The pattern is the same each time: connect AI to your own information and a specific task, then measure the result.\n\n## Answering customer questions\n\nAn assistant trained on your FAQs, policies and product information can answer common questions instantly on your website or WhatsApp, and hand over to a person when it is unsure. Your team spends its time on the conversations that need a human.\n\n## Finding information inside your organisation\n\nStaff waste hours searching shared drives and old emails. Retrieval-based assistants search your documents and answer with references, so people can check the source. The key is permissions: the assistant must only use documents the person asking is allowed to see.\n\n## Reading documents for you\n\nInvoices, forms, receipts and applications can be read automatically, with key details extracted into your systems for a person to confirm. This removes repetitive typing and the errors that come with it.\n\n## Automating routine work\n\nSummarising meetings, drafting replies, categorising requests and producing first drafts of reports are all tasks where AI can do the first pass and a person approves.\n\n## How to start safely\n\n- Pick one task with a clear measure, such as response time or hours saved.\n- Use your own data, and decide who can see what before you build.\n- Keep a person in the loop for anything that matters.\n- Monitor accuracy and cost, and improve the instructions over time.\n\nStart small, prove the value, then expand. That approach turns AI from an experiment into a dependable part of how you work.",
    },
    {
      slug: "why-you-need-an-admin-panel", title: "Why your website needs an admin panel you can run yourself", category: "Web", date: "2026-12-05",
      excerpt: "If changing a price or a photo means calling your developer, your website is costing you more than it should.",
      body: "Many businesses launch a beautiful website and then watch it go out of date, because every small change needs a developer. An admin panel fixes that, and it is one of the best investments you can make in your site.\n\n## What an admin panel lets you do\n\n- Update text, images, prices and contact details yourself.\n- Add products, listings, events or articles in minutes.\n- See and respond to enquiries in one inbox.\n- Publish changes instantly, from your phone if needed.\n\n## Why it matters for growth\n\nFresh content keeps customers coming back and helps your site rank on Google. Answering enquiries quickly wins business. And when you are not waiting on someone else, you can try new offers and campaigns the same day you think of them.\n\n## What a good one looks like\n\nA good admin panel is simple enough for anyone on your team, protected by secure sign-in, and designed around your content rather than a generic template. It should warn you before you lose unsaved work and show changes on the live site straight away.\n\n## Security is not optional\n\nThe admin area is the key to your website. It needs strong passwords stored safely, sessions that expire, protection against repeated login attempts and a way to sign out every device if a password is ever shared.\n\nEvery website we build comes with an admin panel designed around the client's business. This very website is run that way.",
    },
    {
      slug: "keeping-your-product-online", title: "Keeping your product online: hosting, backups and monitoring basics", category: "Cloud", date: "2026-12-05",
      excerpt: "Downtime and data loss are rarely bad luck. They are usually missing basics. Here is the checklist we use.",
      body: "Launching a product is exciting. Keeping it fast, secure and online every day is what earns customer trust. Most outages and data losses we are asked to fix come down to a handful of missing basics.\n\n## Choose reliable hosting\n\nUse established cloud providers with data centres close to your users and automatic scaling for traffic spikes. Keep production separate from testing, so experiments never break the live system.\n\n## Back up, and test the backups\n\nAutomate daily backups of your database and uploaded files, store copies in a different location, and practise restoring them. A backup you have never restored is only a hope.\n\n## Monitor before customers notice\n\nSet up uptime checks, error tracking and performance monitoring, with alerts that reach a person. The aim is to know about a problem before your customers tell you.\n\n## Keep everything updated\n\nOperating systems, frameworks and libraries receive security fixes constantly. Apply updates on a schedule, test them first, and keep a record of what changed.\n\n## Protect access\n\nUse strong, unique passwords and two-step verification for every admin and hosting account, give each person only the access they need, and remove access when people leave.\n\n## Plan for growth\n\nWatch database size, response times and costs as you grow, and improve the parts that slow down before they become a problem.\n\nOur cloud and support plans cover all of this, so you can focus on your business while we keep the technology healthy.",
    },
  ],
  process: [
    { title: "Imagine", body: "You tell us the idea — however rough. We listen, ask the right questions and find what success looks like." },
    { title: "Design", body: "We sketch flows and design the experience, and you see it before a line of code is written." },
    { title: "Build", body: "We engineer it properly — secure, tested and fast — and show progress every step of the way." },
    { title: "Launch", body: "We deploy, train your team and make sure the first day is a great day." },
    { title: "Grow", body: "We stay on: support, improvements and new features as your business grows." },
  ],
  products: [
    {
      slug: "oja",
      name: "Oja by SAPOK",
      category: "E-commerce · Online stores",
      status: "Live",
      summary: "Everything a Nigerian business needs to sell online: your own branded store with its own address, payments straight into your Paystack account, delivery fees by state and city, and one dashboard for products, orders, customers and growth.",
      features: ["Branded online store in minutes", "Paystack payments to your own account", "Delivery zones, riders & order tracking", "Inventory, discounts & customer reviews", "Ready-made store designs you can customise", "Staff roles, reports & live demo"],
      link: "https://oja.sapoktech.xyz",
      mark: "oja",
    },
    {
      slug: "onegrid",
      name: "Sapok OneGrid",
      category: "Organisation management",
      status: "In progress",
      summary: "One desktop app that runs an entire organisation — staff, payroll, operations and more — with modules and permissions tailored to each company.",
      features: ["Multi-organisation desktop app", "Modules switched on per subscription", "Roles & permissions", "Payroll and operations"],
      link: "",
      mark: "onegrid",
    },
    {
      slug: "sapok-pay",
      name: "SAPOK Pay",
      category: "Fintech",
      status: "In progress",
      summary: "Wallets, ledgers and payouts for businesses — sign up, get a wallet instantly and move money from your own apps with API keys.",
      features: ["Instant business wallets", "Payouts & payroll payments", "Developer API keys", "Fast · Secure · Simple"],
      link: "",
      mark: "pay",
    },
    {
      slug: "sapok-ai",
      name: "SAPOK AI",
      category: "Artificial intelligence",
      status: "In progress",
      summary: "AI assistance and knowledge search for organisations and developers — smart, fast, and it never shows anyone what they're not allowed to see.",
      features: ["AI assistants", "Knowledge search", "Developer platform", "Permission-aware"],
      link: "",
      mark: "ai",
    },
    {
      slug: "withu",
      name: "WITHU",
      category: "Lifestyle · Social",
      status: "Live",
      summary: "A private space for two people who are apart — chat, play games, watch together and keep a shared memory book. Always with you.",
      features: ["Realtime chat", "Games together", "Watch & listen together", "Web and mobile"],
      link: "https://withu-web-seven.vercel.app",
      mark: "withu",
    },
    {
      slug: "vibesphere",
      name: "VibeSphere",
      category: "Social media",
      status: "In progress",
      summary: "A social platform with its own language — Pulses, Waves, Echoes and Tribes — with short videos, realtime chat and trending content.",
      features: ["Short-video Pulses", "Trending Waves", "Realtime chat", "Tribes & Echoes"],
      link: "",
      mark: "vibesphere",
    },
    {
      slug: "overcare-ivf",
      name: "Overcare IVF",
      category: "Healthcare · Fertility",
      status: "In progress",
      summary: "Clinic management built only for IVF: patients and treatment cycles, the embryology lab, pharmacy, billing and reports, with each hospital on its own branded link and every role seeing only what it should.",
      features: ["Patients & IVF cycles", "Embryology lab with witness checks", "Pharmacy, billing & reports", "Donors, surrogates & waiting list", "Multi-hospital, own branding", "Role-based access & 2-step sign-in"],
      link: "",
      mark: "ivf",
    },
  ],
  clients: [
    { name: "Epilux Water", logo: "/clients/epilux.png", link: "", sector: "Manufacturing · E-commerce" },
    { name: "Future Homes Properties", logo: "/clients/future-homes.png", link: "https://futurehomesproperties.vercel.app", sector: "Real estate" },
    { name: "Ruomax Properties", logo: "/clients/ruomax.png", link: "https://ruomax.vercel.app", sector: "Real estate" },
    { name: "Redeemer's Health Village", logo: "/clients/rhv.png", link: "", sector: "Healthcare" },
  ],
  stats: [
    { value: 24, suffix: "+", label: "Projects delivered" },
    { value: 7, suffix: "", label: "In-house products" },
    { value: 4, suffix: "+", label: "Industries served" },
    { value: 100, suffix: "%", label: "Commitment to clients" },
  ],
  contact: {
    email: "sapoktech.c@gmail.com",
    phone: "+234 724 099 7853",
    whatsapp: "+234 909 099 7853",
    address: "14, Tree of Life, off RHV Road, Redemption City, Ogun State, Nigeria",
    hours: "Mon – Sat · 9:00 – 18:00 WAT",
  },
  socials: [
    { label: "GitHub", href: "https://github.com/Adedara-samuel" },
    { label: "LinkedIn", href: "https://linkedin.com/in/adedara-samuel" },
    { label: "Twitter / X", href: "https://twitter.com/AdedaraSP" },
    { label: "Pinterest", href: "https://www.pinterest.com/adedarapsalmuel/" },
  ],
};

/** Strip a phone number to digits with country code, for tel: and wa.me links. */
export function phoneDigits(phone: string) {
  const d = phone.replace(/\D/g, "");
  return d.startsWith("0") ? `234${d.slice(1)}` : d;
}

/* ------------------------------------------------------------------ */
/* Enquiries                                                           */
/* ------------------------------------------------------------------ */

export const enquiryInputSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().max(160).pipe(z.email("Please enter a valid email")),
  phone: z.string().trim().max(40).optional().default(""),
  company: z.string().trim().max(120).optional().default(""),
  service: z.string().trim().max(80).optional().default(""),
  budget: z.string().trim().max(60).optional().default(""),
  message: z.string().trim().min(10, "Tell us a little more (10+ characters)").max(4000),
  idea: z.string().trim().max(200).optional().default(""),
  // Honeypot — real visitors never fill this in
  website: z.string().max(0).optional().default(""),
});

export type EnquiryInput = z.infer<typeof enquiryInputSchema>;

export type EnquiryStatus = "new" | "read" | "archived";

export interface Enquiry extends Omit<EnquiryInput, "website"> {
  id: string;
  status: EnquiryStatus;
  createdAt: string;
  emailed: boolean;
}
