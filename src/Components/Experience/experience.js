import styles from "./Experience.module.css";
import { experience } from "../../data/experience";
import { education } from "../../data/experience";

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
                <span
                  className={styles.time}
                >{`${item.startTime} - ${item.endTime || "Present"}`}</span>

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
                  {item.qualification.includes("Master") ? "MCA" : "BCA"}
                </div>

                <span className={styles.educationYear}>
                  {`${item.startTime} - ${item.endTime || "Present"}`}
                </span>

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
