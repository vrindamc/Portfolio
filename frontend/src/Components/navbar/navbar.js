import styles from "./navbar.module.css";

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.navContainer}>
        {/* Logo */}
        <div className={styles.logo}>
          <div className={styles.logoIcon}>{"</>"}</div>
          <h4>Vrinda M C</h4>
        </div>

        {/* Navigation Links */}
        <div className={styles.navLinks}>
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>

        {/* Contact Button */}

        <a href="#contact" className={styles.talkButton}>
          Let's talk →
        </a>
      </div>
    </nav>
  );
}
