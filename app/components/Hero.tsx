export default function Hero() {
  return (
    <section className="section" id="top">
      <div className="container" style={{ display: 'grid', gap: '1.5rem', alignItems: 'center' }}>
        <div style={{ display: 'grid', gap: '.75rem' }}>
          <h1 className="heading">Hi, I build delightful UIs.</h1>
          <p className="subheading">Frontend Engineer with 3 years of experience crafting scalable interfaces with <strong>React</strong> and <strong>Angular</strong>.</p>
          <div style={{ display: 'flex', gap: '.75rem', flexWrap: 'wrap' }}>
            <a className="btn" href="#projects">View Projects</a>
            <a className="btn" href="#contact">Get in touch</a>
          </div>
        </div>
      </div>
    </section>
  );
}
