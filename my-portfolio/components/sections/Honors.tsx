import Container from "@/components/ui/container";
import { honors } from "@/data/honors";

export default function Honors() {
  return (
    <section id="honors" className="section section--base">
      <Container>
        <header className="section-head">
          <h2 className="section-title">
            Honors &amp; <em>Achievements</em>
          </h2>
          <p className="section-subtitle">
            Milestones, recognitions, and competitions along the way.
          </p>
        </header>

        <ul className="section-list">
          {honors.map((item) => (
            <li key={item.id} className="row">
              <div className="row-badge" aria-hidden="true">
                {item.index}
              </div>
              <div>
                <h3 className="row-title">{item.title}</h3>
                <p className="row-sub">{item.issuer}</p>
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
