import SectionTitle from "../components/SectionTitle";
import { Fade } from "react-awesome-reveal";
import { FiGithub } from "react-icons/fi";
export default function Projects() {
  return (
    <section className="content-page" id="projects">
      <SectionTitle
        eyebrow="05 / PROJECTS"
        title="Projects"
        description="Selected work across applied AI and blockchain product verification."
      />
      <Fade triggerOnce>
        <article className="project-card">
          <div>
            <p className="card-label">FULL-STACK · GENERATIVE AI</p>
            <h2>AI Voice Recruiter System</h2>
            <p className="muted">
              An AI-powered recruitment platform for automated resume screening,
              candidate shortlisting, and interview workflows. The platform uses
              an LLM-based ATS to score candidates, supports personalized
              selection/rejection emails, and conducts dynamic voice interviews
              with role-specific questions and follow-ups.
            </p>
            <ul className="project-points">
              <li>AI-driven ATS scoring and candidate shortlisting.</li>
              <li>Personalized selection and rejection email workflows.</li>
              <li>
                Dynamic AI voice interviews with response-based follow-ups.
              </li>
              <li>
                Recruiter dashboards for analytics, evaluations, summaries, and
                hiring insights.
              </li>
            </ul>
            <div className="tag-list">
              {[
                "Next.js",
                "React",
                "TypeScript",
                "Node.js",
                "Supabase",
                "Clerk",
                "Groq API",
                "Retell AI",
                "Docker",
                "AWS EC2",
                "Vercel",
              ].map((t) => (
                <span className="skill-tag" key={t}>
                  {t}
                </span>
              ))}
            </div>
            <a
              className="btn btn-outline project-link"
              href="https://github.com/Abhishek-shebannavar/voice-recruiter-agent"
              target="_blank"
              rel="noreferrer"
            >
              <FiGithub /> View source on GitHub
            </a>
          </div>
        </article>
      </Fade>
      <Fade triggerOnce>
        <article className="project-card blockchain-project">
          <div>
            <p className="card-label">BLOCKCHAIN · SUPPLY-CHAIN TRACEABILITY</p>
            <h2>Fake Product Identification Using Blockchain</h2>
            <p className="muted">
              A blockchain-based product verification system that detects
              counterfeit products through smart contracts and transparent
              supply-chain records.
            </p>
            <ul className="project-points">
              <li>
                Developed smart-contract verification to authenticate products
                and detect counterfeits.
              </li>
              <li>
                Implemented immutable product tracking and transaction records
                for traceability.
              </li>
              <li>
                Built QR-code verification against product records on the
                blockchain.
              </li>
            </ul>
            <div className="tag-list">
              {[
                "Solidity",
                "Ethereum",
                "Ganache",
                "Truffle",
                "Web3.js",
                "MetaMask",
                "JavaScript",
              ].map((tag) => (
                <span className="skill-tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
            <a
              className="btn btn-outline project-link"
              href="https://github.com/Abhishek-shebannavar/fake-product-detection"
              target="_blank"
              rel="noreferrer"
            >
              <FiGithub /> View source on GitHub
            </a>
          </div>
        </article>
      </Fade>
    </section>
  );
}
