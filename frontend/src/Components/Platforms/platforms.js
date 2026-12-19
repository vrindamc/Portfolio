import styles from "./Platforms.module.css";
import { socialLinks as staticPlatforms } from "../../data/platforms";

export default async function Platform() {
  // Step 1: Initialize with static data
  let socialLinks = staticPlatforms || [];

  try {
    // Step 2: Fetch data from backend
    const response = await fetch("http://localhost:3001/api/v1/socialLinks", {
      cache: "no-store",
    });

    // Step 3: Check API response
    if (!response.ok) {
      throw new Error("Failed to fetch social links");
    }

    // Step 4: Convert response into JSON
    const data = await response.json();

    console.log("Platforms API Response:", data);

    // Step 5: Update social links
    socialLinks = Array.isArray(data)
      ? data
      : data.socialLink || data.socialLinks || [];
  } catch (error) {
    console.error("Error fetching social links:", error);
  }

  // Step 6: Display UI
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
          {socialLinks.map((item, index) => (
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
