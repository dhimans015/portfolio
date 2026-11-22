export const nav = [
  ["About", "/about"],
  ["Experience", "/experience"],
  ["Work", "/projects"],
] as const;

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://saurabh99.vercel.app";

export const profile = {
  name: "Saurabh Kumar",
  initials: "SK",
  photo: "/saurabh.jpg",
  role: "Analyst Programmer",
  company: "Xceedance",
  location: "Noida, India",
  headline: ".NET and Angular developer building software that holds up in production.",
  seoTitle: ".NET & Angular Developer",
  intro:
    "Analyst Programmer at Xceedance with 5+ years building .NET and Angular applications — APIs, microservices and the screens on top — and now bringing generative AI into the products I ship.",
  email: "dhimans015@gmail.com",
  stack: [".NET", "Angular", "SQL Server", "Azure"],
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/saurabh-kumar-141a02144/", icon: "linkedin" as const },
    { label: "GitHub", href: "https://github.com/dhimans015", icon: "github" as const },
  ],
};

export const facts = [
  { label: "Currently", value: "Analyst Programmer, Xceedance" },
  { label: "Experience", value: "5+ years" },
  { label: "Focus", value: ".NET, Angular & Generative AI" },
];

export const about = {
  title: "Dependable .NET, now with AI in the loop",
  paragraphs: [
    "I build backend services and web applications on .NET, Angular and SQL, currently for insurance data products at Xceedance. The work I enjoy most is the unglamorous part: APIs that stay fast under load, data that reconciles, and tests that catch the regression before a client does.",
    "At Tata Consultancy Services I was a backend developer on two US financial-services products: the CRESI client application for PNC Real Estate, where I built new APIs with the CQRS pattern in a microservices architecture, and BMW Asset Finance for Fidelity Information Services, where I built REST APIs for regulatory features and took unit test coverage on legacy projects from 68% to 98%.",
    "Before that, at Grazitti Interactive, I built and maintained 14+ Umbraco websites for DCG One, led a CMS upgrade for the Microsoft Healthcare Center, and helped build an internal seat-rostering app on .NET Core and Angular.",
    "Lately I've been focused on generative and agentic AI — where it genuinely helps a product, and how to ship it responsibly. I hold four Anthropic Claude certifications, including Claude Certified Architect (Professional).",
  ],
};

export const skills = [
  {
    group: "Backend",
    items: ["C#", "ASP.NET Core Web API", "ASP.NET MVC", "Entity Framework Core", "Microservices", "CQRS", "REST APIs"],
  },
  { group: "Frontend", items: ["Angular 14 / 16 / 17", "React", "JavaScript", "jQuery", "Umbraco CMS"] },
  { group: "Data", items: ["SQL Server", "MySQL", "Stored procedures", "Query tuning", "Database design"] },
  { group: "AI", items: ["Generative AI", "Agentic AI development", "Anthropic Claude"] },
  {
    group: "Cloud & DevOps",
    items: ["Microsoft Azure", "Azure DevOps", "CI/CD pipelines", "Docker", "Docker Swarm", "TeamCity", "Git"],
  },
  { group: "Practice", items: ["Unit testing", "Agile", "OOP", "MVC", "Requirements analysis"] },
];

export const education = [
  {
    period: "2017 – 2021",
    school: "Dr. A.P.J. Abdul Kalam Technical University",
    degree: "Bachelor of Technology, Computer Science and Engineering",
  },
  { period: "2016 – 2017", school: "S D Public School", degree: "Intermediate, PCM" },
];

export const credlyProfile = "https://www.credly.com/users/saurabh-kumar.992f7da8/badges";

export const badges = [
  {
    name: "Claude Certified Architect",
    level: "Professional",
    issuer: "Anthropic",
    status: "Expires Nov 18, 2027",
    href: "https://www.credly.com/badges/89cc0d47-ecd7-4893-aba2-a6eb91991068",
    image: "/badges/claude-architect-professional.png",
  },
  {
    name: "Claude Certified Developer",
    level: "Professional",
    issuer: "Anthropic",
    status: "Issued Nov 18, 2026",
    href: "https://www.credly.com/badges/d8567c27-e484-4a6a-8cbf-5871e86388f9",
    image: "/badges/claude-developer-professional.png",
  },
  {
    name: "Claude Certified Associate",
    level: "Foundations",
    issuer: "Anthropic",
    status: "Expires Nov 16, 2027",
    href: "https://www.credly.com/badges/d54dbbcf-ad9b-401d-b68e-0b590a0b1761",
    image: "/badges/claude-associate-foundations.png",
  },
  {
    name: "Claude Certified Developer",
    level: "Foundations",
    issuer: "Anthropic",
    status: "Expires Nov 14, 2027",
    href: "https://www.credly.com/badges/10722cbd-365d-4f64-825a-a93f6008622c",
    image: "/badges/claude-developer-foundations.png",
  },
];

export const certifications = [
  { name: "SQL for Data Science", issuer: "Coursera", date: "Sep 2020" },
  { name: "AWS Fundamentals: Building Serverless Applications", issuer: "Coursera", date: "Sep 2020" },
];

export const experienceSummary = "5+ years across insurance, US financial services and enterprise web platforms.";

export const experience = [
  {
    company: "Xceedance",
    note: "",
    roles: [
      {
        title: "Analyst Programmer L2",
        start: "2026-01",
        end: null as string | null,
        location: "Noida · Hybrid",
        bullets: ["Building features across .NET Core, Angular and SQL for insurance data products."],
      },
    ],
  },
  {
    company: "Tata Consultancy Services",
    note: "Clients: PNC Real Estate and Fidelity Information Services",
    roles: [
      {
        title: "System Engineer",
        start: "2023-10",
        end: "2026-01" as string | null,
        location: "Noida",
        bullets: [
          "Built new APIs with the CQRS pattern in a microservices architecture for PNC Real Estate's CRESI client application, and new React components on its frontend.",
          "Built REST APIs for regulatory features on BMW Asset Finance for Fidelity Information Services, keeping the platform compliant across connected systems.",
          "Raised unit test coverage on legacy projects from 68% to 98%, making the code far more reliable.",
          "Shipped releases through Azure DevOps CI/CD pipelines and supported live-site debugging.",
        ],
      },
    ],
  },
  {
    company: "Grazitti Interactive",
    note: "Client: DCG One, plus internal products",
    roles: [
      {
        title: "Software Engineer",
        start: "2021-03",
        end: "2023-09" as string | null,
        location: "Chandigarh",
        bullets: [
          "Built and maintained 14+ enterprise websites on Umbraco CMS (v7 and v8) and ASP.NET MVC for DCG One.",
          "Led Umbraco CMS version upgrades, including one for the Microsoft Healthcare Center.",
          "Built modules, database design and stored procedures for Employee Seat Roster, an internal .NET Core and Angular app.",
          "Handled client communication, issue resolution and performance tuning for high-traffic live sites.",
        ],
      },
    ],
  },
];

export const workIntro = "Production systems from my day jobs, each with the numbers behind it.";

type Metric = { value: string; label: string; note: string };

export const projects = [
  {
    slug: "cresi",
    title: "CRESI client application",
    year: "2023 – 2026",
    status: "PNC Real Estate",
    featured: true,
    tagline: "New business features for a US commercial real-estate finance platform, built as CQRS microservices.",
    description: [
      "At Tata Consultancy Services I was a backend developer on PNC Real Estate's CRESI client application, in a team of five. I designed and integrated new APIs using the CQRS pattern within the platform's microservices architecture.",
      "I also worked on the React frontend, building and improving components for the new features, wrote unit tests across the backend services, and ran deployments through Azure DevOps pipelines.",
    ],
    metrics: [
      { value: "98%", label: "Unit test coverage", note: "Up from 68% on legacy projects" },
      { value: "5", label: "Team size", note: "Backend developer" },
    ] as Metric[],
    tags: ["ASP.NET Core", "CQRS", "Microservices", "EF Core", "React", "Azure DevOps"],
    link: "",
  },
  {
    slug: "asset-finance-apis",
    title: "BMW Asset Finance",
    year: "2023 – 2026",
    status: "Fidelity Information Services",
    featured: true,
    tagline: "REST APIs that bring critical regulatory features into an asset finance platform for automotive clients.",
    description: [
      "Built at Tata Consultancy Services for Fidelity Information Services, in a backend team of eight. The platform had to absorb new regulatory requirements while staying compatible with the systems around it.",
      "I worked from business requirement documents and functional specs, took part in impact analysis and estimation, supported live-site debugging, and tightened unit test coverage on the legacy code around the new APIs.",
    ],
    metrics: [
      { value: "98%", label: "Unit test coverage", note: "Up from 68% on legacy projects" },
      { value: "8", label: "Team size", note: "Backend developer" },
    ] as Metric[],
    tags: ["ASP.NET Core", "Web API", "SQL Server", "EF Core", "Microservices"],
    link: "",
  },
  {
    slug: "umbraco-sites",
    title: "Umbraco websites for DCG One",
    year: "2021 – 2023",
    status: "DCG One",
    featured: false,
    tagline: "Built and maintained 14+ enterprise-grade, high-traffic websites on Umbraco CMS and ASP.NET MVC.",
    description: [
      "At Grazitti Interactive I worked across Umbraco v7 and v8 sites, keeping them fast and consistent across browsers while handling client communication and live-site issues directly.",
      "I also led Umbraco version upgrades, including one for the Microsoft Healthcare Center.",
    ],
    metrics: [
      { value: "14+", label: "Websites", note: "Umbraco v7 and v8" },
      { value: "5", label: "Team size", note: "Developer" },
    ] as Metric[],
    tags: ["ASP.NET MVC", "Umbraco", "MySQL", "Azure DevOps"],
    link: "",
  },
  {
    slug: "seat-roster",
    title: "Employee Seat Roster",
    year: "2021 – 2023",
    status: "Internal",
    featured: false,
    tagline: "An internal app at Grazitti Interactive for planning who sits where in the office.",
    description: [
      "I built modules and business logic, designed the database and wrote its stored procedures, and added unit tests, in a team of ten.",
    ],
    metrics: [{ value: "10", label: "Team size", note: "Developer" }] as Metric[],
    tags: [".NET Core", "Angular 14", "MySQL", "Azure DevOps"],
    link: "",
  },
  {
    slug: "this-site",
    title: "This portfolio",
    year: "2026",
    status: "Live",
    featured: false,
    tagline: "A fast, static personal site with light and dark themes and a printable résumé.",
    description: [
      "Built with Next.js and Tailwind CSS and hosted on Vercel. Every page is prerendered at build time, and all content lives in a single typed file.",
    ],
    metrics: [] as Metric[],
    tags: ["Next.js", "Tailwind CSS", "Vercel"],
    link: "",
  },
];

export const writingIntro = "Notes on building software, and what I'm learning about AI along the way.";

export const posts = [
  {
    slug: "claude-certified-developer",
    title: "I'm now a Claude Certified Developer",
    date: "2026-11-16",
    summary: "Anthropic's Claude Certified Developer — Foundations, and what it covers.",
    tags: ["Claude", "Certification"],
    body: [
      "I'm happy to share that I'm now a Claude Certified Developer — Foundations, issued by Anthropic.",
      "The certification covers the basics of building, integrating and shipping real applications and AI agents with Claude.",
    ],
  },
];
