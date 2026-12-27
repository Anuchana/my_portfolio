import Container from "@/components/ui/container";
import { myStack } from "@/data/mystack";

export default function MyStack() {
  return (
    <section id="stack" className="section section--alt" data-reveal>
      <Container>
        <header className="section-head">
          <h2 className="section-title">
            My <em className="text-taupe-dark">Stack</em>
          </h2>
          <p className="section-subtitle">The tools I work with.</p>
        </header>

        <dl className="stack-grid">
          {myStack.map((group) => (
            <div key={group.category} className="stack-col">
              <dt className="stack-category">{group.category}</dt>
              <dd className="stack-items">
                {group.items.map((item) => (
                  <span key={item} className="block">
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
