import { honors } from "@/data/honors";

export default function Honors() {
  return (
    <section id="honors" className="honors-section">
      <div className="honors-wrap">
        <header className="honors-header">
          <h2 className="honors-title">
            Honors &amp; <em>Achievements</em>
          </h2>
          <p className="honors-subtitle">
            Milestones, recognitions, and competitions along the way.
          </p>
        </header>

        <ul className="honors-list">
          {honors.map((item) => (
            <li key={item.id} className="honors-row">
              <div className="honors-badge" aria-hidden="true">
                {item.index}
              </div>
              <div>
                <h3 className="honors-role">{item.title}</h3>
                <p className="honors-issuer">{item.issuer}</p>
                <p className="honors-summary">{item.summary}</p>
              </div>
              <span className="honors-period">{item.period}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
