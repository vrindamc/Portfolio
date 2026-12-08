import styles from "./Experience.module.css";

const experience = [
  {
    time: "May 2025 - Dec 2025",
    designation: "Talent Acquisition Consultant",
    company: "NextWave Disruptive Technologies",
    description:
      "Managed end-to-end recruitment, from candidate sourcing and screening to interview coordination and onboarding across IT, Non-IT, and BFSI domains.",
  },
  {
    time: "May 2023 - Oct 2023",
    designation: "Education Counsellor",
    company: "StudWise Study Abroad Consultancy",
    description:
      "Guided students in selecting suitable universities and courses abroad based on their academic backgrounds and career goals. Assisted with admission applications, documentation, and follow-ups to ensure a smooth overseas education journey.",
  },
];

const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    year: "2022 - 2024",
    institution: "Indira Gandhi National Open University (IGNOU)",
    place: "New Delhi",
    description:
      "Completed postgraduate studies in computer applications, focusing on software development and computer science.",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    year: "2019 - 2022",
    institution: "Calicut University",
    place: "Malappuram",
    description:
      "Studied computer applications, programming fundamentals and database management.",
  },
];

export default function Experience() {
  return (
    <section className={styles.experience}>
      <div className={styles.container}>
        {/* Experience Section */}

        <div className={styles.experienceContainer}>
          <span className={styles.heading}>Experience</span>

          <h2 className={styles.des}>Where I've worked.</h2>

          <div className={styles.experienceList}>
            {experience.map((item, index) => (
              <article className={styles.experienceItem} key={index}>
                <span className={styles.time}>{item.time}</span>

                <h3>{item.designation}</h3>

                <p className={styles.company}>{item.company}</p>

                <p className={styles.description}>{item.description}</p>
              </article>
            ))}
          </div>
        </div>

        {/* Education Section */}

        <div className={styles.educationContainer}>
          <span className={styles.eduHeading}>Education</span>

          <h2 className={styles.eduDes}>How I learned.</h2>

          {/* Education Cards */}

          <div className={styles.educationList}>
            {education.map((item, index) => (
              <article className={styles.educationItem} key={index}>
                <div className={styles.degreeBadge}>
                  {item.degree.includes("Master") ? "MCA" : "BCA"}
                </div>

                <span className={styles.educationYear}>{item.year}</span>

                <h3>{item.degree}</h3>

                <p className={styles.place}>{item.institution}</p>

                <p className={styles.description}>{item.description}</p>

                {item.score && (
                  <span className={styles.score}>{item.score}</span>
                )}
              </article>
            ))}
          </div>

          {/* Always Learning Card */}

          <div className={styles.footerDetails}>
            <span className={styles.learning}>Always Learning</span>

            <p className={styles.lastDes}>
              Continuous study through technical writing, open-source work, and
              hands-on product development.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
