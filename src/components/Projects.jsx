import "../styles/projects.css";

export default function Projects() {
  const projects = [
    {
      title: "Developer Portal for API Gateway",
      company: "McKesson (Offsite)",
      duration: "Jan 2025 – Present",
      description:
        "A centralized developer portal for managing and visualizing enterprise APIs. Enables secure access to API documentation, usage analytics, and logs. Integrated Redocly for dynamic API reference, role-based access control, and interactive charts and filters. Focused on performance optimization, reusable components, and scalable UI architecture.",
      tech: "React.js, Next.js, Redux-Toolkit, TypeScript, Material-UI",
    },
    {
      title: "Digital Twin Application",
      company: "Verizon (Offsite)",
      duration: "Aug 2024 – Dec 2024",
      description:
        "A simulation platform that mirrors real-world equipment for monitoring and predictive analysis. Built interactive dashboards, timeline visualizations, and alert components. Integrated IoT data through APIs to provide real-time status updates and dynamic visual insights.",
      tech: "React.js, Next.js, Redux-Toolkit, TypeScript, Material-UI",
    },
    {
      title: "Local VOD Platform (Saudi)",
      company: "Extended Web Apptech LLP (Offsite) | Builder.io, Hyderabad (Onsite)",
      duration: "Feb 2023 – Feb 2024",
      description:
        "A regional video streaming platform similar to Netflix. Developed dynamic UI modules with focus on performance and smooth UX. Implemented category-based filtering, user profile management, search with memoization, and responsive layouts. Integrated RESTful APIs with accessibility and cross-browser support.",
      tech: "React.js, TypeScript, Redux Toolkit, Material-UI",
    },
    {
      title: "E-Job Portal",
      company: "Extended Web Apptech LLP (Offsite)",
      duration: "Aug 2023 – Feb 2024",
      description:
        "A job listing and application management platform for freshers and recruiters. Supports profile creation, job search, resume upload, and application tracking. Implemented dynamic search, filters, and responsive UI optimized for desktop and mobile.",
      tech: "React.js, JavaScript, Redux Toolkit, Material-UI",
    },
    {
      title: "LMS Project",
      company: "Extended Web Apptech LLP (Offsite) | Internal",
      duration: "May 2022 – Aug 2023",
      description:
        "A versatile learning management system with tailored panels for administrators, managers, team leads, and students. Users can access educational content, track progress, and collaborate using course management and assessment tools.",
      tech: "React.js, JavaScript, Material-UI",
    },
  ];

  return (
    <section className="projects" id="projects">
      <p className="section-tag">PROJECTS</p>
      <h2>
        My <span>projects</span>
      </h2>
      <p className="section-desc">
        Enterprise and real-world applications I have worked on as a frontend
        engineer.
      </p>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <h3>{project.title}</h3>
            <p className="project-meta">
              {project.company} {project.duration !== "—" && `| ${project.duration}`}
            </p>
            <p>{project.description}</p>
            <span className="tech">{project.tech}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
