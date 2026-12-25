import Link from "next/link";

export type ProjectCardProps = {
  title: string;
  description: string;
  /** Italic serif wordmark inside the bottom-left of the cover panel. */
  wordmark?: string;
  /** Small subtitle directly below the wordmark. */
  subtitle?: string;
  tags?: string[];
  href?: string;
};

/**
 * ProjectCard — warm paper card with a typographic cover panel, matching the
 * portfolio's cream/taupe palette.
 */
export default function ProjectCard({
  title,
  description,
  wordmark,
  subtitle,
  tags = [],
  href,
}: ProjectCardProps) {
  const card = (
    <article className="mc">
      <div className="mc-cover">
        {wordmark && <div className="mc-wordmark">{wordmark}</div>}
        {subtitle && <div className="mc-subtitle">{subtitle}</div>}
      </div>

      <div className="mc-body">
        <h3 className="mc-title">{title}</h3>
        <p className="mc-desc">{description}</p>

        {tags.length > 0 && (
          <ul className="mc-tags" aria-label="Stack">
            {tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );

  if (href) {
    return (
      <Link href={href} className="mc-link" aria-label={`Open ${title}`}>
        {card}
      </Link>
    );
  }

  return card;
}
