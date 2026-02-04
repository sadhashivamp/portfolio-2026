import "../styles/hero.css";
import profile from "../assets/profile.png";
import { FaLinkedin, FaGithub, FaTwitter } from "react-icons/fa";

function getExperience(startDate) {
  const start = new Date(startDate);
  const now = new Date();

  let years = now.getFullYear() - start.getFullYear();
  let months = now.getMonth() - start.getMonth();

  // Month should change only after joining day (18th)
  if (now.getDate() < start.getDate()) {
    months--;
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  return `${years}.${months}+`;
}

export default function Hero() {
  const experience = getExperience("2022-07-18");

  return (
    <section className="hero" id="home">
      <div className="hero-overlay"></div>

      <div className="hero-card">
        <div className="hero-text">
          <h2>Software Engineer | React.js | Next.js | TypeScript</h2>
          <h1>Sadha Shivam</h1>

          <p>
            Frontend Engineer with {experience} years of experience building
            scalable web applications and enterprise dashboards using React,
            Next.js and TypeScript.
          </p>

          {/* SOCIAL LINKS */}
          <div className="hero-socials">
            <a
              href="https://www.linkedin.com/in/sadha-shivam-pendem-764358372/"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://github.com/sadhashivamp"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub />
            </a>
            <a
              href="https://twitter.com/sadhashivamp"
              target="_blank"
              rel="noreferrer"
            >
              <FaTwitter />
            </a>
          </div>

          {/* BUTTONS */}
          <div className="hero-buttons">
            <a
              href="/MyResume.pdf"
              download
              className="primary"
            >
              Download Resume
            </a>

            <a href="#projects" className="secondary">
              View Projects
            </a>
          </div>
        </div>

        <div className="hero-image">
          <img src={profile} alt="Sadha Shivam" />
        </div>
      </div>
    </section>
  );
}
