import styles from "./Platforms.module.css";
import { mapAboutToPlatforms } from "../../utils/map";

export default async function Platform({ aboutData }) {
  const platforms = mapAboutToPlatforms(aboutData);

  // Step 6: Display UI
  return (
    <section className={styles.platform}>
      <div className={styles.container}>
        <div className={styles.platformHeading}>
          <div className={styles.heading}>
            <span className={styles.title}>{platforms.title}</span>

            <h2 className={styles.headLine}>{platforms.headLine}.</h2>
          </div>
          <div className={styles.paragraph}>
            <p>{platforms.paragraph}</p>
          </div>
        </div>

        <div className={styles.medias}>
          {platforms.socialLinks.map((item, index) => (
            <a
              key={item._id || item.id || index}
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
