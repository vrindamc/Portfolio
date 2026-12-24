export const mapAboutToHero = (aboutData) => ({
  ...aboutData,
  description:
    "Fullstack software developer focused on creating thoughtful, scalable products from idea to deployment.",
  developer: {
    fileName: "developer.ts",
    language: "TS",
    name: "Vrinda M C",
    role: "Fullstack Developer",
    focus: ["Clean Architecture", "Useful Products", "Great Experience"],
  },
  available: "Available  worldWide",
  isAvailable: aboutData?.isAvailable ?? "",
  country: "Based in India",
});

export const mapAboutToStats = (aboutData = {}) => ({
  label: "About Me",

  heading: "Engineering with a product mindset.",

  description:
    "I'm a fullstack developer who cares about the entire product, not only the code behind it.",

  paragraph1:
    "I enjoy building software that is clear, fast, and maintainable. I focus on developing my skills in frontend and backend technologies while creating practical projects.",

  paragraph2:
    "My best work happens where product thinking, design, and engineering overlap.",

  link: {
    text: "More about how I work",
    href: "#work",
  },

  statistics: [
    {
      number: aboutData.experience ?? 0,
      label: "Years Experience",
    },
    {
      number: aboutData.projects ?? 0,
      label: "Projects",
    },
    {
      number: aboutData.technologiesLearned ?? 0,
      label: "Technologies",
    },
    {
      number: aboutData.personalProjects ?? 0,
      label: "Personal Projects",
    },
  ],
});
export const mapAboutToPlatforms = (aboutData = {}) => ({
  title: "FIND ME ONLINE",

  headLine: "Code, writing, and updates.",

  paragraph:
    "Follow my work, read what I’m learning, or connect with me on the platform that works for you.",

  socialLinks: aboutData?.socialLinks || [],
});
