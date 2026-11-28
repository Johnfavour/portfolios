// All of your content lives here. Replace every [bracketed] placeholder.

export const profile = {
  name: "Favour",
  statement: "I build products people can actually use.",
  intro:
    "Full-stack engineer, frontend-heavy. Three years shipping production web apps with React, Next.js and TypeScript. I take a problem, understand it, and build something reliable.",
  availability: "Open to remote roles",
  email: "hello@yourname.dev",
  github: "https://github.com/",
  linkedin: "https://linkedin.com/",
  cv: "/cv.pdf", // put your CV in /public/cv.pdf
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
  image?: string; // e.g. "/projects/resumify.png" (file in /public/projects)
};

export const projects: Project[] = [
  {
    name: "Ride booking platform",
    tagline: "Book and track rides in real time",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    problem: "Riders needed a fast, clear way to request a trip and see it progress without refreshing or guessing.",
    built: "The booking flow, live trip status and responsive layouts for mobile and desktop.",
    note: "Kept trip state predictable across steps so the interface always matched what the driver and rider could actually do next.",
  },
  {
    name: "Resumify",
    tagline: "AI resume builder",
    stack: ["React", "TypeScript", "AI integration"],
    problem: "Writing a strong resume from a blank page is slow and stressful.",
    built: "An editor with live preview and AI suggestions that improve wording without taking control away from the user.",
    note: "Handled slow and failed AI responses gracefully, so the editor stays usable and no work is lost.",
  },
  {
    name: "Seller dashboard with KYC",
    tagline: "E-commerce, verified sellers",
    stack: ["React", "Redux", "REST APIs"],
    problem: "Sellers had to complete identity verification before they could use selling features.",
    built: "The dashboard, document upload flow and verification status screens.",
    note: "Used Redux to hold verification state and gate features by status, with clear feedback whenever access was restricted.",
  },
  {
    name: "Waste management platform",
    tagline: "Collections and pickups",
    stack: ["React", "Node.js", "PostgreSQL"],
    problem: "[Describe the problem this platform solves and who uses it.]",
    built: "[Describe your specific contribution.]",
    note: "[Describe one interesting technical challenge and how you handled it.]",
  },
];

export const experience = [
  {
    role: "Software Engineer", company: "[Company name]", period: "[Start] – Present",
    summary: "Built and maintained frontend features for a production EDI platform, turning design specs into responsive interfaces and integrating REST APIs.",
  },
  {
    role: "Frontend Developer", company: "[Company name]", period: "[Start] – [End]",
    summary: "[One sentence on what you owned, the problem you solved and the stack you used.]",
  },
  {
    role: "[Role]", company: "[Company name]", period: "[Start] – [End]",
    summary: "[One sentence on what you owned, the problem you solved and the stack you used.]",
  },
];

export const stack = [
  { group: "Frontend", items: "React, Next.js, TypeScript" },
  { group: "Styling", items: "Tailwind CSS, Material UI" },
  { group: "State", items: "Redux, Zustand" },
  { group: "Backend", items: "Node.js, Express, REST APIs" },
  { group: "Database", items: "PostgreSQL" },
  { group: "Workflow", items: "Git, GitHub, Vercel, Sentry" },
];
