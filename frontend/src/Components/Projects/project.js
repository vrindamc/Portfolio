import styles from "./Projects.module.css";

export default async function Projects() {
  let projects = [];

  try {
    const response = await fetch("http://localhost:3001/api/v1/projects", {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Failed to fetch projects");
    }

    const data = await response.json();

    projects = Array.isArray(data) ? data : [];
  } catch (error) {
    console.error("Error fetching projects:", error);
  }

  return (
    <section id="work" className={styles.project}>
      <div className={styles.projectContainer}>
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

        <div className={styles.projectCards}>
          {projects.map((project) => (
            <article
              className={`${styles.projectCard} ${
                styles[`card${project.number}`] || ""
              }`}
              key={project._id || project.number}
            >
              <div className={styles.projectNumber}>{project.number}</div>

              <div className={styles.logoIcon}>{"</>"}</div>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className={styles.technologies}>
                {project.technologies?.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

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
