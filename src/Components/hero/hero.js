import styles from "./hero.module.css";
import { hero } from "../../data/hero";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.homeContainer}>
        {/* Availability */}
        <div className={styles.availability}>
          <span className={styles.availabilityIndicator}></span>
          {hero.isAvailable
            ? hero.availability.available
            : hero.availability.working}
        </div>

        {/* Heading and Description */}
        <div className={styles.headCard}>
          <h1>
            <span>{hero.heading[0]}</span>

            <span>
              {hero.heading[1]}{" "}
              <span className={styles.highlight}>{hero.heading[2]}</span>
            </span>

            <span className={styles.highlight}>{hero.heading[3]}</span>
          </h1>

          <p>{hero.description}</p>
        </div>

        {/* Buttons */}
        <div className={styles.homeButtons}>
          <button className={styles.primaryButton}>
            {hero.buttons.primary} →
          </button>

          <button className={styles.secondaryButton}>
            {hero.buttons.secondary}
          </button>
        </div>

        {/* Details */}
        <div className={styles.homeDetails}>
          {hero.details.map((item, index) => (
            <span key={index}>{item}</span>
          ))}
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
