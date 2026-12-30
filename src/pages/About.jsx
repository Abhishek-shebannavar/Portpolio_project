import SectionTitle from "../components/SectionTitle";
import { Fade } from "react-awesome-reveal";
const skillGroups = [
  ["Programming", "Python", "C", "JavaScript", "TypeScript"],
  ["Frontend", "React.js", "HTML", "CSS", "Tailwind CSS"],
  ["Backend", "Django", "Node.js", "REST APIs", "JWT Authentication"],
  ["GenAI & LLMs", "Generative AI", "Prompt Engineering", "LLM Integration"],
  ["Databases & Cloud", "MySQL", "AWS EC2", "Git", "GitHub", "Vercel"],
  ["Testing & Core CS", "Postman", "VS Code", "DSA", "OOP", "DBMS"],
];
export default function About() {
  return (
    <section className="content-page" id="about">
      <SectionTitle
        eyebrow="02 / PROFILE"
        title="Profile"
      />
      <div className="about-layout">
        <Fade triggerOnce className="panel about-card">
          <p className="profile-lead">
            Hi, I&apos;m Abhishek Shebannavar, a Computer Science and
            Engineering graduate from SDM College of Engineering and
            Technology, Dharwad, with a CGPA of 8.52. I&apos;m a passionate
            Python Full-Stack Developer with hands-on experience in developing
            web applications, building secure REST APIs, and integrating
            AI-powered solutions. My technical expertise includes Python,
            Django, React.js, Next.js, Node.js, JavaScript, and TypeScript.
            During my internship, I worked on real-world backend services, API
            development, authentication, and frontend modules. I also developed
            an AI Voice Recruiter System using Generative AI and LLMs to
            automate resume screening, candidate evaluation, and voice
            interviews. I enjoy learning new technologies, solving challenging
            problems, and building scalable, efficient, and user-friendly
            applications.
          </p>
        </Fade>
        <div className="panel education-card">
          <p className="card-label">03 / EDUCATION</p>
          <h2>Academic journey</h2>
          <div className="timeline">
            {[
              [
                "2022 – 2026",
                "SDM College of Engineering and Technology, Dharwad",
                "Bachelor of Engineering · Computer Science",
                "CGPA: 8.52",
              ],
              [
                "2020 – 2022",
                "Poorna PU Science College, Dharwad",
                "Pre University",
                "97%",
              ],
              [
                "2019 – 2020",
                "Holy Cross Convent School, Bidi",
                "SSLC",
                "87.04%",
              ],
            ].map(([date, school, course, score]) => (
              <div className="timeline-item" key={date}>
                <span className="timeline-date">{date}</span>
                <h3>{school}</h3>
                <p>{course}</p>
                <b className="orange-text">{score}</b>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="skills-section">
        <p className="eyebrow">MY TOOLKIT</p>
        <h2>Technical skills</h2>
        <div className="skills-grid">
          {skillGroups.map(([group, ...items], i) => (
            <Fade triggerOnce delay={i * 60} key={group}>
              <article className="skill-card">
                <h3>{group}</h3>
                <div className="tag-list">
                  {items.map((item) => (
                    <span className="skill-tag" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            </Fade>
          ))}
        </div>
      </div>
    </section>
  );
}
