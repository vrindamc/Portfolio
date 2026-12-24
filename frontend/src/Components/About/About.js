import styles from "./About.module.css";
import { aboutService } from "../../services/about.service";
import { mapAboutToStats } from "../../utils/map";

export default async function About() {
  const aboutData = await aboutService();
  const about = mapAboutToStats(aboutData);

  return (
    <section id="about" className={styles.about}>
      <div className={styles.aboutContainer}>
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

        <div className={styles.cardContainer}>
          {about.statistics.map((item, index) => (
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
