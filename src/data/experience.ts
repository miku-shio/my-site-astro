export type SkillCategory = { label: string; value: string };

export const technicalSkills: SkillCategory[] = [
  {
    label: "Languages",
    value: "HTML, CSS / SCSS, JavaScript, TypeScript, PHP",
  },
  {
    label: "Frameworks & libraries",
    value: "Astro, React, Next.js, Vue.js, Tailwind CSS, vanilla-extract",
  },
  { label: "CMS", value: "WordPress" },
  { label: "Design", value: "Figma" },
  { label: "Development tools", value: "Git, Docker, ESLint, Prettier" },
  { label: "AI & automation", value: "Claude Code, Devin" },
];

export const certification = {
  name: "Color Certification (UC Class, Japan)",
  /** Original Japanese name, rendered with lang="ja" */
  nameJa: "色彩検定UC級",
};

export const currentlyExploring = [
  "Backend development",
  "API development",
  "Database design",
  "AWS / cloud infrastructure",
];

export type CareerEntry = {
  /** Displayed period */
  period: string;
  /** Machine-readable start / end (YYYY-MM); end omitted for "Present" */
  start: string;
  end?: string;
  title: string;
  team?: string;
  /** One to three short paragraphs */
  paragraphs: string[];
  /** Related article written about this work */
  link?: { href: string; label: string };
  technologies: string[];
};

// Reverse chronological order.
export const career: CareerEntry[] = [
  {
    period: "Nov 2023 – Present",
    start: "2023-11",
    title: "Web Development & User Experience",
    team: "SaaS Company",
    paragraphs: [
      "I develop, maintain, and improve corporate and product websites, with a focus on accessibility, usability, and maintainability. My experience includes website migration using Astro, CMS development, and website optimisation based on user behaviour and feedback.",
      "I also contribute to product UI improvements and participate in user interviews to better understand user needs. I use AI-assisted workflows to streamline development and automate repetitive tasks.",
      "I collaborate with international team members in English across different time zones.",
    ],
    link: {
      href: "https://nulab.com/ja/blog/nulab/redesign-developer-site-using-astro/",
      label: "Read my article about the Astro project (Japanese)",
    },
    technologies: [
      "HTML",
      "CSS",
      "SCSS",
      "JavaScript",
      "Astro",
      "Tailwind CSS",
      "WordPress",
      "Figma",
      "Claude Code",
      "Devin",
      "Git",
    ],
  },
  {
    period: "Apr 2020 – Jun 2023",
    start: "2020-04",
    end: "2023-06",
    title: "Web Development",
    team: "Web Design Agency",
    paragraphs: [
      "I developed responsive corporate websites, landing pages, and other websites for clients across various industries.",
      "Working closely with designers and backend developers, I translated design specifications into functional web pages. I also gained experience in API integration, CMS-driven content, and setting up development environments using Webpack and Gulp.",
    ],
    technologies: [
      "HTML",
      "CSS",
      "SCSS",
      "JavaScript",
      "Vue.js",
      "WordPress",
      "Git",
    ],
  },
];
