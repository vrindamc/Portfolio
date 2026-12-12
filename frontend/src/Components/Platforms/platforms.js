import styles from "./Platforms.module.css";
import { socialLinks } from "../../data/platforms";

export default function Platform() {
  return (
    <section className={styles.platform}>
      <div className={styles.container}>
        <div className={styles.platformHeading}>
          <div className={styles.heading}>
            <span className={styles.title}>FIND ME ONLINE</span>

            <h2 className={styles.headLine}>Code, writing, and updates.</h2>
          </div>

          <div className={styles.paragraph}>
            <p>
              Follow my work, read what I’m learning, or connect with me on the
              platform that works for you.
            </p>
          </div>
        </div>

        <div className={styles.medias}>
          {socialLinks.map((item) => (
            <a
              key={item.id}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.mediaCard}
            >
              <span className={styles.mediaIcon}>{item.icon}</span>

              <div className={styles.mediaContent}>
                <h3>{item.name}</h3>

                <p>{item.description}</p>

                <small>{item.domain}</small>
              </div>

              <span className={styles.mediaArrow}>↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
