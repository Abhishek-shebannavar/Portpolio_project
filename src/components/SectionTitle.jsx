import { Fade } from "react-awesome-reveal";
export default function SectionTitle({ eyebrow, title, description }) {
  return (
    <Fade triggerOnce direction="up">
      <div className="section-heading">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {description && <p className="section-description">{description}</p>}
      </div>
    </Fade>
  );
}
