import "../styles/skills.css";

export default function Skills() {
  return (
    <section className="skills" id="skills">
      <p className="section-tag">SKILLS</p>
      <h2>
        Technical <span>skills</span>
      </h2>
      <p className="section-desc">
        Technologies and tools I use to build scalable and modern web
        applications.
      </p>

      <div className="skills-grid">
        <div className="skill-card">
          <h3>Frontend</h3>
          <p>React.js, Next.js, TypeScript, JavaScript (ES6+)</p>
        </div>

        <div className="skill-card">
          <h3>UI & Styling</h3>
          <p>Material-UI (MUI), CSS3, HTML5, Responsive Design</p>
        </div>

        <div className="skill-card">
          <h3>State & Data</h3>
          <p>Redux Toolkit, REST APIs, Axios, React Query</p>
        </div>

        <div className="skill-card">
          <h3>Tools</h3>
          <p>Git, GitHub, VS Code, Postman, Chrome DevTools</p>
        </div>
      </div>
    </section>
  );
}
