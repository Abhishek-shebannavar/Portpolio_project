import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { SiLeetcode } from "react-icons/si";
export default function Footer() {
  return (
    <footer className="footer">
      <nav className="social-links" aria-label="Social links">
        <a
          href="https://github.com/Abhishek-shebannavar"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          className="social-github"
        >
          <FiGithub />
        </a>
        <a
          href="https://linkedin.com/"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          className="social-linkedin"
        >
          <FiLinkedin />
        </a>
        <a
          href="https://leetcode.com/u/AbhishekShebannavar/"
          target="_blank"
          rel="noreferrer"
          aria-label="LeetCode"
          className="social-leetcode"
        >
          <SiLeetcode />
        </a>
        <a
          href="mailto:abhishekshebannavar1@gmail.com"
          aria-label="Email"
          className="social-email"
        >
          <FiMail />
        </a>
      </nav>
    </footer>
  );
}
