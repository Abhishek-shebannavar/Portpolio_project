import { Reveal, Fade } from "react-awesome-reveal";
import { keyframes } from "@emotion/react";
const nameReveal = keyframes`from{opacity:0;transform:translateY(35px) skewY(3deg)}to{opacity:1;transform:translateY(0) skewY(0)}`;
import { FiArrowUpRight, FiDownload } from "react-icons/fi";
export default function Home() {
  return (
    <section className="home-page" id="home">
      <div className="hero-copy">
        <Fade triggerOnce direction="up">
          <p className="eyebrow">
            <span className="status-dot" /> 01 / PYTHON FULL-STACK DEVELOPER
          </p>
        </Fade>
        <div
          className="hero-name"
          role="heading"
          aria-level="1"
          aria-label="Abhishek Shebannavar"
        >
          <Reveal
            cascade
            damping={0.12}
            duration={700}
            keyframes={nameReveal}
            triggerOnce
            className="name-line"
          >
            ABHISHEK
          </Reveal>
          <Reveal
            cascade
            damping={0.12}
            duration={700}
            keyframes={nameReveal}
            triggerOnce
            className="name-line surname"
          >
            SHEBANNAVAR
          </Reveal>
        </div>
        <Fade triggerOnce delay={180} direction="up">
          <h2 className="hero-role">
            Building useful products with <span>Python</span>, React & AI.
          </h2>
          <p className="hero-description">
            Python Full-Stack Developer and Computer Science graduate with
            hands-on experience building web applications, REST APIs, and
            AI-powered solutions.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              Explore projects <FiArrowUpRight />
            </a>
            <a
              href="/Abhishek-Shebannavar-Resume.pdf"
              className="btn btn-outline"
              target="_blank"
              rel="noreferrer"
            >
              Resume <FiDownload />
            </a>
          </div>
        </Fade>
      </div>
      <div className="hero-visual" aria-hidden="true">
        <svg className="student-scene" viewBox="0 0 520 400" role="presentation">
          <defs>
            <radialGradient id="scene-glow">
              <stop offset="0%" stopColor="#6d5dfc" stopOpacity=".28" />
              <stop offset="100%" stopColor="#6d5dfc" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="hoodie-fill" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#8174ff" />
              <stop offset="100%" stopColor="#5143ca" />
            </linearGradient>
            <linearGradient id="screen-fill" x1="0" x2="1">
              <stop offset="0%" stopColor="#142d43" />
              <stop offset="100%" stopColor="#1e5260" />
            </linearGradient>
          </defs>
          <ellipse cx="270" cy="225" rx="218" ry="168" fill="url(#scene-glow)" />
          <circle className="scene-spark scene-spark-one" cx="95" cy="125" r="5" />
          <circle className="scene-spark scene-spark-two" cx="423" cy="82" r="4" />
          <circle className="scene-spark scene-spark-three" cx="450" cy="230" r="6" />
          <path d="M151 162v92m0-65h24m-24 65h33" className="chair-line" />
          <path d="M153 243h85" className="chair-seat" />
          <path d="M169 252l-17 54m57-54 15 54" className="chair-line" />

          <rect x="331" y="87" width="133" height="174" rx="13" className="monitor-case" />
          <rect x="341" y="98" width="113" height="151" rx="7" fill="url(#screen-fill)" />
          <path d="M353 119h52m-52 13h78m-78 14h60m-60 25h72m-72 14h47" className="screen-code" />
          <path d="M353 207h28m-28 14h53" className="screen-code screen-code-accent" />
          <path className="screen-cursor" d="M413 207v12" />
          <path d="M388 261v27m-20 1h42" className="monitor-stand" />

          <path d="M216 185c-30 12-42 41-39 75l5 27h113l-5-65c-2-28-24-43-48-43z" fill="url(#hoodie-fill)" />
          <path d="M237 181v21c8 8 22 8 30 0v-22" fill="#e9a887" />
          <ellipse cx="252" cy="146" rx="39" ry="43" fill="#f4bd9b" />
          <path d="M213 144c-5-34 15-55 43-55 26 0 41 18 38 49-9-3-15-11-17-21-13 13-33 19-64 18z" fill="#302b48" />
          <path d="M290 146c7 2 8 12 1 16" fill="none" stroke="#df987b" strokeWidth="4" strokeLinecap="round" />
          <circle cx="269" cy="148" r="3" fill="#322942" />
          <path d="M269 166c6 4 12 3 16-1" fill="none" stroke="#a34d5b" strokeWidth="3" strokeLinecap="round" />
          <path d="M215 132c9-25 34-39 59-32" fill="none" stroke="#494069" strokeWidth="8" strokeLinecap="round" />

          <g className="typing-arm typing-arm-one">
            <path d="M267 222c24 6 42 21 61 49" fill="none" stroke="#f4bd9b" strokeWidth="17" strokeLinecap="round" />
            <path d="M322 270l20 7" fill="none" stroke="#f4bd9b" strokeWidth="12" strokeLinecap="round" />
          </g>
          <g className="typing-arm typing-arm-two">
            <path d="M223 226c30 8 55 25 78 48" fill="none" stroke="#e9ac8d" strokeWidth="15" strokeLinecap="round" />
            <path d="M292 269l19 9" fill="none" stroke="#e9ac8d" strokeWidth="11" strokeLinecap="round" />
          </g>

          <path d="M300 289h177l-20 17H283z" className="keyboard-base" />
          <path d="M318 294h133" className="keyboard-keys" />
          <path d="M108 307h366l-28 28H135z" className="desk-top" />
          <path d="M143 335v38m299-38v38" className="desk-leg" />
          <ellipse cx="286" cy="376" rx="163" ry="10" className="scene-shadow" />
        </svg>
      </div>
    </section>
  );
}
