const SkillTag = ({ name }: { name: string }) => (
  <span className="badge">{name}</span>
);

export default function Skills() {
  return (
    <section className="section" id="skills">
      <h2 className="heading">Skills</h2>
      <p className="subheading">Focused on DX, performance, accessibility, and component systems.</p>
      <div className="grid grid-3" style={{ marginTop: '1rem' }}>
        <div className="card" style={{ padding: '1rem' }}>
          <h3 style={{ marginBottom: '.5rem' }}>Frontend</h3>
          <div style={{ display: 'flex', gap: '.5rem', flexWrap: 'wrap' }}>
            <SkillTag name="React" />
            <SkillTag name="Next.js" />
            <SkillTag name="Angular" />
            <SkillTag name="Redux" />
            <SkillTag name="RxJS" />
            <SkillTag name="HTML" />
            <SkillTag name="CSS" />
            <SkillTag name="TypeScript" />
          </div>
        </div>
        <div className="card" style={{ padding: '1rem' }}>
          <h3 style={{ marginBottom: '.5rem' }}>UI & Quality</h3>
          <div style={{ display: 'flex', gap: '.5rem', flexWrap: 'wrap' }}>
            <SkillTag name="Design Systems" />
            <SkillTag name="Accessibility (a11y)" />
            <SkillTag name="Testing" />
            <SkillTag name="Storybook" />
            <SkillTag name="Charts" />
          </div>
        </div>
        <div className="card" style={{ padding: '1rem' }}>
          <h3 style={{ marginBottom: '.5rem' }}>Tooling</h3>
          <div style={{ display: 'flex', gap: '.5rem', flexWrap: 'wrap' }}>
            <SkillTag name="Vite" />
            <SkillTag name="Webpack" />
            <SkillTag name="ESLint" />
            <SkillTag name="Prettier" />
            <SkillTag name="Jest" />
            <SkillTag name="Cypress" />
          </div>
        </div>
      </div>
    </section>
  );
}
