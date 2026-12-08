import styles from "./Platforms.module.css";

const socialLinks = [
  {
    id: 1,
    name: "GitHub",
    icon: "GH",
    description: "Code, experiments, and open source",
    link: "https://github.com/yourusername",
    domain: "github.com",
  },
  {
    id: 2,
    name: "LinkedIn",
    icon: "IN",
    description: "Experience and professional updates",
    link: "https://linkedin.com/in/yourusername",
    domain: "linkedin.com",
  },
  {
    id: 3,
    name: "Dev.to",
    icon: "DEV",
    description: "Development notes and tutorials",
    link: "https://dev.to/yourusername",
    domain: "dev.to",
  },
  {
    id: 4,
    name: "Medium",
    icon: "M",
    description: "Long-form product and engineering essays",
    link: "https://medium.com/@yourusername",
    domain: "medium.com",
  },
];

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
