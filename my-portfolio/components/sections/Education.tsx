"use client";

import * as React from "react";
import {
  academicEntries,
  certifications,
} from "@/data/academic";

function AcademicLogo({
  logo,
  alt,
  placeholder,
}: {
  logo?: string;
  alt: string;
  placeholder: string;
}) {
  const [failed, setFailed] = React.useState(false);

  return (
    <div className="acad-media" aria-hidden={!logo || failed}>
      {logo && !failed ? (
        <img
          src={logo}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="acad-placeholder">{placeholder}</span>
      )}
    </div>
  );
}

export default function Education() {
  return (
    <section id="education" className="acad-section">
      <div className="acad-wrap">
        <header className="acad-header">
          <h2 className="acad-title">
            Education &amp; <em>Certifications</em>
          </h2>
          <p className="acad-subtitle">
            Academic foundations and credentials that shaped my engineering path.
          </p>
        </header>

        <ul className="acad-list">
          {academicEntries.map((item) => (
            <li key={item.id} className="acad-row">
              <AcademicLogo
                logo={item.logo}
                alt={item.title}
                placeholder={item.placeholderLabel}
              />
              <div>
                <h3 className="acad-role">{item.title}</h3>
                <p className="acad-institution">{item.institution}</p>
                <p className="acad-summary">{item.summary}</p>
                {item.badge && <span className="acad-badge">{item.badge}</span>}
              </div>
              <span className="acad-period">{item.period}</span>
            </li>
          ))}
        </ul>

        {certifications.length > 0 && (
          <>
            <h3 className="acad-subheading">Selected Certifications</h3>
            <ul className="acad-list">
              {certifications.map((cert) => (
                <li key={cert.id} className="acad-row">
                  <AcademicLogo
                    logo={cert.logo}
                    alt={cert.title}
                    placeholder={cert.placeholderLabel}
                  />
                  <div>
                    <h4 className="acad-role">{cert.title}</h4>
                    <p className="acad-institution">{cert.issuer}</p>
                    {(cert.credentialId || cert.credentialUrl) && (
                      <div className="acad-meta">
                        {cert.credentialId && <code>ID: {cert.credentialId}</code>}
                        {cert.credentialUrl && (
                          <a
                            href={cert.credentialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="acad-link"
                          >
                            View credential ↗
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                  <span className="acad-period">{cert.year}</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}
