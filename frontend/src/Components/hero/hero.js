import styles from "./hero.module.css";
import { hero as staticHero } from "../../data/hero";

export default async function Hero() {
  let aboutData = {};

  try {
    const response = await fetch("http://localhost:3001/api/v1/about", {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Failed to fetch About data");
    }

    const data = await response.json();

    console.log("About API Response:", data);

    aboutData = Array.isArray(data) ? data[0] || {} : data;
  } catch (error) {
    console.error("Error fetching About data:", error);
  }

  // Use backend availability and retain all other frontend data.
  const heroData = {
    ...staticHero,
    isAvailable: aboutData?.hero?.isAvailable ?? staticHero.isAvailable,
  };

  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.homeContainer}>
        {/* Availability */}
        <div className={styles.availability}>
          <span
            className={`${styles.availabilityIndicator} ${
              heroData.isAvailable === true ? styles.active : styles.inActive
            }`}
          ></span>

          <span className={styles.availabilityText}>
            {heroData.isAvailable === true
              ? "Available for new Opportunities"
              : "Currently working"}
          </span>
        </div>

        {/* Heading and Description */}
        <div className={styles.headCard}>
          <h1 className={styles.heading}>
            I build reliable software for
            <span className={styles.highlight}> real people</span>
          </h1>

          <p>{heroData.description}</p>
        </div>

        {/* Buttons */}
        <div className={styles.homeButtons}>
          <a href="#work" className={styles.primaryButton}>
            View my Work
          </a>

          <a href="#contact" className={styles.secondaryButton}>
            Get in touch
          </a>
        </div>

        {/* Details */}
        <div className={styles.homeDetails}>
          <ul>
            <li className={styles.detailItem}>{heroData.country}</li>
            <li className={styles.detailItem}>{heroData.experience}</li>
            <li className={styles.detailItem}>{heroData.available}</li>
          </ul>
        </div>

        {/* Code Box */}
        <div className={styles.square}>
          <div className={styles.codeCard}>
            <div className={styles.codeHeader}>
              <span className={`${styles.codeDot} ${styles.red}`}></span>
              <span className={`${styles.codeDot} ${styles.yellow}`}></span>
              <span className={`${styles.codeDot} ${styles.green}`}></span>

              <span className={styles.developerTitle}>
                {heroData.developer.fileName}
              </span>

              <span className={styles.codeLanguage}>
                {heroData.developer.language}
              </span>
            </div>

            <div className={styles.codeContent}>
              <p>
                <span className={styles.codeBlue}>const</span> developer = {"{"}
              </p>

              <p className={styles.indent}>
                name:{" "}
                <span className={styles.codeGreen}>
                  {heroData.developer.name}
                </span>
                ,
              </p>

              <p className={styles.indent}>
                role:{" "}
                <span className={styles.codeGreen}>
                  {heroData.developer.role}
                </span>
                ,
              </p>

              <p className={styles.indent}>focus: [</p>

              {(heroData.developer.focus || []).map((item, index) => (
                <p className={styles.indent2} key={index}>
                  <span className={styles.codeGreen}>{item}</span>,
                </p>
              ))}

              <p className={styles.indent}>],</p>

              <p className={styles.indent}>
                build:{" "}
                <span className={styles.codeBlue}>
                  async (idea) =&gt; {"{"}
                </span>
              </p>

              <p className={styles.indent2}>
                <span className={styles.codeViolet}>return</span> ship(idea);
              </p>

              <p className={styles.indent}>{"}"}</p>
              <p>{"}"}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
