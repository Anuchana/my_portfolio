import Container from "@/components/ui/container";
import RowMedia from "@/components/ui/row-media";
import { academicEntries, certifications } from "@/data/academic";

export default function Education() {
  return (
    <section id="education" className="section section--alt">
      <Container>
        <header className="section-head">
          <h2 className="section-title">
            Education &amp; <em>Certifications</em>
          </h2>
          <p className="section-subtitle">
            Academic foundations and credentials that shaped my engineering path.
          </p>
        </header>

        <ul className="section-list">
          {academicEntries.map((item) => (
            <li key={item.id} className="row">
              <RowMedia
                src={item.logo}
                alt={item.title}
                placeholder={item.placeholderLabel}
              />
              <div>
                <h3 className="row-title">{item.title}</h3>
                <p className="row-sub">{item.institution}</p>
                <p className="row-summary">{item.summary}</p>
                {item.badge && <span className="row-chip">{item.badge}</span>}
              </div>
              <span className="row-period">{item.period}</span>
            </li>
          ))}
        </ul>

        {certifications.length > 0 && (
          <>
            <h3 className="section-subheading">Selected Certifications</h3>
            <ul className="section-list">
              {certifications.map((cert) => (
                <li key={cert.id} className="row">
                  <RowMedia
                    src={cert.logo}
                    alt={cert.title}
                    placeholder={cert.placeholderLabel}
                  />
                  <div>
                    <h4 className="row-title">{cert.title}</h4>
                    <p className="row-sub">{cert.issuer}</p>
                    {(cert.credentialId || cert.credentialUrl) && (
                      <div className="cert-meta">
                        {cert.credentialId && <code>ID: {cert.credentialId}</code>}
                        {cert.credentialUrl && (
                          <a
                            href={cert.credentialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="cert-link"
                          >
                            View credential ↗
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                  <span className="row-period">{cert.year}</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </Container>
    </section>
  );
}
