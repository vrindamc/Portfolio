import styles from "./About.module.css";
import { about } from "../../data/about";

export default function About() {
  return (
    <section id="about" className={styles.about}>
      {/* About Container */}
      <div className={styles.aboutContainer}>
        {/* About Left Section */}
        <div className={styles.aboutLeft}>
          <span className={styles.label}>{about.label}</span>

          <h2 className={styles.description}>
            <span>{about.heading}</span>
          </h2>
        </div>

        {/* About Right Section */}
        <div className={styles.aboutRight}>
          <h3>{about.description}</h3>
          <div className={styles.paragraph1}>
            <h3>{about.paragraph1}</h3>
          </div>
          <div className={styles.paragraph1}>
            <h3>{about.paragraph2}</h3>
          </div>

          <a href={about.link.href} className={styles.link}>
            {about.link.text} <span>→</span>
          </a>
        </div>

        {/* Statistics Card Section */}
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
