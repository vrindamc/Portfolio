import Navbar from "../Components/navbar/navbar";
import Hero from "../Components/hero/hero";
import Projects from "../Components/Projects/project";
import About from "../Components/About/About.js";
import Skills from "../Components/Skills/Skill.js";
import Experience from "../Components/Experience/experience.js";
import Platform from "../Components/Platforms/platforms.js";
import Conclusion from "../Components/Conclusion/conclusion.js";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Projects />
      <About />
      <Skills />
      <Experience />
      <Platform />
      <Conclusion />
    </main>
  );
}
