import "../styles/workProcess.css";
import { FaListAlt, FaRunning, FaCode, FaCheckCircle } from "react-icons/fa";

export default function WorkProcess() {
  return (
    <section className="work-process" id="process">
      <p className="section-tag">PROCESS</p>
      <h2>
        My <span>Agile workflow</span>
      </h2>
      <p className="section-desc">
        I follow Agile methodology to deliver features incrementally with
        continuous feedback and improvement.
      </p>

      <div className="process-grid">
        <div className="process-card">
          <FaListAlt className="icon" />
          <h3>Backlog & Grooming</h3>
          <p>
            Understand requirements, break them into user stories and refine
            tasks with the team.
          </p>
        </div>

        <div className="process-card">
          <FaRunning className="icon" />
          <h3>Sprint Planning</h3>
          <p>
            Plan sprint goals, estimate tasks and prioritize features for
            delivery.
          </p>
        </div>

        <div className="process-card">
          <FaCode className="icon" />
          <h3>Development & Testing</h3>
          <p>
            Implement features using React and TypeScript with regular testing
            and code reviews.
          </p>
        </div>

        <div className="process-card">
          <FaCheckCircle className="icon" />
          <h3>Review & Release</h3>
          <p>
            Demo completed work, incorporate feedback and release stable builds
            to production.
          </p>
        </div>
      </div>
    </section>
  );
}
