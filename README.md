# Favour | Software Engineer Portfolio

A personal developer portfolio showcasing my experience, technical skills, and projects as a Software Engineer with 3+ years of experience building responsive, scalable, and production-ready web applications.

Built to highlight my work in frontend engineering, full-stack development, performance optimization, and creating technology-driven solutions to real-world problems.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** GSAP
- **Error Monitoring:** Sentry
- **Deployment:** Vercel

## Getting Started

Follow these steps to run the project locally.

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone <your-repository-url>
```

Navigate into the project directory:

```bash
cd <project-folder>
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customization

The portfolio content is managed centrally to make updates easier.

1. Edit `src/data/portfolio.ts` to update your profile, experience, skills, and projects.
2. Add your resume to `public/cv.pdf`.
3. Add project screenshots to `public/projects/` and reference them using paths such as `image: "/projects/project-name.png"`.
4. Add `live` and `repo` URLs to individual projects to display their live demo and source code links.

## Responsive Layout

The portfolio is designed to provide a consistent experience across different screen sizes.

- **Small screens:** Projects stack vertically, with screenshots displayed above their descriptions.
- **Medium screens (720px+):** Projects use a two-column layout with alternating content and image positions.
- **Large screens (1100px+):** Case studies scroll on the left while project screenshots remain pinned on the right.

## Error Monitoring with Sentry

The portfolio uses Sentry for application error monitoring.

### Configuration

1. Create a project at [Sentry](https://sentry.io/).
2. Copy your project's DSN.
3. Copy `.env.example` to `.env.local`.
4. Add your Sentry DSN:

```env
NEXT_PUBLIC_SENTRY_DSN=your_sentry_dsn
```

For source map uploads during deployment, configure the following environment variables in your hosting provider:

```env
SENTRY_ORG=your_sentry_org
SENTRY_PROJECT=your_sentry_project
SENTRY_AUTH_TOKEN=your_sentry_auth_token
```

Sentry monitoring is disabled when no DSN is configured.

To test error monitoring, trigger an error in a component and check your Sentry dashboard.

## Deployment

The portfolio is configured for deployment on Vercel.

1. Push your project to GitHub.
2. Import the repository into [Vercel](https://vercel.com/).
3. Configure the required environment variables.
4. Deploy your application.



## License

This project is a personal portfolio. All rights reserved.