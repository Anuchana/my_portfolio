import { HeroSection } from "@/components/sections/hero-section";
import AboutWindow from "@/components/sections/AboutWindow";
import Projects from "@/components/sections/Projects";
import MyStack from "@/components/sections/Mystack";
import Experience from "@/components/sections/Experiences";
import Education from "@/components/sections/Education";
import Honors from "@/components/sections/Honors";

export default function Home() {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <HeroSection />
      <AboutWindow />
      <Projects />
      <MyStack />
      <Experience />
      <Education />
      <Honors />
    </main>
  );
}
