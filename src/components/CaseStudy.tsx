interface ProcessStep {
  title: string;
  description: string;
}

interface Screen {
  name: string;
}

interface Sidebar {
  role: string;
  tools: string;
  deliverables?: string;
}

interface CaseStudyProps {
  id: string;
  title: string;
  brief: string;
  problem: string;
  solution: string;
  processSteps: ProcessStep[];
  screens: Screen[];
  outcomes: string;
  sidebar: Sidebar;
}

export function CaseStudy({
  id,
  title,
  brief,
  problem,
  solution,
  processSteps,
  screens,
  outcomes,
  sidebar,
}: CaseStudyProps) {
  return (
    <section id={id} className="grid lg:grid-cols-[1fr_360px] gap-7 mb-12">
      <div>
        <h3 className="mt-0" style={{ color: 'var(--portfolio-green)' }}>{title}</h3>

        <h4 style={{ color: 'var(--portfolio-text)' }}>Project Brief</h4>
        <p style={{ color: 'var(--portfolio-text-muted)' }}>{brief}</p>

        <h4 style={{ color: 'var(--portfolio-text)' }}>Problem Statement</h4>
        <p style={{ color: 'var(--portfolio-text-muted)' }}>{problem}</p>

        <h4 style={{ color: 'var(--portfolio-text)' }}>Problem Solution</h4>
        <p style={{ color: 'var(--portfolio-text-muted)' }}>{solution}</p>

        <h4 style={{ color: 'var(--portfolio-text)' }}>Design Thinking — 5 stages</h4>
        <div className="flex gap-3 mt-3.5">
          {processSteps.map((step, index) => (
            <div
              key={index}
              className="flex-1 rounded-[10px] p-3 text-center border border-dashed"
              style={{ backgroundColor: 'var(--portfolio-bg-light)', borderColor: 'var(--portfolio-border)' }}
            >
              <strong style={{ color: 'var(--portfolio-green)' }}>{step.title}</strong>
              <p style={{ color: 'var(--portfolio-text-muted)' }}>{step.description}</p>
            </div>
          ))}
        </div>

        <h4 style={{ color: 'var(--portfolio-text)' }}>Project Screens</h4>
        <div className="flex gap-3 flex-wrap mt-3">
          {screens.map((screen, index) => (
            <div
              key={index}
              className="w-[calc(33%-8px)] min-w-[140px] max-[900px]:w-[48%] max-[520px]:w-full rounded-[10px] h-[180px] flex items-center justify-center border"
              style={{ 
                background: 'linear-gradient(180deg, rgba(16, 185, 129, 0.1), rgba(16, 185, 129, 0.05))',
                borderColor: 'var(--portfolio-border)',
                color: 'var(--portfolio-text-muted)'
              }}
            >
              {screen.name}
            </div>
          ))}
        </div>

        <h4 style={{ color: 'var(--portfolio-text)' }}>Outcomes & Metrics</h4>
        <p style={{ color: 'var(--portfolio-green-light)' }}>{outcomes}</p>
      </div>

      <aside className="p-[18px] rounded-xl border backdrop-blur-md" style={{ backgroundColor: 'var(--portfolio-card)', borderColor: 'var(--portfolio-border)' }}>
        <h4 style={{ color: 'var(--portfolio-text)' }}>Role & Tools</h4>
        <dl className="m-0">
          <dt style={{ color: 'var(--portfolio-text)' }}>Role</dt>
          <dd className="mb-3" style={{ color: 'var(--portfolio-text-muted)' }}>{sidebar.role}</dd>
          <dt style={{ color: 'var(--portfolio-text)' }}>Tools</dt>
          <dd className="mb-3" style={{ color: 'var(--portfolio-text-muted)' }}>{sidebar.tools}</dd>
          {sidebar.deliverables && (
            <>
              <dt style={{ color: 'var(--portfolio-text)' }}>Deliverables</dt>
              <dd className="mb-3" style={{ color: 'var(--portfolio-text-muted)' }}>{sidebar.deliverables}</dd>
            </>
          )}
        </dl>
      </aside>
    </section>
  );
}
