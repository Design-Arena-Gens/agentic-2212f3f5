export default function Navbar() {
  return (
    <header className="nav">
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '.75rem', paddingBottom: '.75rem' }}>
        <a href="#top" style={{ display: 'flex', alignItems: 'center', gap: '.6rem', textDecoration: 'none', color: 'inherit' }}>
          <span className="badge">3+ years</span>
          <strong>Frontend Dev</strong>
        </a>
        <nav style={{ display: 'flex', gap: '1rem' }}>
          <a className="btn" href="#skills">Skills</a>
          <a className="btn" href="#projects">Projects</a>
          <a className="btn" href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}
