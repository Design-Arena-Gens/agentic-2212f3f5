export default function Contact() {
  return (
    <section className="section" id="contact">
      <h2 className="heading">Contact</h2>
      <p className="subheading">Open to roles focused on modern web app development.</p>
      <div className="card" style={{ padding: '1rem' }}>
        <div style={{ display: 'grid', gap: '.75rem' }}>
          <div>Email: <a className="btn" href="mailto:frontend.dev@example.com">frontend.dev@example.com</a></div>
          <div>GitHub: <a className="btn" href="https://github.com/" target="_blank" rel="noreferrer">github.com/</a></div>
          <div>LinkedIn: <a className="btn" href="https://www.linkedin.com/" target="_blank" rel="noreferrer">linkedin.com/</a></div>
        </div>
      </div>
    </section>
  );
}
