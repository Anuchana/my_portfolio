import Container from "@/components/ui/container";
import AchievementCard from "@/components/sections/AchievementCard";
import CertificationCard from "@/components/sections/CertificationCard";
import { academicEntries, certifications } from "@/data/academic";
import { honors } from "@/data/honors";

function splitBadge(badge: string) {
  const index = badge.indexOf(":");
  if (index === -1) return { value: badge.trim(), label: "" };
  return {
    value: badge.slice(index + 1).trim(),
    label: badge.slice(0, index).trim(),
  };
}

export default function Education() {
  return (
    <section id="education" className="section section--alt" data-reveal>
      <Container>
        <header className="section-head">
          <h2 className="section-title">
            Education &amp; <em>Achievements</em>
          </h2>
          <p className="section-subtitle">
            Academic foundations, certifications, and achievements that shaped my
            engineering path.
          </p>
        </header>

        <div className="flex flex-wrap gap-6">
          {academicEntries.map((item) => {
            const badge = item.badge ? splitBadge(item.badge) : null;

            return (
              <article
                key={item.id}
                className="flex flex-1 basis-[440px] flex-col gap-4 rounded-3xl border border-[#cfc6b8] bg-[#fcfbf8] p-8"
              >
                <h3 className="text-[22px] font-semibold leading-[1.35] text-[#161614]">
                  {item.title}
                </h3>
                <p className="text-sm font-medium text-[#2b221d]">
                  {item.institution} · {item.period}
                </p>
                <p className="flex-1 text-[15px] leading-[1.7] text-[#5f5249]">
                  {item.summary}
                </p>
                {badge && (
                  <div className="flex items-baseline gap-3 border-t border-[#ded7cb] pt-4">
                    <span className="text-[40px] font-semibold leading-none tracking-[-0.02em] text-[#161614]">
                      {badge.value}
                    </span>
                    {badge.label && (
                      <span className="text-sm text-[#5f5249]">
                        {badge.label}
                      </span>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {honors.length > 0 && (
          <div className="mt-16 flex flex-col gap-6">
            <h3 className="text-center text-sm font-semibold uppercase tracking-[0.14em] text-[#5f5249]">
              Achievements
            </h3>
            <div className="flex flex-col gap-5">
              {honors.map((item) => (
                <AchievementCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        )}

        {certifications.length > 0 && (
          <div className="mt-16 flex flex-col gap-6">
            <h3 className="text-center text-sm font-semibold uppercase tracking-[0.14em] text-[#5f5249]">
              Selected Certifications
            </h3>
            <div className="flex flex-wrap gap-6">
              {certifications.map((cert) => (
                <CertificationCard key={cert.id} cert={cert} />
              ))}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
