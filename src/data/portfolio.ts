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
  shortTitle?: string;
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
  role: "Web Developer",
  headline:
    "Web Developer | React.js, JavaScript, Node.js & Flask | CSE-AIML @ MAIT '29 | 720+ Problems Solved",
  shortHeadline: "Web Developer & CSE-AIML Undergraduate",
  availability: "OPEN TO WEB DEVELOPMENT INTERNSHIPS",
  location: "New Delhi, India",
  college: "Maharaja Agrasen Institute of Technology (MAIT), Delhi",
  degree: "B.Tech in Computer Science & Engineering (AI & ML)",
  batch: "2025–2029",
  year: "Second Year",
  email: "keshavgarg521@gmail.com",
  photo: "/images/keshav-garg.jpg",
  photoCutout: "/images/keshav-garg.png",
  bio: [
    "I'm a second-year CSE-AIML undergraduate at Maharaja Agrasen Institute of Technology, Delhi. I build web applications that combine clean user interfaces, reliable backend logic, and practical functionality.",
    "I work across both frontend and backend web development—using React.js, JavaScript, and Tailwind CSS for responsive interfaces alongside Node.js, Express, Python/Flask, and REST APIs. Alongside development, I actively practice DSA and competitive programming and participate in hackathons to strengthen my engineering fundamentals.",
  ],
  objective:
    "Seeking a Web Development or Software Engineering internship (frontend, full-stack, or backend) to build real-world web applications, contribute to a development team, and grow through hands-on engineering.",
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
    code: "01 // FRONTEND",
    title: "Frontend Development",
    shortTitle: "Frontend",
    description:
      "Building responsive user interfaces and component-based web applications.",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Tailwind CSS",
      "Responsive Web Design",
    ],
  },
  {
    id: "ui-animation",
    code: "02 // INTERACTION",
    title: "UI & Animation",
    shortTitle: "UI & Motion",
    description:
      "Implementing scroll-based effects and smooth UI transitions.",
    items: ["GSAP", "ScrollTrigger", "Framer Motion"],
  },
  {
    id: "languages",
    code: "03 // LANGUAGES",
    title: "Programming Languages",
    shortTitle: "Languages",
    description:
      "Core languages used across web projects, coursework, and competitive programming.",
    items: ["C++", "C", "Java", "Python", "JavaScript"],
  },
  {
    id: "backend",
    code: "04 // BACKEND",
    title: "Backend & APIs",
    shortTitle: "Backend",
    description:
      "Connecting frontend interfaces to lightweight servers and REST APIs.",
    items: ["Node.js", "Flask", "REST API Integration"],
  },
  {
    id: "tools",
    code: "05 // TOOLS",
    title: "Developer Tools",
    shortTitle: "Tools",
    description:
      "Everyday tools for version control, local builds, and deployment.",
    items: ["Git", "GitHub", "Vite", "Vercel", "VS Code", "Docker", "Replit"],
  },
  {
    id: "cs-core",
    code: "06 // FUNDAMENTALS",
    title: "Computer Science Fundamentals",
    shortTitle: "CS Core",
    description:
      "Core computer science concepts practiced through coursework and problem solving.",
    items: [
      "Data Structures & Algorithms",
      "Competitive Programming",
      "OOP",
      "DBMS Fundamentals",
      "Problem Solving",
    ],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "samsung-s24-ultra",
    index: "01",
    title: "Samsung Galaxy S24 Ultra Landing Page",
    subtitle: "Interactive Product Showcase Concept",
    category: "Frontend Development",
    layout: "full",
    thumbnail: "/images/projects/samsung-s24-ultra.png",
    description:
      "An interactive product landing page built around the Samsung Galaxy S24 Ultra to practice scroll-driven layouts and responsive UI presentation. I implemented modular product sections, responsive layouts across screen sizes, and scroll-triggered transitions using React.js, Tailwind CSS, GSAP, and Framer Motion.",
    highlights: [
      "Built responsive product showcase sections with React.js and Tailwind CSS",
      "Implemented scroll-based transitions and hover interactions using GSAP and Framer Motion",
      "Structured reusable UI components with Vite for fast local builds",
    ],
    stack: ["React.js", "Tailwind CSS", "Vite", "GSAP", "Framer Motion"],
    liveUrl: "https://samsung-premium-landing-page.vercel.app/",
    githubUrl: "https://github.com/keshavgarg521-bit/samsung-premium-landing-page",
    note: "Independent concept project — not an official Samsung website.",
    accentLabel: "FRONTEND CONCEPT",
    visualTheme: "obsidian",
    previewMeta: {
      domain: "samsung-premium-landing-page.vercel.app",
      status: "LIVE // VERCEL",
      architecture: "React + GSAP + Framer Motion",
      metrics: [
        { label: "BUILD", value: "Vite + React" },
        { label: "ANIMATION", value: "GSAP + FM" },
        { label: "TYPE", value: "Concept UI" },
      ],
    },
  },
  {
    id: "aquasense",
    index: "02",
    title: "AquaSense Simulator",
    subtitle: "Water Tank Filling & Overflow Simulator",
    category: "Computational Web App",
    layout: "asymmetric",
    thumbnail: "/images/projects/aquasense.png",
    description:
      "A web simulator that calculates tank fill levels and helps prevent overflow across cylindrical, conical, and cuboidal tanks. I implemented the JavaScript interface alongside Python and Flask API endpoints (solve_tank, build_report) using the Newton-Raphson method, threshold alerts, shutoff logic, and downloadable reports.",
    highlights: [
      "Implemented Newton-Raphson calculations across cylindrical, conical, and cuboidal tank geometries",
      "Built visual water-level simulation with threshold alerts and motor shutoff logic",
      "Connected the JavaScript frontend to Flask API endpoints (solve_tank, build_report) for report downloads",
    ],
    stack: ["Python", "Flask", "JavaScript", "Newton-Raphson Method", "Vercel"],
    githubUrl: "https://github.com/keshavgarg521-bit/aquasense-water-management",
    accentLabel: "PYTHON + JS SIMULATOR",
    visualTheme: "cobalt",
    previewMeta: {
      domain: "github.com/keshavgarg521-bit/aquasense",
      status: "API // FLASK + JS",
      architecture: "solve_tank • build_report",
      metrics: [
        { label: "GEOMETRIES", value: "3 Tank Shapes" },
        { label: "METHOD", value: "Newton-Raphson" },
        { label: "OUTPUT", value: "Report Export" },
      ],
    },
  },
  {
    id: "sih-voice-assistant",
    index: "03",
    title: "SIH Voice Assistant",
    subtitle: "Voice-First Web Interface for Skilling Outcomes",
    category: "Hackathon / Voice App",
    layout: "spatial",
    thumbnail: "/images/projects/sih-voice-assistant.png",
    description:
      "A voice-first web application built as part of a Smart India Hackathon project to help learners navigate skilling-outcomes workflows using voice interaction. I worked on the responsive React frontend, multi-view routing with React Router, and UI components styled with Tailwind CSS and Lucide icons.",
    highlights: [
      "Built a voice-first user interface in React.js and Tailwind CSS for skilling-outcomes navigation",
      "Set up multi-page views and navigation flows using React Router",
      "Collaborated during the hackathon sprint to deploy a working web prototype on Vercel",
    ],
    stack: ["React.js", "Tailwind CSS", "Vite", "React Router", "Lucide React"],
    liveUrl: "https://sih-project-zeta-one.vercel.app/",
    githubUrl: "https://github.com/keshavgarg521-bit/SIH-2026-Project",
    accentLabel: "HACKATHON PROJECT",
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
    subtitle: "Scenario-Based Digital Safety Web Game",
    category: "Web / Cybersecurity",
    layout: "asymmetric",
    thumbnail: "/images/projects/cyber-security-game.png",
    description:
      "An interactive educational web game designed to help rural and first-time internet users recognize common online scams and cyber fraud. I built scenario-based gameplay flows using HTML5 and JavaScript, paired with a lightweight Node.js and Express server deployed on Vercel.",
    highlights: [
      "Created scenario-based gameplay to explain common digital fraud patterns in simple terms",
      "Built the interactive client interface using HTML5 and vanilla JavaScript",
      "Served and deployed the application with a Node.js and Express backend on Vercel",
    ],
    stack: ["HTML5", "JavaScript", "Node.js", "Express", "Vercel"],
    liveUrl: "https://cyber-secuirity-game.vercel.app/",
    githubUrl: "https://github.com/keshavgarg521-bit/cyber-secuirity-game",
    accentLabel: "EDUCATIONAL WEB GAME",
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
    subtitle: "Client-Side Notes & Paste Manager",
    category: "Frontend Development",
    layout: "spatial",
    thumbnail: "/images/projects/notes-saver.png",
    description:
      "A client-side notes and code-snippet manager built to organize, edit, and filter saved notes in the browser. I implemented centralized state management with Redux Toolkit, client-side routing with React Router, and a responsive Tailwind CSS interface with toast notifications.",
    highlights: [
      "Implemented create, edit, delete, and search flows using Redux Toolkit state management",
      "Added multi-view navigation and note routes with React Router",
      "Built a responsive interface in React.js and Tailwind CSS with instant toast feedback",
    ],
    stack: ["React.js", "Tailwind CSS", "Redux Toolkit", "React Router", "Vite"],
    liveUrl: "https://first-react-and-tailwind-project.vercel.app/",
    githubUrl:
      "https://github.com/keshavgarg521-bit/First-React-and-Tailwind-Project",
    accentLabel: "REACT + REDUX APP",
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
    subtitle: "Blood Donor & Emergency Request Web App",
    category: "Hackathon / Emergency Platform",
    layout: "full",
    thumbnail: "/images/projects/bloodconnect.png",
    description:
      "A collaborative hackathon web platform designed to connect blood donors, patients, hospitals, and donation camps during urgent requests. Working with my hackathon team, I contributed to the frontend pages and user flows using HTML5, CSS3, JavaScript, and Node.js.",
    highlights: [
      "Contributed to frontend screens for donor lookup, hospital stock views, and emergency SOS requests",
      "Built responsive multi-role user flows using HTML5, CSS3, and JavaScript",
      "Collaborated with teammates in a hackathon sprint to deploy the prototype on Vercel",
    ],
    stack: ["HTML5", "CSS3", "JavaScript", "Node.js"],
    liveUrl: "https://blood-connect-nu-three.vercel.app/",
    githubUrl: "https://github.com/keshavgarg521-bit/BloodConnect",
    accentLabel: "TEAM HACKATHON BUILD",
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
    subtitle: "Study Session Concept-Clarity Web App",
    category: "Hackathon / Study Companion",
    layout: "asymmetric",
    thumbnail: "/images/projects/contextbell.png",
    description:
      "A hackathon web application aimed at helping students pinpoint and resolve specific points of confusion while reading or studying. Built in a hackathon setting using TypeScript, React.js, Tailwind CSS, and Framer Motion to keep the study workflow focused and easy to follow.",
    highlights: [
      "Implemented study-clarity UI views using React.js and TypeScript",
      "Styled distraction-free reading and query layouts with Tailwind CSS",
      "Added smooth UI state transitions with Framer Motion",
    ],
    stack: ["TypeScript", "React.js", "Tailwind CSS", "Framer Motion"],
    liveUrl: "https://context-bell-study-ai.lovable.app/",
    githubUrl: "https://github.com/keshavgarg521-bit/context-bell",
    accentLabel: "HACKATHON PROTOTYPE",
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
    title: "JavaScript Task Manager",
    subtitle: "Vanilla JavaScript To-Do & State App",
    category: "Frontend Fundamentals",
    layout: "spatial",
    thumbnail: "/images/projects/js-task-manager.png",
    description:
      "A lightweight task management web app built without frameworks to practice core DOM manipulation, event handling, and browser storage. I implemented task creation, completion toggles, filtering, and LocalStorage persistence using HTML5, CSS3, and vanilla JavaScript.",
    highlights: [
      "Implemented DOM updates and event delegation in plain JavaScript without external libraries",
      "Added persistent task storage with browser LocalStorage and status filtering",
      "Designed a clean, responsive layout using HTML5 and CSS3",
    ],
    stack: ["HTML5", "CSS3", "JavaScript"],
    liveUrl: "https://mini-javascript-project-to-do-list.vercel.app/",
    githubUrl:
      "https://github.com/keshavgarg521-bit/Mini-javascript-project-To-Do-List_App",
    accentLabel: "CORE JS FUNDAMENTALS",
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
      "Collaborative hackathon web platform built with a team to connect blood donors, patients, hospitals, and donation camps during urgent requests.",
    stack: ["HTML5", "CSS3", "JavaScript", "Node.js"],
    liveUrl: "https://blood-connect-nu-three.vercel.app/",
    githubUrl: "https://github.com/keshavgarg521-bit/BloodConnect",
  },
  {
    title: "ContextBell",
    category: "Hackathon / Study Companion",
    description:
      "TypeScript and React hackathon project focused on helping students pinpoint and clear specific conceptual confusion points while studying.",
    stack: ["TypeScript", "React.js", "Tailwind CSS", "Framer Motion"],
    liveUrl: "https://context-bell-study-ai.lovable.app/",
    githubUrl: "https://github.com/keshavgarg521-bit/context-bell",
  },
  {
    title: "JavaScript Task Manager",
    category: "Frontend Fundamentals",
    description:
      "Lightweight vanilla JavaScript task manager built to practice DOM manipulation, LocalStorage persistence, and responsive CSS layouts.",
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
    category: "Placement Coordination",
    summary:
      "Supporting campus placement operations by coordinating communication between HR representatives, hiring teams, and the college placement cell.",
    responsibilities: [
      "Coordinate with HR representatives regarding campus placement opportunities.",
      "Assist with placement-related communication and interview coordination.",
      "Help connect companies with the college placement team.",
    ],
    skills: [
      "HR Communication",
      "Interview Coordination",
      "Outreach",
      "Teamwork",
    ],
  },
  {
    id: "mindflare-mait",
    organization: "Mindflare — MAIT Algorithm Society",
    role: "Technical Head",
    period: "Technical Leadership",
    category: "DSA & Competitive Programming",
    summary:
      "Coordinating DSA and competitive programming initiatives for MAIT's algorithm society to help students strengthen their problem-solving skills.",
    responsibilities: [
      "Coordinate DSA and competitive programming activities.",
      "Organize coding contests and technical initiatives.",
      "Work with mentors to support students in problem-solving and programming.",
    ],
    skills: [
      "DSA Mentorship",
      "Contest Organization",
      "Competitive Programming",
      "Team Coordination",
    ],
  },
  {
    id: "trysts-iitd",
    organization: "TRYSTS 2026 — IIT Delhi",
    role: "Campus Ambassador",
    period: "2026",
    category: "Campus Outreach",
    summary:
      "Represented IIT Delhi's technical festival at the campus level, helping share event updates and encourage student participation.",
    responsibilities: [
      "Promoted technical events, workshops, and festival initiatives across student communities.",
      "Supported campus-level outreach to boost student awareness and participation.",
    ],
    skills: ["Outreach", "Communication", "Event Promotion"],
  },
  {
    id: "gssoc-2026",
    organization: "GirlScript Summer of Code 2026",
    role: "Open Track Contributor",
    period: "2026",
    category: "Open Source Participation",
    summary:
      "Participating in the Open Track of GirlScript Summer of Code 2026 to gain familiarity with open-source repositories, issue workflows, and collaborative Git practices.",
    responsibilities: [
      "Joined the Open Track cohort to explore project codebases, contribution guidelines, and standard Git/GitHub workflows.",
    ],
    skills: ["Git", "GitHub", "Open Source Workflows"],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: "15+ Hackathons Participated (3× Finalist)",
    issuer: "EGG Adobe University • Decode SIH • DIH 2026 • Hack The Den 2026",
    type: "Hackathon",
    detail:
      "Participated in 15+ hackathons—including EGG Adobe University, Decode SIH, DIH 2026, and Hack The Den 2026—reaching the finalist stage in 3 events.",
  },
  {
    title: "ICPC Contest Participant (5 Problems Solved)",
    issuer: "ICPC — Team with Amirut & Aysh",
    type: "Competition",
    detail:
      "Participated in the ICPC contest alongside teammates Amirut and Aysh, solving 5 problems during the contest.",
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
