import AngularShowcase from './AngularShowcase';
import ReactShowcase from './ReactShowcase';

function ProjectCard({ title, desc, tags, link }: { title: string; desc: string; tags: string[]; link?: string }) {
  return (
    <div className="card" style={{ padding: '1rem', display: 'grid', gap: '.5rem' }}>
      <strong>{title}</strong>
      <p style={{ color: 'var(--muted)' }}>{desc}</p>
      <div style={{ display: 'flex', gap: '.5rem', flexWrap: 'wrap' }}>
        {tags.map(t => <span key={t} className="badge">{t}</span>)}
      </div>
      {link && <a className="btn" href={link} target="_blank" rel="noreferrer">View</a>}
    </div>
  );
}

export default function Projects() {
  return (
    <section className="section" id="projects">
      <h2 className="heading">Projects</h2>
      <p className="subheading">Selected work across React and Angular ecosystems.</p>

      <div className="grid grid-2" style={{ marginBottom: '1rem' }}>
        <ReactShowcase />
        <AngularShowcase />
      </div>

      <div className="grid grid-3">
        <ProjectCard title="Design System"
          desc="Token-driven theming with Storybook and CI publishing."
          tags={["React", "Storybook", "Chromatic", "CI"]}
        />
        <ProjectCard title="Analytics Dashboard"
          desc="Real-time charts, virtualization, and role-based access."
          tags={["Next.js", "Charts", "RBAC", "WebSockets"]}
        />
        <ProjectCard title="Admin Console"
          desc="Angular app with RxJS data streams and smart/dumb components."
          tags={["Angular", "RxJS", "NgRx"]}
        />
      </div>
    </section>
  );
}
