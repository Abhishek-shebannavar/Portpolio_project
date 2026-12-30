import SectionTitle from "../components/SectionTitle";
import { Fade } from "react-awesome-reveal";
import { FiCheckCircle } from "react-icons/fi";
const points = [
  "Built and maintained 24 REST APIs using Node.js, Express.js, and TypeScript with JWT authentication, role-based access control, and input validation.",
  "Developed backend services for a financial advisory platform, implementing reusable APIs and data workflows.",
  "Tested APIs using Postman, Jest, and Supertest to ensure reliability, security, and error handling.",
  "Developed 10+ frontend modules, including dashboards, portfolio management, KYC, risk assessment, investment products, and advisor booking using Next.js, React.js, TypeScript, and Axios.",
];
export default function Experience() {
  return (
    <section className="content-page" id="experience">
      <SectionTitle
        eyebrow="04 / EXPERIENCE"
        title="Experience"
        description="Hands-on development experience across backend services, APIs, and frontend modules."
      />
      <Fade triggerOnce>
        <article className="panel experience-card">
          <div className="experience-top">
            <div>
              <p className="card-label">INTERNSHIP · HYBRID</p>
              <h2>Mobilean Technologies Pvt. Ltd.</h2>
              <p className="muted">Application Developer Intern</p>
            </div>
            <span className="date-pill">Feb 2025 – May 2025</span>
          </div>
          <hr />
          {points.map((point) => (
            <div className="achievement" key={point}>
              <FiCheckCircle />
              <p>{point}</p>
            </div>
          ))}
          <div className="tag-list">
            {[
              "Node.js",
              "Express.js",
              "TypeScript",
              "React.js",
              "Next.js",
              "Axios",
              "JWT",
              "Postman",
              "Jest",
              "Supertest",
            ].map((t) => (
              <span className="skill-tag" key={t}>
                {t}
              </span>
            ))}
          </div>
        </article>
      </Fade>
    </section>
  );
}
