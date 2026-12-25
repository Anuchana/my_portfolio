import Container from "@/components/ui/container";
import { myStack } from "@/data/mystack";

export default function MyStack() {
  return (
    <section id="stack" className="section section--alt">
      <Container>
        <header className="section-head section-head--start">
          <h2 className="section-title">
            Packed for <em>the journey</em>
          </h2>
          <p className="section-subtitle">The tools I work with.</p>
        </header>

        <dl className="section-list">
          {myStack.map((row) => (
            <div key={row.category} className="row row--stack">
              <dt className="stack-category">{row.category}</dt>
              <dd className="stack-items">
                {row.items.map((item, i) => (
                  <span key={item}>
                    {i > 0 && <span className="opacity-30"> | </span>}
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
