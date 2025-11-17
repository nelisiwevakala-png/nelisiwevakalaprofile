interface ProjectCardProps {
  id: string;
  title: string;
  description: string;
  label: string;
}

export function ProjectCard({ id, title, description, label }: ProjectCardProps) {
  return (
    <article className="rounded-xl p-[18px] shadow-[0_6px_18px_rgba(0,0,0,0.3)] border hover:-translate-y-1.5 transition-transform duration-300 ease-[cubic-bezier(0.2,0.9,0.3,1)] backdrop-blur-md" style={{ backgroundColor: 'var(--portfolio-card)', borderColor: 'var(--portfolio-border)' }}>
      <div 
        className="h-[180px] rounded-[10px] flex items-end p-3 text-white"
        style={{ background: 'linear-gradient(135deg, var(--portfolio-green), var(--portfolio-green-dark))' }}
      >
        {label}
      </div>
      <div className="mt-3">
        <h3 className="m-0 mb-1.5" style={{ color: 'var(--portfolio-text)' }}>{title}</h3>
        <p className="m-0" style={{ color: 'var(--portfolio-text-muted)' }}>{description}</p>
        <a
          className="inline-block mt-3 px-3 py-2 rounded-[10px] no-underline border transition-colors"
          style={{ 
            borderColor: 'var(--portfolio-green)', 
            color: 'var(--portfolio-green)',
            backgroundColor: 'transparent'
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(16, 185, 129, 0.1)'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
          href={`#${id}`}
        >
          View case study
        </a>
      </div>
    </article>
  );
}
