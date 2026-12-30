import { Fade } from "react-awesome-reveal";
import SectionTitle from "../components/SectionTitle";

export default function Certificates() {
  return (
    <section className="content-page" id="certificates">
      <SectionTitle
        eyebrow="07 / CERTIFICATES"
        title="Certificates"
        description="Courses and professional learning."
      />
      <Fade triggerOnce>
        <article className="panel credential-card">
          <ul className="plain-list">
            <li>Cyber Security Course — Cisco Academic Program (2023)</li>
            <li>
              Data Science Course with Certification — Infosys Springboard
              (2025)
            </li>
            <li>Data Analytics Job Simulation — Deloitte (Forage)</li>
          </ul>
        </article>
      </Fade>
    </section>
  );
}
