import Container from "@/components/ui/container";
import ExperienceCard from "@/components/sections/ExperienceCard";
import { experiences } from "@/data/experiences";

export default function Experience() {
  return (
    <section id="experience" className="section section--base" data-reveal>
      <Container>
        <header className="section-head">
          <h2 className="section-title">
            The Experiences <em>Along the Way</em>
          </h2>
          <p className="section-subtitle">
            Places I&apos;ve contributed, built, and learned along the way.
          </p>
        </header>

        <ul className="grid list-none grid-cols-1 gap-6 p-0 sm:grid-cols-2 lg:gap-8">
          {experiences.map((item) => (
            <ExperienceCard key={item.id} item={item} />
          ))}
        </ul>
      </Container>
    </section>
  );
}
