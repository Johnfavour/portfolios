// All of your content lives here. Replace every [bracketed] placeholder.

export const profile = {
  name: "Favour",
  statement: "Solving real-world problems and building technology that moves ideas forward, one line of code at a time.",
  intro:
    "Frontend-focused Full-Stack Engineer with 3 years of experience building and shipping production web applications. Experienced in developing responsive, scalable frontend applications with React, Next.js, and TypeScript, alongside backend development using Node.js, Express, REST APIs, and PostgreSQL. I take problems from understanding requirements to building reliable solutions, with a strong focus on usability, performance, and maintainable code.",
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
    tagline: "A rider app, driver app and admin console, built front to back",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "React Hook Form", "Zod", "Zustand", "Leaflet", "Vitest", "Playwright",],
    problem: "Booking a ride usually means guessing the price, the weather and what happens next. I wanted riders to see the fare, the forecast for their pickup time and a clear route before they commit, and to follow the trip afterwards.",
    built: "A rider app, driver app and admin console. Riders book with fare, forecast and map, then follow a simulated trip. Drivers run trips and track earnings. Admins manage approvals, refunds and reports.",
    note: "There is no backend by design, so I isolated all data behind one API layer that can be swapped for a real server later. Each account's data is kept separate, trip state is driven by explicit stages so the interface only offers what is valid next, and the business logic is covered by over 200 unit tests.",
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
