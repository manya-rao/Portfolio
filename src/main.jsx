import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Phone,
  Code2, BrainCircuit, Database, Menu, X, ExternalLink
} from "lucide-react";
import "./style.css";

const projects = [
  {
    name: "UPI Fraud Shield",
    type: "FINTECH · ARTIFICIAL INTELLIGENCE",
    desc: "A fraud-detection platform combining machine-learning models with payment-intent verification to help identify suspicious UPI transactions.",
    tags: ["Python", "XGBoost", "Isolation Forest", "SHAP", "Streamlit", "FastAPI"],
    link: "https://github.com/manya-rao/upi-fraud-shield"
  },
  {
    name: "TRINETRA",
    type: "DIGITAL TRUST · PROVENANCE",
    desc: "An AI-assisted image verification concept that examines image origin, visual modifications and possible synthetic generation.",
    tags: ["React", "Python", "FastAPI", "OpenCV", "Machine Learning"],
    link: "https://github.com/manya-rao"
  },
  {
    name: "MATRIQ",
    type: "HEALTHTECH · AI CONCEPT",
    desc: "A postpartum recovery companion prototype with recovery check-ins, wellbeing tracking, trend visualisation and care planning.",
    tags: ["Next.js", "TypeScript", "Supabase", "PostgreSQL"],
    link: "https://github.com/manya-rao"
  },
  {
    name: "DRISHTI",
    type: "SMART CAMPUS · MONITORING",
    desc: "A smart-classroom monitoring and energy-wastage alert system concept bringing classroom activity and energy insights into one dashboard.",
    tags: ["React", "Vite", "JavaScript", "Recharts", "Lucide"],
    link: "https://github.com/manya-rao/DRISHTI-Frontend"
  },
  {
    name: "VyaparVision",
    type: "BUSINESS · WEB APPLICATION",
    desc: "A business-focused digital solution concept designed to present useful information through a clear, accessible interface.",
    tags: ["React", "Vite", "Supabase"],
    link: "https://github.com/manya-rao"
  },
  {
    name: "College Management System",
    type: "DATABASE · WEB DEVELOPMENT",
    desc: "A college management project demonstrating database design and frontend integration for organising academic information.",
    tags: ["SQL", "DBMS", "HTML", "CSS"],
    link: "https://github.com/manya-rao"
  }
];

const skillGroups = [
  { title: "Programming", detail: "Languages and foundations", items: ["Python", "C", "C++"], Icon: Code2 },
  { title: "Web development", detail: "Building user-facing applications", items: ["HTML", "CSS", "JavaScript", "React"], Icon: BrainCircuit },
  { title: "Data & AI", detail: "Working with data and models", items: ["SQL", "Machine Learning", "Data Analysis"], Icon: Database }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#home" onClick={closeMenu}>M<span>.</span>R</a>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={menuOpen ? "navigation is-open" : "navigation"}>
          {["About", "Skills", "Projects", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
          ))}
          <a className="nav-contact" href="mailto:kmanyarao6@gmail.com" onClick={closeMenu}>
            Let's talk <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero page-width" id="home">
          <div className="hero-content">
            
            <p className="greeting">Hello, I'm</p>
            <h1>K Manya <span>Rao.</span></h1>
            <h2>AI & Data Science undergraduate <span>with a builder's mindset.</span></h2>
            <p className="intro">
              I enjoy turning ideas into practical technology. I'm learning by building,
              exploring data and working on projects that solve real-world problems.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={16} /></a>
              <a className="button button-outline" href="mailto:kmanyarao6@gmail.com">Get in touch <Mail size={20} /></a>
            </div>
            <div className="social-links">
              <a href="https://github.com/manya-rao" target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
              <a href="https://www.linkedin.com/in/k-manya-rao-b19ba9329" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
              <a href="mailto: kmanyarao6@gmail.com" aria-label="Email"><Mail size={20} /></a>
            </div>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="paper-grid" />
            <div className="visual-ring ring-one" />
            <div className="visual-ring ring-two" />
            <div className="visual-center">
              <BrainCircuit size={61} strokeWidth={1.15} />
              <span>IDEAS INTO IMPACT</span>
            </div>
            <span className="note note-one">AI / ML</span>
            <span className="note note-two">DATA</span>
            <span className="note note-three">BUILD · LEARN · GROW</span>
          </div>
          <a className="scroll-note" href="#about"><ArrowDown size={14} /> SCROLL TO EXPLORE</a>
        </section>

        <section className="section page-width" id="about">
          <p className="section-kicker">01 / A LITTLE ABOUT ME</p>
          <div className="section-title-row">
            <h2>Curious by nature.<br /><span>Practical by choice.</span></h2>
            <p>I believe good technology starts with understanding the problem.</p>
          </div>
          <div className="about-layout">
            <div className="about-copy">
              <p>
                I'm pursuing a <strong>B.E. in Artificial Intelligence and Data Science</strong>
                at Shri Madhwa Vadiraja Institute of Technology and Management (SMVITM).
              </p>
              <p>
                My interests include artificial intelligence, machine learning, data-driven
                applications and software development. I enjoy collaborating on ideas and
                learning through hands-on projects.
              </p>
              <p>
                I'm looking forward to opportunities where I can contribute, learn from
                experienced people and grow as an engineer.
              </p>
            </div>
            <aside className="education-card">
              <p className="card-overline">EDUCATION</p>
              <div className="degree">B.E.</div>
              <h3>Artificial Intelligence<br />& Data Science</h3>
              <p className="college">Shri Madhwa Vadiraja Institute of Technology and Management</p>
              <div className="education-meta"><span>2024 — 2028</span><strong>CGPA 8.1</strong></div>
            </aside>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="page-width">
            <p className="section-kicker">02 / MY TOOLKIT</p>
            <div className="section-title-row">
              <h2>Things I'm <span>working with.</span></h2>
              <p>A growing foundation, strengthened through practice and projects.</p>
            </div>
            <div className="skills-grid">
              {skillGroups.map(({ title, detail, items, Icon }) => (
                <article className="skill-card" key={title}>
                  <div className="skill-icon"><Icon size={22} /></div>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                  <div className="tag-list">{items.map((item) => <span key={item}>{item}</span>)}</div>
                </article>
              ))}
            </div>
            <p className="skills-footnote">Also exploring frontend tools, APIs and applied AI workflows through hands-on work.</p>
          </div>
        </section>

        <section className="section page-width" id="projects">
          <p className="section-kicker">03 / SELECTED WORK</p>
          <div className="section-title-row">
            <h2>Some things I've <span>worked on.</span></h2>
            <p>Projects, prototypes and ideas developed through learning and collaboration.</p>
          </div>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <article className="project-card" key={project.name}>
                <div className="project-topline">
                  <span>0{index + 1}</span>
                  <a href={project.link} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} on GitHub`}><ArrowUpRight size={19} /></a>
                </div>
                <p className="project-type">{project.type}</p>
                <h3>{project.name}</h3>
                <p className="project-description">{project.desc}</p>
                <div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                <a className="project-link" href={project.link} target="_blank" rel="noreferrer">
                  View project <ExternalLink size={14} />
                </a>
              </article>
            ))}
          </div>
          <p className="project-note">Some links currently lead to the GitHub profile; individual repository links can be added when confirmed.</p>
        </section>

        <section className="section page-width contact-section" id="contact">
          <p className="section-kicker">04 / GET IN TOUCH</p>
          <div className="contact-panel">
            <div className="contact-message">
              <p className="eyebrow">HAVE AN OPPORTUNITY IN MIND?</p>
              <h2>Let's make something<br /><span>worthwhile.</span></h2>
              <p>I'm open to connecting, exploring internships, jobs and learning about opportunities in AI, data science and software development.</p>
            </div>
            <div className="contact-list">
              <a href="mailto: kmanyarao6@gmail.com"><Mail /> <span>kmanyarao6@gmail.com</span><ArrowUpRight /></a>
              <a href="tel:+917348877036"><Phone /> <span>+91 7348877036</span><ArrowUpRight /></a>
              <a href="https://www.linkedin.com/in/k-manya-rao-b19ba9329" target="_blank" rel="noreferrer"><Linkedin /> <span>LinkedIn</span><ArrowUpRight /></a>
              <a href="https://github.com/manya-rao" target="_blank" rel="noreferrer"><Github /> <span>GitHub</span><ArrowUpRight /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="wordmark" href="#home">M<span>.</span>R</a>
        <p>Made with care and curiosity.</p>
        <span>© {new Date().getFullYear()} K Manya Rao</span>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode><App /></React.StrictMode>
);