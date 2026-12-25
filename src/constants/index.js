const navLinks = [
  { name: "Work", link: "#work" },
  { name: "Experience", link: "#experience" },
  { name: "Skills", link: "#skills" },
  { name: "Contact", link: "#contact" },
];

const words = [
  { text: "Web apps", imgPath: "/images/code.svg" },
  { text: "Mobile apps", imgPath: "/images/designs.svg" },
  { text: "APIs", imgPath: "/images/concepts.svg" },
  { text: "Dashboards", imgPath: "/images/ideas.svg" },
  { text: "Web apps", imgPath: "/images/code.svg" },
  { text: "Mobile apps", imgPath: "/images/designs.svg" },
  { text: "APIs", imgPath: "/images/concepts.svg" },
  { text: "Dashboards", imgPath: "/images/ideas.svg" },
];

// Verifiable figures only — no invented metrics.
const counterItems = [
  { value: 3, suffix: "", label: "Years building software" },
  { value: 3, suffix: "", label: "Companies worked with" },
  { value: 10, suffix: "+", label: "Projects shipped" },
  { value: 2, suffix: "", label: "Languages (AR / EN)" },
];

const abilities = [
  {
    imgPath: "/images/seo.png",
    title: "Full-stack web",
    desc: "ASP.NET Core and Angular for enterprise systems — layered architecture, EF Core, permission-based authorization, real-time updates over SignalR.",
  },
  {
    imgPath: "/images/chat.png",
    title: "Mobile",
    desc: "React Native and Expo with TypeScript. File-based routing, offline-capable state, push notifications, and right-to-left Arabic support done properly.",
  },
  {
    imgPath: "/images/time.png",
    title: "Backend and APIs",
    desc: "Node and Express alongside .NET. REST APIs, SQL Server and PostgreSQL schema design, Stripe payments, background jobs, and load testing.",
  },
];

// Only technologies actually used, matched to the correct asset.
const techStackImgs = [
  { name: "React", imgPath: "/images/logos/react.png" },
  { name: "Angular", imgPath: "/images/logos/angular.png" },
  { name: "Node.js", imgPath: "/images/logos/node.png" },
  { name: "Git", imgPath: "/images/logos/git.svg" },
];

// 3D icons: only the three models that genuinely match his stack.
const techStackIcons = [
  {
    name: "React & React Native",
    modelPath: "/models/react_logo-transformed.glb",
    imgPath: "/images/logos/react.png",
    scale: 1,
    rotation: [0, 0, 0],
  },
  {
    name: "Node.js",
    modelPath: "/models/node-transformed.glb",
    imgPath: "/images/logos/node.png",
    scale: 5,
    rotation: [0, -Math.PI / 2, 0],
  },
  {
    name: "Git",
    modelPath: "/models/git-svg-transformed.glb",
    imgPath: "/images/logos/git.svg",
    scale: 0.05,
    rotation: [0, -Math.PI / 4, 0],
  },
];

// Real roles. The template's invented praise quotes have been removed —
// `summary` is a factual description of the work, not a testimonial.
const expCards = [
  {
    summary:
      "Enterprise web systems for clients in Saudi Arabia and Turkey, built with ASP.NET Core and Angular inside a cross-functional team.",
    imgPath: "/images/exp1.png",
    logoPath: "/images/logo1.png",
    title: "Software Engineer — PAL4IT",
    date: "May 2025 — Present",
    responsibilities: [
      "Build scalable web applications with ASP.NET Core and Angular for clients in Saudi Arabia and Turkey.",
      "Work across a large cross-functional team using Agile practices, and review colleagues' code.",
      "Reduce redundant API calls and build reusable front-end components used across modules.",
    ],
  },
  {
    summary:
      "Full development cycle on web and mobile products, from first design through to deployment.",
    imgPath: "/images/exp2.png",
    logoPath: "/images/logo2.png",
    title: "Software Engineer — Claw-Dev",
    date: "July 2024 — March 2025",
    responsibilities: [
      "Built web and mobile applications with ASP.NET Core and React, owning each from design to deployment.",
      "Integrated REST APIs and refactored code paths that were causing slow or unreliable screens.",
      "Shipped features against deadlines in a small team with no dedicated QA.",
    ],
  },
  {
    summary:
      "A booking and payment site for a luxury car gallery, delivered solo as a freelance engagement.",
    imgPath: "/images/exp3.png",
    logoPath: "/images/logo3.png",
    title: "Freelance Web Developer — S Line Edition",
    date: "January 2024 — April 2024",
    responsibilities: [
      "Built a responsive React site for a luxury car gallery, including booking and payment flows.",
      "Designed an admin panel for staff to manage vehicles, rentals and customer records.",
      "Tuned loading and layout for mobile, where most of the traffic came from.",
    ],
  },
];

const expLogos = [
  { name: "logo1", imgPath: "/images/logo1.png" },
  { name: "logo2", imgPath: "/images/logo2.png" },
  { name: "logo3", imgPath: "/images/logo3.png" },
];

// Replaces the template's six fabricated testimonials.
// Every line below is a fact about code that exists in a public repository.
const results = [
  {
    project: "SportyZone",
    repo: "https://github.com/BILAL0SAAD/sports-app-backend",
    facts: [
      "28 route modules and 30 database models",
      "Stripe payments, scheduled jobs and Redis caching",
      "Jest test suite plus Artillery load testing",
    ],
  },
  {
    project: "School Management API",
    repo: "https://github.com/BILAL0SAAD/school-management-api",
    facts: [
      ".NET 9, layered Core / Data / Services / WebAPI",
      "Custom permission attribute enforced as an action filter",
      "EF Core migrations and SignalR for live updates",
    ],
  },
  {
    project: "Movie Explorer",
    repo: "https://github.com/BILAL0SAAD/movie-explorer",
    facts: [
      "Angular 20 standalone components, lazily routed",
      "Largest route chunk kept to 47 kB",
      "Firebase auth with a guest browsing mode",
    ],
  },
  {
    project: "Wedding Halls",
    repo: "https://github.com/BILAL0SAAD/wedding-halls-app",
    facts: [
      "Expo and React Native with typed routes",
      "Full Arabic and English with right-to-left layout",
      "Offline-persisted state via Zustand and AsyncStorage",
    ],
  },
];


// The full stack, grouped. The three 3D cards above are highlights only —
// .NET and Angular are the day job and were missing from the page entirely.
const stackGroups = [
  {
    group: "Backend",
    items: ["ASP.NET Core", ".NET 9", "C#", "Node.js", "Express", "REST APIs", "SignalR"],
  },
  {
    group: "Frontend",
    items: ["Angular", "React", "TypeScript", "JavaScript", "Tailwind", "RxJS"],
  },
  {
    group: "Mobile",
    items: ["React Native", "Expo", "Expo Router", "NativeWind"],
  },
  {
    group: "Data",
    items: ["SQL Server", "PostgreSQL", "MySQL", "EF Core", "Sequelize", "Redis", "Firestore"],
  },
  {
    group: "Tools & services",
    items: ["Git", "Docker", "Stripe", "Firebase", "Supabase", "Jest", "Agile"],
  },
];

const socialImgs = [
  {
    name: "GitHub",
    imgPath: "/images/logos/git.svg",
    url: "https://github.com/BILAL0SAAD",
  },
  {
    name: "LinkedIn",
    imgPath: "/images/linkedin.png",
    url: "https://www.linkedin.com/in/belal-saad-9455a7321/",
  },
];

export {
  words,
  abilities,
  counterItems,
  expCards,
  expLogos,
  results,
  socialImgs,
  stackGroups,
  techStackIcons,
  techStackImgs,
  navLinks,
};
