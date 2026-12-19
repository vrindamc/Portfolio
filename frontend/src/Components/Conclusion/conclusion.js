import styles from "./conclusion.module.css";

export default async function Conclusion() {
  let contacts = {};

  try {
    const response = await fetch("http://localhost:3001/api/v1/about", {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Failed to fetch contacts");
    }

    const data = await response.json();

    console.log("About API Response:", data);

    contacts = Array.isArray(data) ? data[0] || {} : data;
  } catch (error) {
    console.error("Error fetching contacts:", error);
  }

  // Your existing JSX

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
