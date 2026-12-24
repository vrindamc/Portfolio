import styles from "./Experience.module.css";
import { experience as staticExperience } from "../../data/experience";
import { education as staticEducation } from "../../data/education";

export default async function Experience() {
  // PART 1: Initialize with static data
  let experience = staticExperience || [];
  let education = staticEducation || [];

  try {
    // PART 2: Fetch both APIs simultaneously
    const [experienceResponse, educationResponse] = await Promise.all([
      fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/experience`, {
        cache: "no-store",
      }),
      fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/education`, {
        cache: "no-store",
      }),
    ]);

    // PART 3: Get Experience data
    if (experienceResponse.ok) {
      const data = await experienceResponse.json();

      experience = Array.isArray(data)
        ? data
        : data.experiences || data.experience || [];
    } else {
      console.error("Experience API failed:", experienceResponse.status);
    }

    // PART 4: Get Education data
    if (educationResponse.ok) {
      const data = await educationResponse.json();

      education = Array.isArray(data)
        ? data
        : data.educations || data.education || [];
    } else {
      console.error("Education API failed:", educationResponse.status);
    }
  } catch (error) {
    console.error("Error fetching Experience/Education:", error);
  }

  return (
    <section className={styles.experience}>
      <div className={styles.container}>
        {/* EXPERIENCE SECTION */}

        <div className={styles.experienceContainer}>
          <span className={styles.heading}>Experience</span>

          <h2 className={styles.des}>Where I've worked.</h2>

          <div className={styles.experienceList}>
            {experience.map((item, index) => (
              <article
                className={styles.experienceItem}
                key={item._id || index}
              >
                <span className={styles.time}>
                  {`${item.startTime} - ${item.endTime || "Present"}`}
                </span>

                <h3>{item.designation}</h3>

                <p className={styles.company}>{item.company}</p>

                <p className={styles.description}>{item.description}</p>
              </article>
            ))}
          </div>
        </div>

        {/* EDUCATION SECTION */}

        <div className={styles.educationContainer}>
          <span className={styles.eduHeading}>Education</span>

          <h2 className={styles.eduDes}>How I learned.</h2>

          <div className={styles.educationList}>
            {education.map((item, index) => {
              // PART 5: Identify qualification badge
              const qualification = (item.qualification || "").toLowerCase();

              let badge = "Education";

              if (
                qualification.includes("master") ||
                qualification.includes("mca")
              ) {
                badge = "MCA";
              } else if (
                qualification.includes("bachelor") ||
                qualification.includes("bca")
              ) {
                badge = "BCA";
              } else if (
                qualification.includes("12th") ||
                qualification.includes("higher secondary")
              ) {
                badge = "12th";
              }

              return (
                <article
                  className={styles.educationItem}
                  key={item._id || index}
                >
                  <div className={styles.degreeBadge}>{badge}</div>

                  <span className={styles.educationYear}>
                    {`${item.startTime} - ${item.endTime || "Present"}`}
                  </span>

                  <h3>{item.qualification}</h3>

                  <p className={styles.place}>{item.place}</p>

                  <p className={styles.description}>{item.description}</p>

                  {item.score && (
                    <span className={styles.score}>{item.score}</span>
                  )}
                </article>
              );
            })}
          </div>

          {/* ALWAYS LEARNING CARD */}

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
