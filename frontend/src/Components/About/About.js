import styles from "./About.module.css";
import { about } from "../../data/about";

export default async function About() {
  let stats = Object.values(about.statistics);

  try {
    const response = await fetch("http://localhost:3001/api/v1/about", {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Failed to fetch About statistics");
    }

    const data = await response.json();

    // Assuming backend returns an array
    const db = Array.isArray(data) ? data[0] : data.about;

    if (data.length > 0) {
      const db = data[data.length - 1];
      stats = [
        {
          number: db.experience + "+",
          label: "Years Experience",
        },
        {
          number: db.projects + "+",
          label: "Projects Completed",
        },
        {
          number: db.technologiesLearned + "+",
          label: "Technologies Learned",
        },
        {
          number: db.personalProjects + "+",
          label: "Personal Projects",
        },
      ];
    }
  } catch (error) {
    console.error("Error fetching About data:", error);
  }

  // PART 3: SHOW IT ON SCREEN
  return (
    <section id="about" className={styles.about}>
      <div className={styles.aboutContainer}>
        {/* Left & Right static text stays untouched */}
        <div className={styles.aboutLeft}>
          <span className={styles.label}>{about.label}</span>
          <h2 className={styles.description}>
            <span>{about.heading}</span>
          </h2>
        </div>

        <div className={styles.aboutRight}>
          <h3>{about.description}</h3>
          <div className={styles.paragraph1}>
            <p>{about.paragraph1}</p>
          </div>
          <div className={styles.paragraph1}>
            <p>{about.paragraph2}</p>
          </div>
          <a href={about.link.href} className={styles.link}>
            {about.link.text} <span>→</span>
          </a>
        </div>

        {/* Loop over 'stats' (the glass) instead of 'about.statistics' */}
        <div className={styles.cardContainer}>
          {stats.map((item, index) => (
            <div className={styles.cardDetails} key={index}>
              <strong className={styles.strongDetails}>{item.number}</strong>
              <span className={styles.details}>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
