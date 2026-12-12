// "use client";

// import { useState } from "react";
import styles from "./hero.module.css";
import { hero } from "../../data/hero";

export default function Hero() {
  // const [isAvailable] = useState(hero.isAvailable);

  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.homeContainer}>
        {/* Availability Dropdown */}
        {/* Availability Dropdown */}
        <div className={styles.availability}>
          <span
            className={`${styles.availabilityIndicator} ${
              hero.isAvailable ? styles.active : styles.inActive
            }`}
          ></span>

          <span className={styles.availabilityText}>
            {hero.isAvailable
              ? hero.availability.available
              : hero.availability.working}
          </span>
        </div>
        {/* Heading and Description */}
        <div className={styles.headCard}>
          <h1 className={styles.heading}>
            I build reliable software of
            <span className={styles.highlight}> real people</span>
          </h1>

          <p>{hero.description}</p>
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
          <ul className={styles.homeDetails}>
            <li className={styles.detailItem}>{hero.country}</li>

            <li className={styles.detailItem}>{hero.experience}</li>
            <li className={styles.detailItem}>{hero.available}</li>
          </ul>
        </div>

        {/* Code Box */}
        <div className={styles.square}>
          <div className={styles.codeCard}>
            {/* Code Header */}
            <div className={styles.codeHeader}>
              <span className={`${styles.codeDot} ${styles.red}`}></span>
              <span className={`${styles.codeDot} ${styles.yellow}`}></span>
              <span className={`${styles.codeDot} ${styles.green}`}></span>

              <span className={styles.developerTitle}>
                {hero.developer.fileName}
              </span>

              <span className={styles.codeLanguage}>
                {hero.developer.language}
              </span>
            </div>

            {/* Code Content */}
            <div className={styles.codeContent}>
              <p>
                <span className={styles.codeBlue}>const</span> developer = {"{"}
              </p>

              <p className={styles.indent}>
                name:{" "}
                <span className={styles.codeGreen}>
                  "{hero.developer.name}"
                </span>
                ,
              </p>

              <p className={styles.indent}>
                role:{" "}
                <span className={styles.codeGreen}>
                  "{hero.developer.role}"
                </span>
                ,
              </p>

              <p className={styles.indent}>focus: [</p>

              {hero.developer.focus.map((item, index) => (
                <p className={styles.indent2} key={index}>
                  <span className={styles.codeGreen}>"{item}"</span>,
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
