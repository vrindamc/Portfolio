import styles from "./conclusion.module.css";
export default function conclusion() {
  return (
    <footer id="contact" className={styles.conclusion}>
      <div className={styles.container}>
        <div className={styles.heading}>
          <span>Start a conversation</span>
          <h2>Have a project in mind? Let’s build it well.</h2>
        </div>
        <a href="mailto:vrindachandran17@gmail.com" className={styles.button}>
          vrindachandran17@gmail.com
          <span>↗</span>
        </a>
      </div>

      <div className={styles.end}>
        <p>© 2026 Vrinda M C. All rights reserved.</p>
        <div className={styles.socialLink}>
          <a href="https://github.com/">GitHub</a>
          <a href="https://www.linkedin.com/">LinkedIn</a>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
