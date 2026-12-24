import styles from "./conclusion.module.css";

export default async function Conclusion({ contacts }) {
  console.log("contact", contacts);

  return (
    <footer id="contact" className={styles.conclusion}>
      <div className={styles.container}>
        <div className={styles.heading}>
          <span>Start a conversation</span>
          <h2>Have a project in mind? Let’s build it well.</h2>
        </div>

        <a
          href={`mailto:${contacts?.contact?.email}`}
          className={styles.button}
        >
          {contacts?.contact?.email}
          <span>↗</span>
        </a>
      </div>

      <div className={styles.end}>
        <p>© 2026 Vrinda M C. All rights reserved.</p>
        <div className={styles.socialLink}>
          <a href={contacts?.socialLink?.map(item.name)}>GitHub</a>
          <a href={contacts?.socialLink?.map(item.link)}>LinkedIn</a>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
