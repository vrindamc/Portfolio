import styles from "./Skills.module.css";
import { skillGroups as staticSkills } from "../../data/skills";

export default async function Skill() {
  let skills = staticSkills || [];
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/skills`,
      {
        cache: "no-store",
      },
    );
    if (!response.ok) {
      throw new Error("Failed to fetch skills");
    }
    const data = await response.json();

    console.log("Skills API Response:", data);
    skills = Array.isArray(data) ? data : data.skills || [];
  } catch (error) {
    console.error("Error fetching skills:", error);
  }

  return (
    <section id="skills" className={styles.skills}>
      <div className={styles.container}>
        <div className={styles.skillsTop}>
          <div className={styles.top}>
            <span className={styles.heading}>Skills &amp; tools</span>
            <h2 className={styles.headingDes}>
              A practical toolkit for building products.
            </h2>
          </div>
          <p className={styles.paragraph}>
            I choose tools based on the problem, the team, and what will stay
            maintainable over time.
          </p>
        </div>

        <div className={styles.skillsBottom}>
          {skills.map((group, index) => (
            <article
              className={styles.skillsBox}
              key={group._id || group.title || index}
            >
              <div className={styles.skillsHeader}>
                <span className={styles.skillsNumber}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className={styles.logoIcon} aria-hidden="true">
                  {"</>"}
                </span>
              </div>
              <h3 className={styles.title}>{group.title}</h3>
              <p className={styles.description}>{group.description}</p>
              <div className={styles.tools}>
                {(group.tools || []).map((tool) => (
                  <span className={styles.tool} key={tool}>
                    {tool}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
