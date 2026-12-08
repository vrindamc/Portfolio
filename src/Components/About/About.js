import styles from "./About.module.css";
export default function About() {
  return (
    // Main Section
    <section className={styles.about}>
      {/* About container */}
      <div className={styles.aboutContainer}>
        {/* About me left section */}
        <div className={styles.aboutLeft}>
          <span className={styles.label}>About Me</span>
          <h2 className={styles.description}>
            <span>Engineering with a </span>
            <span>product mindset.</span>
          </h2>
        </div>
        {/* About me right section */}
        <div className={styles.aboutRight}>
          <h3>
            I’m a fullstack developer who cares about the entire product, not
            only the code behind it.
          </h3>
          <p>
            For the past eight years, I’ve worked with startups and product
            teams to build software that is clear, fast, and maintainable. I
            enjoy shaping an API as much as refining an interface.
          </p>
          <p>
            My best work happens where product thinking, design, and engineering
            overlap.
          </p>
          <a href="#projects" className={styles.link}>
            More about how I work <span>→</span>
          </a>
        </div>
        {/* card section */}
        <div className={styles.cardContainer}>
          {/* Card details */}
          <div className={styles.cardDetails}>
            <strong className={styles.strongDetails}>1.7</strong>
            <span className={styles.details}>Years of experience</span>
          </div>
          <div className={styles.cardDetails}>
            <strong className={styles.strongDetails}>3+</strong>
            <span className={styles.details}>Projects completed</span>
          </div>
          <div className={styles.cardDetails}>
            <strong className={styles.strongDetails}>6+</strong>
            <span className={styles.details}>Technologies learned</span>
          </div>
          <div className={styles.cardDetails}>
            <strong className={styles.strongDetails}>3</strong>
            <span className={styles.details}>Personal projects</span>
          </div>
        </div>
      </div>
    </section>
  );
}
