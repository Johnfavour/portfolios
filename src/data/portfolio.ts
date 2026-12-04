export const profile = {
  name: "Favour",
  statement:
    "Turning ideas into impactful solutions.",

  intro:
    "Hi, I'm Favour, a Software Engineer with 3+ years of experience building and shipping production-ready web applications. I specialize in frontend development with React, Next.js, and TypeScript, with experience building backend services using Node.js, Express, REST APIs, and PostgreSQL. I enjoy turning complex requirements into responsive, user-friendly applications, with a strong focus on performance, accessibility, clean architecture, and maintainable code.",

  availability: "Open to remote roles",
  email: "hello@yourname.dev",
  github: "https://github.com/Johnfavour",
  linkedin: "https://www.linkedin.com/in/favour-chukwuemeka-794249240/",
  cv: "/cv.pdf",
};

export type Project = {
  name: string;
  tagline: string;
  stack: string[];
  problem: string;
  built: string;
  note: string;
  live?: string;
  repo?: string;
  image?: string; 
};

export const projects: Project[] = [
  {
    name: "Ride booking platform",
    tagline: "A complete ride-booking platform connecting riders, drivers, and administrators",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "React Hook Form", "Zod", "Zustand",  "Leaflet", "Vitest", "Playwright",],
    problem: "Booking a ride usually means guessing the price, the weather and what happens next. I wanted riders to see the fare, the forecast for their pickup time and a clear route before they commit, and to follow the trip afterwards.",
    built: "A rider app, driver app and admin console. Riders book with fare, forecast and map, then follow a simulated trip. Drivers run trips and track earnings. Admins manage approvals, refunds and reports.",
    note: "No backend by design. All data is managed through a swappable API layer, with isolated account data, stage-based trip management, and 200+ unit tests covering business logic.",
    image: "/images/ride-booking.png",
  },
  {
    name: "Resumify",
    tagline: "AI-Powered Resume & Career Toolkit",
    stack: ["React.js", "Tailwind CSS", "Clerk", "Strapi", "Google GenAI"],
    problem: "Creating professional, ATS-friendly resumes can be time-consuming and challenging.",
    built: "An AI-powered resume platform with live previews, customizable templates, and AI-generated content suggestions.",
    note: "Implemented persistent storage, real-time editing, and resilient AI handling to prevent data loss.",
    image: "/images/resumify.png",
  },
  // {
  //   name: "Seller dashboard with KYC",
  //   tagline: "E-commerce, verified sellers",
  //   stack: ["React", "Redux", "REST APIs"],
  //   problem: "Sellers had to complete identity verification before they could use selling features.",
  //   built: "The dashboard, document upload flow and verification status screens.",
  //   note: "Used Redux to hold verification state and gate features by status, with clear feedback whenever access was restricted.",
  //   image: "/images/seller-dashboard.png",
  // },
  {
    name: "Waste Management Platform",
    tagline: "Smart Waste Collection and Pickups",
    stack: ["React", "CSS", "Express.js", "Node.js", "MongoDB"],
    problem: "Provides an organized way for users to register waste bins, submit locations, and manage waste collection requests.",
    built: "Developed the frontend and backend functionality for waste bin registration, location tracking, and waste data management.",
    note: "Handled user data submission and storage by connecting the React frontend to backend APIs and MongoDB.",
    image: "/images/waste-management.png",
  },
];

export const experience = [
  {
    role: "Frontend / Full-Stack Engineer",
    company: "Freelance",
    period: "Oct 2025 – Present",
    summary:
      "Deliver client web projects from planning to deployment, building responsive applications with Next.js, React, TypeScript, Redux, and Zustand, integrating REST APIs, and developing backend services with Node.js, Express, and PostgreSQL.",
  },
  {
    role: "Frontend Engineer",
    company: "THE OH-RES",
    period: "Dec 2025 – Mar 2026",
    summary:
      "Contributed to an Electronic Data Interchange (EDI) platform by building reusable Next.js interfaces, integrating REST APIs, developing analytical user and admin dashboards, and improving responsive experiences across devices.",
  },
  {
    role: "Frontend Engineer",
    company: "Ezrillee Solutions Limited",
    period: "Apr 2025 – Dec 2025",
    summary:
      "Led 3 junior developers in building an IT services platform with user and admin dashboards, introduced reusable component patterns and structured Git workflows, and optimized frontend performance to reduce page load times by 20–25%.",
  },
  {
    role: "Frontend Developer",
    company: "Trustscrin Ltd",
    period: "Jan 2025 – Apr 2025",
    summary:
      "Contributed to a CV Builder application by developing responsive React interfaces, refactoring legacy files exceeding 3,000 lines into maintainable modules, and improving performance through component optimization and lazy loading.",
  },
  {
    role: "Full-Stack Developer Intern",
    company: "GomyCode",
    period: "Jun 2023 – Nov 2023",
    summary:
      "Built full-stack web applications using React, Node.js, Express, and MongoDB, gaining practical experience in REST API integration, authentication, deployment, debugging, and testing.",
  },
  {
    role: "Software Engineer Intern",
    company: "ALX Africa",
    period: "Sep 2022 – Nov 2023",
    summary:
      "Completed an intensive software engineering program, building projects including Chaton App and an Airbnb clone while developing skills in frontend engineering, backend systems, Python, Node.js, Linux, and collaborative Git workflows.",
  },
];

export const stack = [
  { group: "Frontend", items: "React, Next.js, TypeScript" },
  { group: "Styling", items: "Tailwind CSS, Material UI" },
  { group: "State", items: "Redux, Zustand, " },
  { group: "Backend", items: "Node.js, Express, REST APIs" },
  { group: "Database", items: "PostgreSQL, MongoDB" },
  { group: "Workflow", items: "Git, GitHub, Vercel, Sentry" },
];
