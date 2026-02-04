import "../styles/education.css";

export default function Education() {
  return (
    <section className="education" id="education">
      <p className="section-tag">EDUCATION</p>
      <h2>
        My <span>education</span>
      </h2>
      <p className="section-desc">
        Academic background that supports my professional journey.
      </p>

      <div className="education-card">
        <h3>Bachelor of Technology (B.Tech)</h3>
        <p className="edu-meta">Mechanical Engineering</p>
        <p className="edu-meta">Jawaharlal Nehru Technological University (JNTU)</p>
        <p className="edu-meta">2011 – 2015</p>
      </div>
    </section>
  );
}
