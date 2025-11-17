export function Hero() {
  const skills = ['UX Research', 'Interaction Design', 'Prototyping', 'Design Systems'];

  return (
    <section className="grid lg:grid-cols-[1fr_360px] gap-8 items-center mt-7">
      <div>
        <h2 className="m-0 mb-3" style={{ color: 'var(--portfolio-text)' }}>Selected case studies — 4 featured projects</h2>
        <p className="m-0" style={{ color: 'var(--portfolio-text-muted)' }}>
          Each case study includes a project brief, problem statement, design solution, the five
          stages of design thinking and final screens.
        </p>

        <div className="flex gap-2 flex-wrap mt-4">
          {skills.map((skill) => (
            <span
              key={skill}
              className="px-2.5 py-2 rounded-full border"
              style={{ backgroundColor: 'var(--portfolio-bg-light)', borderColor: 'var(--portfolio-border)', color: 'var(--portfolio-text)' }}
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      <aside className="rounded-xl p-[18px] shadow-[0_6px_18px_rgba(0,0,0,0.3)] border backdrop-blur-md" style={{ backgroundColor: 'var(--portfolio-card)', borderColor: 'var(--portfolio-border)' }}>
        <h3 className="mt-0" style={{ color: 'var(--portfolio-text)' }}>Quick Links</h3>
        <p style={{ color: 'var(--portfolio-text-muted)' }}>Jump to a project</p>
        <ul className="pl-4 mt-2">
          <li>
            <a style={{ color: 'var(--portfolio-green)' }} href="#project1">
              Project 1 — Mobile Banking
            </a>
          </li>
          <li>
            <a style={{ color: 'var(--portfolio-green)' }} href="#project2">
              Project 2 — E‑commerce Checkout
            </a>
          </li>
          <li>
            <a style={{ color: 'var(--portfolio-green)' }} href="#project3">
              Project 3 — Health Tracker
            </a>
          </li>
          <li>
            <a style={{ color: 'var(--portfolio-green)' }} href="#project4">
              Project 4 — SaaS Dashboard
            </a>
          </li>
        </ul>
      </aside>
    </section>
  );
}
