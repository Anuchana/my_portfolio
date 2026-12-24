"use client";

import * as React from "react";
import { experiences, type ExperienceItem } from "@/data/experiences";

function ExperienceMedia({ item }: { item: ExperienceItem }) {
  const [failed, setFailed] = React.useState(false);

  return (
    <div className="exp-media" aria-hidden={!item.logo || failed}>
      {item.logo && !failed ? (
        <img
          src={item.logo}
          alt={item.role}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="exp-placeholder">{item.placeholderLabel ?? "Logo"}</span>
      )}
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="exp-section">
      <div className="exp-wrap">
        <header className="exp-header">
          <h2 className="exp-title">
            The Experiences <em>Along the Way</em>
          </h2>
          <p className="exp-subtitle">
            Places I&apos;ve contributed, built, and learned along the way.
          </p>
        </header>

        <ul className="exp-list">
          {experiences.map((item) => (
            <li key={item.id} className="exp-row">
              <ExperienceMedia item={item} />
              <div>
                <h3 className="exp-role">{item.role}</h3>
                <p className="exp-summary">{item.summary}</p>
              </div>
              <span className="exp-period">{item.period}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
