import Navbar from "../Components/navbar/navbar";
import Hero from "../Components/hero/hero";
import Projects from "../Components/Projects/project";
import About from "../Components/About/About.js";
import Skills from "../Components/Skills/Skill.js";
import Experience from "../Components/Experience/experience.js";
import Platform from "../Components/Platforms/platforms.js";
import Conclusion from "../Components/Conclusion/conclusion.js";
import { aboutService } from "../services/about.service";

export default async function Home() {
  const aboutData = await aboutService();
  return (
    <main>
      <Navbar />
      <Hero aboutData={aboutData} />
      <Projects />
      <About about={aboutData} />
      <Skills />
      <Experience />
      <Platform aboutData={aboutData} />
      <Conclusion contacts={aboutData} />
    </main>
  );
}
