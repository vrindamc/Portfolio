import styles from "./Projects.module.css";

export default async function Projects() {
  let projects = [];

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/projects`,
      {
        cache: "no-store",
      },
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch projects: ${response.status}`);
    }

    const data = await response.json();

    // Supports both array and { data: [...] } responses
    projects = Array.isArray(data)
      ? data
      : Array.isArray(data.data)
        ? data.data
        : [];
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
            A few products where I helped turn complex challenges into simple,
            dependable experiences.
          </p>
        </div>

        <div className={styles.projectCards}>
          {projects.map((project, index) => (
            <article
              className={`${styles.projectCard} ${
                styles[`card${(index % 3) + 1}`] || ""
              }`}
              key={project._id || project.number || index}
            >
              <div className={styles.projectNumber}>
                {String(project.number ?? index + 1).padStart(2, "0")}
              </div>

              <div className={styles.logoIcon}>{"</>"}</div>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className={styles.technologies}>
                {Array.isArray(project.technologies) &&
                  project.technologies.map((technology) => (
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
