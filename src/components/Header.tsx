export function Header() {
  return (
    <header className="flex items-center justify-between gap-4 flex-wrap">
      <div className="flex items-center gap-3.5">
        <div className="w-14 h-14 rounded-xl bg-gradient-to-br flex items-center justify-center text-white" style={{ background: 'linear-gradient(135deg, var(--portfolio-green), var(--portfolio-green-dark))' }}>
          NV
        </div>
        <div>
          <h1 className="m-0" style={{ color: 'var(--portfolio-text)' }}>Nelisiwe Lucy Vakala — UX/UI Designer</h1>
          <p className="mt-1.5 mb-0" style={{ color: 'var(--portfolio-text-muted)' }}>
            Designing usable, beautiful products. Focused on research-led interfaces.
          </p>
        </div>
      </div>

      <nav className="max-[520px]:hidden">
        <a href="#home" className="ml-[18px] no-underline" style={{ color: 'var(--portfolio-text-muted)' }}>
          Home
        </a>
        <a href="#projects" className="ml-[18px] no-underline" style={{ color: 'var(--portfolio-text-muted)' }}>
          Projects
        </a>
        <a
          href="#contact"
          className="ml-[18px] no-underline text-white px-3.5 py-2.5 rounded-[10px]"
          style={{ backgroundColor: 'var(--portfolio-green)' }}
        >
          Contact
        </a>
      </nav>
    </header>
  );
}
