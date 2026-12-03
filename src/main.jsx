import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  BarChart3,
  BrainCircuit,
  Code2,
  Database,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Menu,
  X,
  ChevronDown,
  Trophy,
  Users,
  Sparkles
} from "lucide-react";
import "./styles.css";

const projects = [
  {
    number: "01",
    title: "Food Recommendation System",
    type: "Data Science · Final Thesis",
    description:
      "A web-based daily food recommendation system that considers nutritional requirements and a daily food budget. The research explores a hybrid mechanism using knowledge-based filtering, MILP/PuLP optimization, and GRU.",
    tags: ["Python", "MILP", "PuLP", "GRU", "Pandas"],
    accent: "orange",
  },
  {
    number: "02",
    title: "Machine Learning Projects",
    type: "Machine Learning · Asah by Dicoding",
    description:
      "Hands-on machine learning work covering data processing, model training, evaluation, and practical case studies as part of the Asah Machine Learning Cohort.",
    tags: ["Python", "Machine Learning", "Data Processing", "Evaluation"],
    accent: "purple",
  },
  {
    number: "03",
    title: "Data & Application Projects",
    type: "Development · Academic Projects",
    description:
      "Academic and personal projects across data processing, application development, website creation, and UI/UX design, combining analytical thinking with practical implementation.",
    tags: ["Python", "SQL", "JavaScript", "HTML/CSS", "Figma"],
    accent: "blue",
  },
];

const skills = [
  ["Python", "Programming"],
  ["SQL", "Data"],
  ["JavaScript", "Web"],
  ["C++", "Programming"],
  ["HTML / CSS", "Web"],
  ["Java", "Programming"],
  ["PHP", "Web"],
  ["Excel", "Data"],
  ["Figma", "Design"],
  ["Canva", "Design"],
  ["Google Colab", "Data"],
  ["MATLAB", "Data"],
];

/* =========================
   EXPERIENCE
   ========================= */

const experiences = [
  {
    date: "Aug 2025 — Dec 2025",
    title: "Machine Learning Cohort",
    company: "Asah by Dicoding",
    text:
      "Learned machine learning concepts from foundational principles to practical applications, including Python, data processing, model training, evaluation, and a capstone project.",
    images: ["/asah.png"],
  },
  {
    date: "Mar 2023 — Jul 2025",
    title: "Coding Teacher",
    company: "Cube Apartments",
    text:
      "Guided students through programming fundamentals, hands-on practice, coding exercises, project-based learning, and problem solving.",
    images: ["/teacher coding.png"],
  },
  {
    date: "Jan 2025 — Dec 2025",
    title: "Vice Chairman",
    company: "Engineering Technopreneur Community",
    text:
      "Supported organizational coordination, publication and documentation activities, and the implementation of organizational programs.",
  },
  {
    date: "Jan 2024 — Dec 2024",
    title: "Internal Public Relations",
    company: "HMTI Udayana",
    text:
      "Managed student information, published Information Technology content, and helped maintain organizational social media.",
  },
];

const achievements = [
  "1st Place — Mahasiswa Berprestasi in Information Technology, Faculty of Engineering, Udayana University (2024)",
  "1st Place — Mercu Buana University Poster Competition (2024)",
  "2nd Place — Youth Ideas Poster Competition, Lambung Mangkurat University",
];

function App() {
  const [open, setOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);

  const go = (id) => {
    setOpen(false);

    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <div className="site">

      {/* =========================
          NAVIGATION
      ========================= */}

      <header className="nav">
        <div className="nav-inner">

          <button
            className="brand"
            onClick={() => go("home")}
            aria-label="Go home"
          >
            <span className="brand-mark">Y</span>
            <span>Yohani.</span>
          </button>

          <nav className={open ? "nav-links open" : "nav-links"}>
            <button onClick={() => go("about")}>
              About
            </button>

            <button onClick={() => go("projects")}>
              Projects
            </button>

            <button onClick={() => go("experience")}>
              Experience
            </button>

            <button onClick={() => go("skills")}>
              Skills
            </button>

            <button
              onClick={() => go("contact")}
              className="nav-cta"
            >
              Let's talk <ArrowUpRight size={16} />
            </button>
          </nav>

          <button
            className="menu-btn"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X /> : <Menu />}
          </button>

        </div>
      </header>

      <main>

       
        {/* =========================
            HERO
        ========================= */}

        <section id="home" className="hero">
          <div className="hero-grid">

            <div className="hero-copy">

              <div className="eyebrow">
                <span></span>
                INFORMATION TECHNOLOGY · DATA SCIENCE
              </div>

              <h1>
                Turning data into
                <em> meaningful ideas.</em>
              </h1>

              <p className="hero-text">
                Hi, I'm <strong>Yohani Yuviena Sianipar</strong> — an
                Information Technology student at Udayana University
                interested in Data Analytics, Data Science, and technology
                development.
              </p>

              <div className="hero-actions">

                <button
                  className="primary-btn"
                  onClick={() => go("projects")}
                >
                  View my work
                  <ArrowUpRight size={18} />
                </button>

                <button
                  className="text-btn"
                  onClick={() => go("about")}
                >
                  More about me
                  <ChevronDown size={17} />
                </button>

              </div>

              <div className="quick-stats">

                <div>
                  <b>3.77</b>
                  <span>GPA / 4.00</span>
                </div>

                <div>
                  <b>2023</b>
                  <span>Udayana University</span>
                </div>

                <div>
                  <b>3+</b>
                  <span>Achievement Awards</span>
                </div>

              </div>

            </div>

            {/* HERO VISUAL - TANPA FOTO PROFIL */}

            <div className="hero-visual">

              <div className="data-board">

                <div className="board-header">
                  <span>DATA ANALYTICS / 01</span>
                  <span>MY WORKSPACE</span>
                </div>

                <div className="board-title">
                  <span>EXPLORING DATA</span>
                  <h3>
                    Turning numbers
                    <br />
                    into insights.
                  </h3>
                </div>

                <div className="board-chart">

                  <div className="chart-heading">
                    <BarChart3 size={18} />
                    <span>DATA OVERVIEW</span>
                  </div>

                  <div className="chart-bars">
                    {[42, 68, 52, 85, 62, 96, 73, 88].map((height, i) => (
                      <div
                        key={i}
                        className="chart-bar"
                        style={{ height: `${height}%` }}
                      />
                    ))}
                  </div>

                  <div className="chart-labels">
                    <span>JAN</span>
                    <span>FEB</span>
                    <span>MAR</span>
                    <span>APR</span>
                    <span>MAY</span>
                    <span>JUN</span>
                    <span>JUL</span>
                    <span>AUG</span>
                  </div>

                </div>

                <div className="board-skills">

                  <div>
                    <Database size={17} />
                    <span>Data Analytics</span>
                  </div>

                  <div>
                    <BrainCircuit size={17} />
                    <span>Machine Learning</span>
                  </div>

                  <div>
                    <Code2 size={17} />
                    <span>Development</span>
                  </div>

                </div>

                <div className="board-footer">
                  <span>BASED IN INDONESIA</span>
                  <span>FOCUS: DATA SCIENCE</span>
                </div>

              </div>

              <div className="circle-word">
                CREATE · ANALYZE · LEARN · CREATE · ANALYZE · LEARN ·
              </div>

            </div>

          </div>
        </section>


        
        {/* =========================
            ABOUT
        ========================= */}

        <section id="about" className="section about">

          <div className="section-label">
            01 / ABOUT
          </div>

          <div className="about-grid">

            {/* LEFT: HEADING + PROFILE PHOTO */}

            <div className="about-profile">

              <h2>
                Curious by nature,
                <br />
                <span>practical by approach.</span>
              </h2>

              <div className="about-photo-wrapper">
                <img
                  src="/Profile.jpeg"
                  alt="Yohani Yuviena Sianipar"
                  className="about-photo"
                />

                <span className="about-photo-caption">
                  A LITTLE INTRODUCTION — YOHANI
                </span>
              </div>

            </div>

            {/* RIGHT: DESCRIPTION */}

            <div className="about-copy">

              <p>
                I enjoy exploring how technology and data can be turned
                into useful, understandable solutions. My academic journey
                has taken me through data processing, machine learning,
                application development, website creation, and UI/UX design.
              </p>

              <p>
                Beyond technical work, I have experience teaching coding,
                coordinating teams, organizing events, and public speaking.
                I value clear communication, teamwork, and continuous learning.
              </p>

              <div className="about-links">

                <a
                  href="https://www.linkedin.com/in/yohani-yuviena/"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                  <ExternalLink size={15} />
                </a>

                <a href="mailto:yuvienayohani22@gmail.com">
                  Email
                  <ExternalLink size={15} />
                </a>

              </div>

            </div>

          </div>

        </section>


        {/* =========================
            PROJECTS
        ========================= */}

        <section id="projects" className="section projects">

          <div className="section-head">

            <div>

              <div className="section-label">
                02 / SELECTED WORK
              </div>

              <h2>
                Projects that I’m
                <span> building.</span>
              </h2>

            </div>

            <p>
              A few areas where I combine data, technology, and problem solving.
            </p>

          </div>

          <div className="project-list">

            {projects.map((project) => (

              <button
                key={project.number}
                className={`project-card ${project.accent}`}
                onClick={() => setActiveProject(project)}
              >

                <div className="project-number">
                  {project.number}
                </div>

                <div className="project-info">

                  <span>{project.type}</span>

                  <h3>{project.title}</h3>

                  <p>{project.description}</p>

                  <div className="tag-row">

                    {project.tags.map((tag) => (
                      <span key={tag}>
                        {tag}
                      </span>
                    ))}

                  </div>

                </div>

                <div className="project-arrow">
                  <ArrowUpRight />
                </div>

              </button>

            ))}

          </div>

        </section>

        {/* =========================
            EXPERIENCE + DOCUMENTATION
        ========================= */}

        <section id="experience" className="section experience">

          <div className="section-label">
            03 / EXPERIENCE
          </div>

          <div className="experience-grid">

            <div>
              <h2>
                Things I’ve
                <br />
                <span>learned by doing.</span>
              </h2>
            </div>

            <div className="timeline">

              {experiences.map((item) => (

                <div
                  className="timeline-item"
                  key={item.title + item.company}
                >

                  <div className="timeline-dot"></div>

                  <div className="timeline-date">
                    {item.date}
                  </div>

                  <h3>
                    {item.title}
                  </h3>

                  <b>
                    {item.company}
                  </b>

                  <p>
                    {item.text}
                  </p>

                  {/* DOCUMENTATION GALLERY */}

                  {item.images && item.images.length > 0 && (

                    <div className="experience-gallery">

                      {item.images.map((image, index) => (

                        <img
                          key={image}
                          src={image}
                          alt={`${item.title} documentation ${index + 1}`}
                        />

                      ))}

                    </div>

                  )}

                </div>

              ))}

            </div>

          </div>

        </section>

        {/* =========================
            SKILLS
        ========================= */}

        <section id="skills" className="section skills">

          <div className="section-label">
            04 / SKILLS
          </div>

          <div className="skills-grid">

            <div>
              <h2>
                Tools I use
                <br />
                <span>to make things work.</span>
              </h2>
            </div>

            <div className="skill-cloud">

              {skills.map(([name, type], i) => (

                <div
                  className="skill-pill"
                  key={name}
                >

                  <span className="skill-icon">

                    {i % 3 === 0 ? (
                      <Database size={16} />
                    ) : i % 3 === 1 ? (
                      <Code2 size={16} />
                    ) : (
                      <Sparkles size={16} />
                    )}

                  </span>

                  <span>
                    {name}
                  </span>

                  <small>
                    {type}
                  </small>

                </div>

              ))}

            </div>

          </div>

        </section>

        {/* =========================
            ACHIEVEMENTS
        ========================= */}

        <section className="section achievements">

          <div className="achievement-box">

            <div className="trophy">
              <Trophy size={30} />
            </div>

            <div>

              <div className="section-label">
                A LITTLE PROOF
              </div>

              <h2>
                Achievements & leadership
              </h2>

              <div className="achievement-list">

                {achievements.map((achievement, i) => (

                  <div key={i}>

                    <span>
                      0{i + 1}
                    </span>

                    <p>
                      {achievement}
                    </p>

                  </div>

                ))}

              </div>

            </div>

          </div>

        </section>

        {/* =========================
            CONTACT
        ========================= */}

        <section id="contact" className="contact">

          <div className="contact-inner">

            <div className="section-label">
              05 / CONTACT
            </div>

            <h2>
              Have a project,
              <br />
              <em>idea, or opportunity?</em>
            </h2>

            <p>
              I'm always open to learning, collaborating, and building
              something useful.
            </p>

            <a
              className="primary-btn big"
              href="mailto:yuvienayohani22@gmail.com"
            >
              Get in touch
              <ArrowUpRight size={20} />
            </a>

            <div className="contact-socials">

              <a href="mailto:yuvienayohani22@gmail.com">
                <Mail size={17} />
                yuvienayohani22@gmail.com
              </a>

              <a
                href="https://www.linkedin.com/in/yohani-yuviena/"
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={17} />
                LinkedIn
              </a>

            </div>

          </div>

        </section>

      </main>

      {/* =========================
          FOOTER
      ========================= */}

      <footer>

        <span>
          © 2026 Yohani Yuviena Sianipar
        </span>

        <span>
          Built with curiosity & code.
        </span>

      </footer>

      {/* =========================
          PROJECT MODAL
      ========================= */}

      {activeProject && (

        <div
          className="modal-backdrop"
          onClick={() => setActiveProject(null)}
        >

          <div
            className="modal"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              className="modal-close"
              onClick={() => setActiveProject(null)}
            >
              <X />
            </button>

            <span>
              {activeProject.type}
            </span>

            <h2>
              {activeProject.title}
            </h2>

            <p>
              {activeProject.description}
            </p>

            <div className="tag-row">

              {activeProject.tags.map((tag) => (
                <span key={tag}>
                  {tag}
                </span>
              ))}

            </div>

            <div className="modal-note">
              Project details can be connected here later — GitHub
              repository, demo, screenshots, or case study.
            </div>

          </div>

        </div>

      )}

    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <App />
);
