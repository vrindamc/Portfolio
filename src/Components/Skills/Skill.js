import styles from "./Skills.module.css";

const skillGroups = [
  {
    title: "Frontend",
    description: "Interfaces that feel fast, clear, and accessible.",
    tools: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Backend",
    description: "Reliable APIs and services designed to scale.",
    tools: ["Node.js", "Go", "PostgreSQL", "GraphQL"],
  },
  {
    title: "Cloud & DevOps",
    description: "Practical infrastructure with smooth delivery.",
    tools: ["AWS", "Vercel", "Docker", "CI/CD"],
  },
  {
    title: "Product & Teams",
    description: "Turning ideas into focused plans and shipped work.",
    tools: ["System design", "Product thinking", "Leadership", "Mentoring"],
  },
];

export default function Skill() {
  return (
    <section className={styles.skills}>
      <div className={styles.container}>
        <div className={styles.skillsTop}>
          <div className={styles.top}>
            <span className={styles.heading}>Skills &amp; tools</span>
            <h2 className={styles.headingDes}>
              A practical toolkit for building products.
            </h2>
          </div>
          <p className={styles.paragraph}>
            I choose tools based on the problem, the team, and what will stay
            maintainable over time.
          </p>
        </div>

        <div className={styles.skillsBottom}>
          {skillGroups.map((group, index) => (
            <article className={styles.skillsBox} key={group.title}>
              <div className={styles.skillsHeader}>
                <span className={styles.skillsNumber}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className={styles.logoIcon} aria-hidden="true">
                  {"</>"}
                </span>
              </div>
              <h3 className={styles.title}>{group.title}</h3>
              <p className={styles.description}>{group.description}</p>
              <div className={styles.tools}>
                {group.tools.map((tool) => (
                  <span className={styles.tool} key={tool}>
                    {tool}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
