import "../styles/specialties.css";
import { FaLayerGroup, FaTachometerAlt, FaPlug } from "react-icons/fa";

export default function Specialties() {
  return (
    <section className="specialties" id="specialties">
      <p className="section-tag">SPECIALITY</p>
      <h2>
        My <span>specialities</span>
      </h2>
      <p className="section-desc">
        I specialize in building high-quality, scalable and performance-driven
        frontend applications using modern technologies.
      </p>

      <div className="specialties-grid">
        <div className="specialty-card">
          <FaLayerGroup className="icon" />
          <h3>Scalable UI Development</h3>
          <p>
            Build modular, reusable and scalable UI components using React,
            Next.js and TypeScript.
          </p>
        </div>

        <div className="specialty-card">
          <FaTachometerAlt className="icon" />
          <h3>Performance & UX Optimization</h3>
          <p>
            Optimize rendering using memoization, lazy loading and efficient
            state management for better user experience.
          </p>
        </div>

        <div className="specialty-card">
          <FaPlug className="icon" />
          <h3>API Integration & State Management</h3>
          <p>
            Implement secure API integrations and manage complex application
            state using Redux Toolkit and modern patterns.
          </p>
        </div>
      </div>
    </section>
  );
}
