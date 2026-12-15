import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  return (
    <footer
      style={{
        background: "#080808",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        padding: "32px 0",
      }}
    >
      <div className="max-w-6xl mx-auto px-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm" style={{ color: "#9ca3af" }}>
          © {new Date().getFullYear()} Muhammad Umer Bhutta. All rights reserved.
        </p>
        <nav aria-label="Footer" className="flex items-center gap-5 text-sm text-gray-400">
          <Link to="/case-studies" className="hover:text-white">Case studies</Link>
          <Link to="/blogs" className="hover:text-white">Articles</Link>
          <a href="/rss.xml" className="hover:text-white">RSS</a>
        </nav>
        <div className="flex items-center gap-5">
          <a
            aria-label="GitHub"
            href="https://github.com/umer-bhutta-1997"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-200"
            style={{ color: "#9ca3af" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#9ca3af")}
          >
            <FaGithub size={17} />
          </a>
          <a
            aria-label="LinkedIn"
            href="https://www.linkedin.com/in/bhutta-umer65/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-200"
            style={{ color: "#9ca3af" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#9ca3af")}
          >
            <FaLinkedin size={17} />
          </a>
          <a
            aria-label="Email"
            href="mailto:bhutta.umer65@gmail.com"
            className="transition-colors duration-200"
            style={{ color: "#9ca3af" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#9ca3af")}
          >
            <FaEnvelope size={17} />
          </a>
        </div>
      </div>
    </footer>
  );
}