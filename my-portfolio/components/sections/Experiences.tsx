import Container from "@/components/ui/container";
import RowMedia from "@/components/ui/row-media";
import { experiences } from "@/data/experiences";

export default function Experience() {
  return (
    <section id="experience" className="section section--base">
      <Container>
        <header className="section-head">
          <h2 className="section-title">
            The Experiences <em>Along the Way</em>
          </h2>
          <p className="section-subtitle">
            Places I&apos;ve contributed, built, and learned along the way.
          </p>
        </header>

        <ul className="section-list">
          {experiences.map((item) => (
            <li key={item.id} className="row row--wide">
              <RowMedia
                src={item.logo}
                alt={item.role}
                placeholder={item.placeholderLabel ?? "Logo"}
                wide
              />
              <div>
                <h3 className="row-title">{item.role}</h3>
                <p className="row-sub">{item.organization}</p>
                <p className="row-summary">{item.summary}</p>
              </div>
              <span className="row-period">{item.period}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
