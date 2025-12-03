export default function Footer() {
  return (
    <footer className="footer">
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '1rem', paddingBottom: '1rem' }}>
        <span style={{ color: 'var(--muted)' }}>
          ? {new Date().getFullYear()} Frontend Dev ? Built with React & Angular
        </span>
        <a className="btn" href="#top">Back to top</a>
      </div>
    </footer>
  );
}
