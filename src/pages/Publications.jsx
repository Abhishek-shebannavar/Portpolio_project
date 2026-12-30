import { Fade } from "react-awesome-reveal";
import SectionTitle from "../components/SectionTitle";

export default function Publications() {
  return (
    <section className="content-page" id="publications">
      <SectionTitle
        eyebrow="06 / PUBLICATIONS"
        title="Publication"
        description="Research and published work."
      />
      <Fade triggerOnce>
        <article className="panel credential-card">
          <p className="card-label">MAY 2026</p>
          <h2>“Voice-Enabled AI System for Recruitment Automation”</h2>
          <p className="muted">
            Research paper published in Tanz Research Journal (UGC-CARE Group
            II), Vol. 12, Issue 5, May 2026.
          </p>
        </article>
      </Fade>
    </section>
  );
}
