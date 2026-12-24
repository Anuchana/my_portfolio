import { HeroSection } from "@/components/sections/hero-section";
import AboutWindow from "@/components/sections/AboutWindow";

export default function Home() {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <HeroSection />
      <AboutWindow />
    </main>
  );
}
