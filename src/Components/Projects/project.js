import styles from "./Projects.module.css";

const projects = [
  {
    number: "1",
    title: "Portfolio Website",
    description:
      "A modern personal portfolio showcasing projects, technical skills and professional experience.",
    technologies: [
      "React",
      "Javascript",
      "CSS",
      "Next.js",
      "Node.js",
      "PostgreSQL",
    ],
    metric: "100%",
    metricLabel: "Responsive Design",
  },
  {
    number: "2",
    title: "HR Recruitment App",
    description:
      "A recruitment management platform to organize candidates, track applications and simplify hiring workflows.",
    technologies: [
      "React",
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "CSS",
    ],
    metric: "100+",
    metricLabel: "Candidate Profiles",
  },
  {
    number: "3",
    title: "Task Management App",
    description:
      "A productivity application to manage daily tasks, organize work and track progress.",
    technologies: [
      "React",
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "CSS",
    ],
    metric: "3",
    metricLabel: "Task Categories",
  },
];

export default function Projects() {
  return (
    <section className={styles.project} id="projects">
      <div className={styles.projectContainer}>
        {/* Heading */}
        <div className={styles.projectsHeading}>
          <div>
            <span className={styles.headingLabel}>SELECTED WORK</span>

            <h2>
              <span>Projects Built With</span>
              <span>Purpose</span>
            </h2>
          </div>

          <p className={styles.projectIntro}>
            <span>
              A few products where I helped turn complex challenges into
            </span>
            <span> simple, dependable experiences.</span>
          </p>
        </div>

        {/* Project Cards */}
        <div className={styles.projectCards}>
          {projects.map((project) => (
            <article
              className={`${styles.projectCard} ${styles[`card${project.number}`]}`}
              key={project.number}
            >
              <div className={styles.projectNumber}>{project.number}</div>

              <div className={styles.logoIcon}>{"</>"}</div>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              {/* Technologies */}
              <div className={styles.technologies}>
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              {/* Metrics */}
              <div className={styles.metrics}>
                <strong>{project.metric}</strong>
                <span>{project.metricLabel}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
