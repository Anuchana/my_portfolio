import { myStack } from "@/data/mystack";

export default function MyStack() {
  return (
    <section id="stack" className="stack-section">
      <div className="stack-wrap">
        <header className="stack-header">
          <h2 className="stack-title">
            Packed for <em>the journey</em>
          </h2>
          <p className="stack-subtitle">The tools I work with.</p>
        </header>

        <dl className="stack-list">
          {myStack.map((row) => (
            <div key={row.category} className="stack-row">
              <dt className="stack-category">{row.category}</dt>
              <dd className="stack-items">{row.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
