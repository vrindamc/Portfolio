import styles from "./Projects.module.css";
import { projects } from "../../data/projects";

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
