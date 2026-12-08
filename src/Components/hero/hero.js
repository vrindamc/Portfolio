import styles from "./hero.module.css";

export default function Hero() {
  const isAvailable = true;

  return (
    <section className={styles.hero}>
      <div className={styles.homeContainer}>
        {/* Availability */}
        <div className={styles.availability}>
          <span className={styles.availabilityIndicator}></span>
          {isAvailable
            ? "Available for new Opportunities"
            : "Currently Working"}
        </div>

        {/* Heading and Description */}
        <div className={styles.headCard}>
          <h1>
            <span>I build reliable</span>
            <span>
              software for <span className={styles.highlight}>real</span>
            </span>
            <span className={styles.highlight}>people</span>
          </h1>

          <p>
            Fullstack software developer focused on creating thoughtful,
            scalable products from idea to deployment.
          </p>
        </div>

        {/* Buttons */}
        <div className={styles.homeButtons}>
          <button className={styles.primaryButton}>View My Work -&gt;</button>
          <button className={styles.secondaryButton}>Get in touch</button>
        </div>

        {/* Details */}
        <div className={styles.homeDetails}>
          <span>Based in India</span>
          <span>1.5 years of experience</span>
          <span>Available Worldwide</span>
        </div>

        <div className={styles.square}>
          {/* Code Box */}
          <div className={styles.codeCard}>
            {/* Code Box Header */}
            <div className={styles.codeHeader}>
              <span className={`${styles.codeDot} ${styles.red}`}></span>
              <span className={`${styles.codeDot} ${styles.yellow}`}></span>
              <span className={`${styles.codeDot} ${styles.green}`}></span>
              <span className={styles.developerTitle}>developer.ts</span>
              <span className={styles.codeLanguage}>TS</span>
            </div>

            {/* Code Content */}
            <div className={styles.codeContent}>
              <p>
                <span className={styles.codeBlue}>const</span> developer = {"{"}
              </p>

              <p className={styles.indent}>
                name:{" "}
                <span className={styles.codeGreen}>&quot;Vrinda M C&quot;</span>
                ,
              </p>

              <p className={styles.indent}>
                role:{" "}
                <span className={styles.codeGreen}>
                  &quot;Fullstack Developer&quot;
                </span>
                ,
              </p>

              <p className={styles.indent}>focus: [</p>

              <p className={styles.indent2}>
                <span className={styles.codeGreen}>
                  &quot;Clean Architecture&quot;
                </span>
                ,
              </p>

              <p className={styles.indent2}>
                <span className={styles.codeGreen}>
                  &quot;Useful Products&quot;
                </span>
                ,
              </p>

              <p className={styles.indent2}>
                <span className={styles.codeGreen}>
                  &quot;Great Experience&quot;
                </span>
                ,
              </p>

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
