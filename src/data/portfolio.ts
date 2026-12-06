export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  layout: "full" | "asymmetric" | "spatial";
  thumbnail: string;
  description: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  githubUrl: string;
  note?: string;
  accentLabel: string;
  visualTheme: "obsidian" | "cobalt" | "amber" | "crimson" | "emerald";
  previewMeta: {
    domain: string;
    status: string;
    architecture: string;
    metrics: { label: string; value: string }[];
  };
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  category: string;
  summary: string;
  responsibilities: string[];
  skills: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  code: string;
  description: string;
  items: string[];
}

export interface AchievementItem {
  title: string;
  issuer: string;
  type: "Competition" | "Hackathon" | "Credential";
  detail: string;
}

export const PERSONAL_INFO = {
  name: "Keshav Garg",
  firstName: "Keshav",
  lastName: "Garg",
  monogram: "KG",
  role: "Frontend Developer",
  headline:
    "Frontend Developer | React.js | JavaScript | Tailwind CSS | CSE-AIML @ MAIT '29 | Competitive Programmer",
  shortHeadline: "Frontend Developer & Interactive Web Engineer",
  availability: "Open to Frontend & Web Development Internships",
  location: "New Delhi, India",
  college: "Maharaja Agrasen Institute of Technology (MAIT), Delhi",
  degree: "B.Tech in Computer Science & Engineering (AI & ML)",
  batch: "2025–2029",
  year: "Second Year",
  email: "keshavgarg521@gmail.com",
  photo: "/images/keshav-garg.jpg",
  photoCutout: "/images/keshav-garg.png",
  bio: [
    "I am a second-year Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at Maharaja Agrasen Institute of Technology, Delhi.",
    "As a frontend developer, I focus on building responsive, interactive, and user-friendly web applications using JavaScript, React.js, Tailwind CSS, GSAP, and Framer Motion—turning complex ideas into crisp, practical digital interfaces.",
    "Alongside web engineering, I actively practice Data Structures, Algorithms, and competitive programming, sharpening my algorithmic thinking and software fundamentals. Beyond code, I serve as Technical Head of Mindflare (MAIT's Algorithm Society) and contribute to placement coordination with the Career Development Cell (CDC).",
  ],
  objective:
    "Seeking a Frontend Development Internship to build real-world React.js and JavaScript products, collaborate with experienced engineers, and craft fast, accessible, product-focused user interfaces.",
  links: {
    linkedin: "https://www.linkedin.com/in/keshav-garg-169399365/",
    github: "https://github.com/keshavgarg521-bit",
    codolio: "https://codolio.com/profile/keshavgarg@52",
    leetcode: "https://leetcode.com/u/keshavgarg521/",
    codechef: "https://www.codechef.com/users/keshavgarg521",
    codeforces: "https://codeforces.com/profile/keshavgarg521",
  },
} as const;

export const NAV_ITEMS = [
  { label: "About", href: "#about", index: "01" },
  { label: "Work", href: "#projects", index: "02" },
  { label: "Skills", href: "#skills", index: "03" },
  { label: "Experience", href: "#experience", index: "04" },
  { label: "CP & Proof", href: "#competitive", index: "05" },
  { label: "Contact", href: "#contact", index: "06" },
] as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "frontend",
    code: "SYS // 01",
    title: "Frontend Architecture",
    description:
      "Component-driven interfaces, responsive layouts, and motion choreography.",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Tailwind CSS",
      "GSAP",
      "Framer Motion",
      "Responsive Web Design",
    ],
  },
  {
    id: "languages",
    code: "SYS // 02",
    title: "Programming Languages",
    description:
      "Multi-paradigm fluency across systems, scripting, and competitive coding.",
    items: ["JavaScript", "C++", "Python", "Java", "C"],
  },
  {
    id: "backend",
    code: "SYS // 03",
    title: "Backend & API Exposure",
    description:
      "Full-stack integration with lightweight servers, numerical APIs, and REST workflows.",
    items: ["Node.js", "Flask", "REST API Integration"],
  },
  {
    id: "tools",
    code: "SYS // 04",
    title: "Developer Tooling",
    description:
      "Modern build pipelines, version control, containers, and cloud deployment.",
    items: ["Git", "GitHub", "Vite", "Vercel", "VS Code", "Docker", "Replit"],
  },
  {
    id: "cs-core",
    code: "SYS // 05",
    title: "Core Computer Science",
    description:
      "Algorithmic rigor powering problem solving and clean engineering decisions.",
    items: [
      "Data Structures & Algorithms",
      "Competitive Programming",
      "Object-Oriented Programming",
      "Problem Solving",
      "DBMS Fundamentals",
    ],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "samsung-s24-ultra",
    index: "01",
    title: "Galaxy S24 Ultra Concept",
    subtitle: "Editorial Flagship Product Experience",
    category: "Frontend Development",
    layout: "full",
    thumbnail: "/images/projects/samsung-s24-ultra.png",
    description:
      "An interactive, product-inspired landing page crafted around the Samsung Galaxy S24 Ultra. Built to explore scroll choreography, responsive hardware storytelling, and fluid micro-interactions using React, Tailwind CSS, GSAP, and Framer Motion.",
    highlights: [
      "Choreographed GSAP & Framer Motion product transitions",
      "Responsive hardware showcase sections across viewports",
      "Modern Vite + React component architecture",
    ],
    stack: ["React.js", "Tailwind CSS", "Vite", "GSAP", "Framer Motion"],
    liveUrl: "https://samsung-premium-landing-page.vercel.app/",
    githubUrl: "https://github.com/keshavgarg521-bit/samsung-premium-landing-page",
    note: "Independent concept project — not an official Samsung website.",
    accentLabel: "MOTION SHOWCASE",
    visualTheme: "obsidian",
    previewMeta: {
      domain: "samsung-premium-landing-page.vercel.app",
      status: "LIVE // VERCEL",
      architecture: "React + GSAP + Framer Motion",
      metrics: [
        { label: "RENDER ENGINE", value: "Vite + React" },
        { label: "MOTION", value: "GSAP + FM" },
        { label: "CATEGORY", value: "Concept UI" },
      ],
    },
  },
  {
    id: "aquasense",
    index: "02",
    title: "AquaSense Simulator",
    subtitle: "Water Management & Tank Overflow Engine",
    category: "Computational Web App",
    layout: "asymmetric",
    thumbnail: "/images/projects/aquasense.png",
    description:
      "A computational web simulator engineered to compute tank filling levels and prevent overflow across cylindrical, conical, and cuboidal tank geometries using the Newton-Raphson numerical method, complete with threshold alerts, motor shutoff logic, and downloadable reports.",
    highlights: [
      "Newton-Raphson numerical solver for 3 tank geometries",
      "Visual water-level simulation with threshold alerts & shutoff workflow",
      "Flask API endpoints (solve_tank, build_report) with downloadable reports",
    ],
    stack: ["Python", "Flask", "JavaScript", "Newton-Raphson Method", "Vercel"],
    githubUrl: "https://github.com/keshavgarg521-bit/aquasense-water-management",
    accentLabel: "NUMERICAL SOLVER",
    visualTheme: "cobalt",
    previewMeta: {
      domain: "github.com/keshavgarg521-bit/aquasense",
      status: "API // FLASK + JS",
      architecture: "solve_tank • build_report",
      metrics: [
        { label: "GEOMETRIES", value: "3 Tank Shapes" },
        { label: "METHOD", value: "Newton-Raphson" },
        { label: "OUTPUT", value: "PDF / Report" },
      ],
    },
  },
  {
    id: "sih-voice-assistant",
    index: "03",
    title: "SIH Voice Assistant",
    subtitle: "Skilling Outcomes Conversational Interface",
    category: "Hackathon / Voice App",
    layout: "spatial",
    thumbnail: "/images/projects/sih-voice-assistant.png",
    description:
      "A voice-first web application built for a Smart India Hackathon project, enabling learners and users to interact naturally with a skilling-outcomes solution through a clean, accessible React interface.",
    highlights: [
      "Voice-driven user interaction flow for skilling outcomes",
      "Structured multi-view navigation with React Router",
      "Built under rapid hackathon constraints and deployed live",
    ],
    stack: ["React.js", "Tailwind CSS", "Vite", "React Router", "Lucide React"],
    liveUrl: "https://sih-project-zeta-one.vercel.app/",
    githubUrl: "https://github.com/keshavgarg521-bit/SIH-2026-Project",
    accentLabel: "HACKATHON BUILD",
    visualTheme: "amber",
    previewMeta: {
      domain: "sih-project-zeta-one.vercel.app",
      status: "LIVE // SIH BUILD",
      architecture: "React + Voice Interface",
      metrics: [
        { label: "INTERACTION", value: "Voice First" },
        { label: "ROUTING", value: "React Router" },
        { label: "DOMAIN", value: "Skilling Outcomes" },
      ],
    },
  },
  {
    id: "cyber-security-game",
    index: "04",
    title: "Cyber Fraud Awareness Game",
    subtitle: "Gamified Digital Safety for Rural Users",
    category: "Web / Cybersecurity",
    layout: "asymmetric",
    thumbnail: "/images/projects/cyber-security-game.png",
    description:
      "An interactive educational web game built to spread practical awareness about cyber fraud—particularly aimed at rural users—using scenario-based gameplay to turn digital safety concepts into intuitive lessons.",
    highlights: [
      "Scenario-driven game-based learning for cyber fraud prevention",
      "Lightweight HTML5 + JavaScript frontend backed by Express server",
      "Accessible interaction design focused on clarity and comprehension",
    ],
    stack: ["HTML5", "JavaScript", "Node.js", "Express", "Vercel"],
    liveUrl: "https://cyber-secuirity-game.vercel.app/",
    githubUrl: "https://github.com/keshavgarg521-bit/cyber-secuirity-game",
    accentLabel: "SOCIAL IMPACT",
    visualTheme: "emerald",
    previewMeta: {
      domain: "cyber-secuirity-game.vercel.app",
      status: "LIVE // EDUCATIONAL",
      architecture: "HTML5 + JS + Express",
      metrics: [
        { label: "AUDIENCE", value: "Rural Literacy" },
        { label: "FORMAT", value: "Game Scenarios" },
        { label: "SERVER", value: "Node / Express" },
      ],
    },
  },
  {
    id: "notes-saver",
    index: "05",
    title: "Notes Saver Studio",
    subtitle: "Structured Client-Side Knowledge Capture",
    category: "Frontend Development",
    layout: "spatial",
    thumbnail: "/images/projects/notes-saver.png",
    description:
      "A clean notes and paste management application engineered with React.js, Redux Toolkit, and Tailwind CSS to master centralized state architecture, routing, and responsive UI workflows.",
    highlights: [
      "Predictable note state management with Redux Toolkit",
      "Multi-view note creation, editing, and filtering via React Router",
      "Responsive Tailwind CSS layout with toast feedback",
    ],
    stack: ["React.js", "Tailwind CSS", "Redux Toolkit", "React Router", "Vite"],
    liveUrl: "https://first-react-and-tailwind-project.vercel.app/",
    githubUrl:
      "https://github.com/keshavgarg521-bit/First-React-and-Tailwind-Project",
    accentLabel: "STATE ARCHITECTURE",
    visualTheme: "crimson",
    previewMeta: {
      domain: "first-react-and-tailwind-project.vercel.app",
      status: "LIVE // REACT APP",
      architecture: "React + Redux Toolkit",
      metrics: [
        { label: "STATE", value: "Redux Toolkit" },
        { label: "STYLING", value: "Tailwind CSS" },
        { label: "FEEDBACK", value: "Toast Alerts" },
      ],
    },
  },
  {
    id: "bloodconnect",
    index: "06",
    title: "BloodConnect",
    subtitle: "Real-Time Blood Donation & Emergency Network",
    category: "Hackathon / Emergency Platform",
    layout: "full",
    thumbnail: "/images/projects/bloodconnect.png",
    description:
      "Collaborative web platform built during a hackathon to connect blood donors, patients, hospitals, and donation camps through fast, location-aware emergency response workflows.",
    highlights: [
      "Real-time donor, hospital stock, and emergency SOS matching",
      "Accessible multi-role workflow built rapidly in hackathon sprint",
      "Live responsive web interface deployed on Vercel",
    ],
    stack: ["HTML5", "CSS3", "JavaScript", "Node.js"],
    liveUrl: "https://blood-connect-nu-three.vercel.app/",
    githubUrl: "https://github.com/keshavgarg521-bit/BloodConnect",
    accentLabel: "HACKATHON BUILD",
    visualTheme: "crimson",
    previewMeta: {
      domain: "blood-connect-nu-three.vercel.app",
      status: "LIVE // HACKATHON",
      architecture: "HTML5 + JS + Node.js",
      metrics: [
        { label: "FLOW", value: "Emergency SOS" },
        { label: "NETWORK", value: "Donor & Hospital" },
        { label: "DEPLOY", value: "Vercel" },
      ],
    },
  },
  {
    id: "contextbell",
    index: "07",
    title: "ContextBell",
    subtitle: "AI-Assisted Study Clarity Companion",
    category: "Hackathon / Study Companion",
    layout: "asymmetric",
    thumbnail: "/images/projects/contextbell.png",
    description:
      "TypeScript and React hackathon project engineered to pinpoint and resolve specific conceptual confusion points during deep reading and study sessions.",
    highlights: [
      "Pinpoints exact conceptual blockers in study sessions",
      "Type-safe React + TypeScript architecture with Framer Motion",
      "Clean distraction-free study interface",
    ],
    stack: ["TypeScript", "React.js", "Tailwind CSS", "Framer Motion"],
    liveUrl: "https://context-bell-study-ai.lovable.app/",
    githubUrl: "https://github.com/keshavgarg521-bit/context-bell",
    accentLabel: "HACKATHON BUILD",
    visualTheme: "obsidian",
    previewMeta: {
      domain: "context-bell-study-ai.lovable.app",
      status: "LIVE // STUDY AI",
      architecture: "TypeScript + React + Motion",
      metrics: [
        { label: "TYPE SAFETY", value: "TypeScript" },
        { label: "MOTION", value: "Framer Motion" },
        { label: "FOCUS", value: "Concept Clarity" },
      ],
    },
  },
  {
    id: "js-task-manager",
    index: "08",
    title: "JS Task Manager",
    subtitle: "Vanilla JavaScript DOM & State Fundamentals",
    category: "Frontend Fundamentals",
    layout: "spatial",
    thumbnail: "/images/projects/js-task-manager.png",
    description:
      "Minimal vanilla JavaScript task management application built to refine DOM orchestration, client-side state persistence, and clean responsive CSS fundamentals.",
    highlights: [
      "Zero-framework DOM manipulation and event delegation",
      "Persistent client-side task storage and instant filtering",
      "Clean, responsive CSS layout deployed on Vercel",
    ],
    stack: ["HTML5", "CSS3", "JavaScript"],
    liveUrl: "https://mini-javascript-project-to-do-list.vercel.app/",
    githubUrl:
      "https://github.com/keshavgarg521-bit/Mini-javascript-project-To-Do-List_App",
    accentLabel: "CORE FUNDAMENTALS",
    visualTheme: "obsidian",
    previewMeta: {
      domain: "mini-javascript-project-to-do-list.vercel.app",
      status: "LIVE // VANILLA JS",
      architecture: "HTML5 + CSS3 + ES6",
      metrics: [
        { label: "ENGINE", value: "Vanilla JS" },
        { label: "STORAGE", value: "LocalStorage" },
        { label: "FOCUS", value: "DOM Craft" },
      ],
    },
  },
];

export const MORE_PROJECTS = [
  {
    title: "BloodConnect",
    category: "Hackathon / Emergency Platform",
    description:
      "Collaborative web platform built during a hackathon to connect blood donors, recipients, hospitals, and blood banks with faster emergency workflows.",
    stack: ["HTML5", "CSS3", "JavaScript", "Node.js"],
    liveUrl: "https://blood-connect-nu-three.vercel.app/",
    githubUrl: "https://github.com/keshavgarg521-bit/BloodConnect",
  },
  {
    title: "ContextBell",
    category: "Hackathon / Study Companion",
    description:
      "TypeScript and React hackathon project focused on pinpointing and clearing specific conceptual confusion points during study sessions.",
    stack: ["TypeScript", "React.js", "Tailwind CSS", "Framer Motion"],
    liveUrl: "https://context-bell-study-ai.lovable.app/",
    githubUrl: "https://github.com/keshavgarg521-bit/context-bell",
  },
  {
    title: "JS Task Manager",
    category: "Frontend Fundamentals",
    description:
      "Minimal vanilla JavaScript task management application built to refine DOM orchestration, state persistence, and responsive CSS fundamentals.",
    stack: ["HTML5", "CSS3", "JavaScript"],
    liveUrl: "https://mini-javascript-project-to-do-list.vercel.app/",
    githubUrl:
      "https://github.com/keshavgarg521-bit/Mini-javascript-project-To-Do-List_App",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "cdc-mait",
    organization: "Career Development Cell (CDC), MAIT",
    role: "Placement Coordinator / CDC Team Member",
    period: "Active Leadership",
    category: "Corporate Outreach & Placement Operations",
    summary:
      "Supporting campus recruitment operations by bridging corporate HR teams, students, and college placement authorities through structured outreach and drive coordination.",
    responsibilities: [
      "Conduct professional outreach to HR representatives and hiring teams to explore campus recruitment drives.",
      "Coordinate recruitment schedules, visit logistics, and candidate communication between companies and college authorities.",
      "Assist with interview coordination, eligibility communication, and discussions around hiring requirements.",
    ],
    skills: [
      "Corporate Outreach",
      "Stakeholder Management",
      "Professional Communication",
      "Negotiation",
    ],
  },
  {
    id: "mindflare-mait",
    organization: "Mindflare – MAIT Algorithm Society",
    role: "Technical Head",
    period: "Technical Leadership",
    category: "DSA, Mentorship & Contest Engineering",
    summary:
      "Leading technical initiatives for MAIT's algorithm and competitive programming society—building a consistent problem-solving culture across student cohorts.",
    responsibilities: [
      "Guide and mentor students across skill levels in Data Structures, Algorithms, and problem-solving patterns.",
      "Organize programming contests on Codeforces and Polygon, including problem preparation, difficulty calibration, and test case review.",
      "Coordinate with fellow mentors to maintain an active, collaborative engineering learning community.",
    ],
    skills: [
      "Technical Leadership",
      "DSA Mentorship",
      "Codeforces & Polygon",
      "Contest Curation",
    ],
  },
  {
    id: "trysts-iitd",
    organization: "TRYSTS 2026 – IIT Delhi",
    role: "Campus Ambassador",
    period: "2026",
    category: "Outreach & Student Engagement",
    summary:
      "Represented IIT Delhi's technical festival at the campus level, driving student participation, event awareness, and peer networking.",
    responsibilities: [
      "Promoted technical events, workshops, and festival initiatives across student communities.",
      "Executed campus-level outreach to boost engagement and cross-college participation.",
    ],
    skills: ["Outreach", "Networking", "Communication", "Event Promotion"],
  },
  {
    id: "gssoc-2026",
    organization: "GirlScript Summer of Code (GSSoC) 2026",
    role: "Open Track Contributor",
    period: "2026",
    category: "Open Source Exploration",
    summary:
      "Participated in the open-source program to explore collaborative Git workflows, issue triage, and community-driven software practices.",
    responsibilities: [
      "Engaged with open-source repository structures, pull-request etiquette, and collaborative workflows (early-stage contributions).",
    ],
    skills: ["Git Workflows", "Open Source Collaboration"],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: "10+ Hackathons Participated (3× Finalist)",
    issuer: "EGG Adobe University • Decode SIH • DIH 2026 • Hack The Den 2026",
    type: "Hackathon",
    detail:
      "Built rapid full-stack and frontend prototypes under strict deadlines across 10+ hackathons, reaching finalist stages in 3 competitions.",
  },
  {
    title: "ICPC Contest Participant (5 Problems Solved)",
    issuer: "ICPC — Team with Amirut & Aysh",
    type: "Competition",
    detail:
      "Competed in the ICPC contest alongside teammates Amirut and Aysh, solving 5 algorithmic problems in contest conditions.",
  },
  {
    title: "Hack The Den 2026 — Participant",
    issuer: "Coders Den × IEEE IPEC Student Branch",
    type: "Credential",
    detail: "Verified hackathon participation credential indexed on LinkedIn.",
  },
  {
    title: "Campus Ambassador — TRYSTS 2026",
    issuer: "IIT Delhi",
    type: "Credential",
    detail: "Official Campus Ambassador credential for TRYSTS 2026.",
  },
  {
    title: "WIEgnite Hackathon & AI AD-VANTAGE",
    issuer: "IEEE IGDTUW • IEEE MAIT",
    type: "Credential",
    detail:
      "Certificates of Participation across inter-college engineering and AI competitions.",
  },
  {
    title: "DSA Contest & The Valuation Station",
    issuer: "Google Developer Groups MAIT • NSS MAIT",
    type: "Credential",
    detail:
      "Active participation in campus DSA contests and analytical case competitions.",
  },
];
