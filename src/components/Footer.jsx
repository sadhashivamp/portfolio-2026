import "../styles/footer.css";
import { FaLinkedin, FaGithub, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h3>Sadha Shivam Pendem</h3>
        <p>Frontend Engineer | React.js | Next.js | TypeScript</p>

        <div className="footer-socials">
          <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noreferrer">
            <FaLinkedin />
          </a>
          <a href="https://github.com/yourusername" target="_blank" rel="noreferrer">
            <FaGithub />
          </a>
          <a href="https://twitter.com/yourusername" target="_blank" rel="noreferrer">
            <FaTwitter />
          </a>
        </div>

        <span className="footer-copy">
          © {new Date().getFullYear()} Sadha Shivam. All rights reserved.
        </span>
      </div>
    </footer>
  );
}
