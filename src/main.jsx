import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const projects = [
  {
    title: "Food Recommendation System",
    category: "Data Science · Final Thesis",
    description:
      "A daily food recommendation system that considers nutritional requirements and daily food budget using a hybrid optimization and machine learning approach.",
    tags: ["Python", "MILP", "PuLP", "GRU", "Pandas"],
  },
  {
    title: "Machine Learning Projects",
    category: "Machine Learning · Asah by Dicoding",
    description:
      "Machine learning projects developed during the Asah by Dicoding program, covering data preparation, model development, evaluation, and experimentation.",
    tags: ["Python", "Scikit-learn", "Google Colab"],
  },
  {
    title: "Data & Application Projects",
    category: "Programming · Data",
    description:
      "Various academic and personal projects involving data processing, programming, database management, and application development.",
    tags: ["Python", "SQL", "Java", "JavaScript"],
  },
];

const experiences = [
  {
    year: "Aug 2025 — Dec 2025",
    role: "Machine Learning Cohort",
    company: "Asah by Dicoding",
    description:
      "Developed machine learning skills through structured learning, hands-on projects, and practical data science workflows.",
  },
  {
    year: "Mar 2023 — Jul 2025",
    role: "Coding Teacher",
    company: "Cube Apartments",
    description:
      "Taught programming fundamentals and computational thinking through practical and interactive learning activities.",
  },
];

const achievements = [
  {
    rank: "01",
    title: "Mahasiswa Berprestasi",
    organization: "Faculty of Engineering, Udayana University",
    year: "2024",
  },
  {
    rank: "01",
    title: "Poster Competition",
    organization: "Mercu Buana University",
    year: "2024",
  },
  {
    rank: "02",
    title: "Youth Ideas Poster Competition",
    organization: "Lambung Mangkurat University",
    year: "2024",
  },
];

const skillGroups = [
  {
    title: "Programming",
    skills: ["Python", "SQL", "Java", "JavaScript", "PHP", "C++"],
  },
  {
    title: "Web & Development",
    skills: ["HTML", "CSS", "VS Code", "Android Studio"],
  },
  {
    title: "Data & Analytics",
    skills: ["Excel", "Google Colab", "MATLAB", "SQLyog"],
  },
  {
    title: "Design & Productivity",
    skills: ["Figma", "Canva", "PowerPoint", "Word"],
  },
];

function App() {
  const [activeProject, setActiveProject] = useState(null);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <div className="app">
      <header className="navbar">
        <button className="logo" onClick={() => scrollTo("home")}>
          YY<span>.</span>
        </button>

        <nav>
          <button onClick={() => scrollTo("about")}>About</button>
          <button onClick={() => scrollTo("projects")}>Projects</button>
          <button onClick={() => scrollTo("experience")}>Experience</button>
          <button onClick={() => scrollTo("contact")}>Contact</button>
        </nav>

        <button className="nav-contact" onClick={() => scrollTo("contact")}>
          Let&apos;s Connect
        </button>
      </header>

      <main>
        {/* HERO */}
        <section id="home" className="hero section">
          <div className="hero-content">
            <p className="eyebrow">HELLO, I&apos;M YOHANI</p>

            <h1>
              Turning data into
              <span> meaningful insights.</span>
            </h1>

            <p className="hero-description">
              Information Technology student at Udayana University with an
              interest in Data Science, Data Analytics, and technology
              development.
            </p>

            <div className="hero-actions">
              <button
                className="button button-dark"
                onClick={() => scrollTo("projects")}
              >
                View Projects
                <span>↗</span>
              </button>

              <a
                className="button button-light"
                href="mailto:yuvienayohani22@gmail.com"
              >
                Contact Me
              </a>
            </div>

            <div className="hero-meta">
              <div>
                <strong>3.77</strong>
                <span>GPA / 4.00</span>
              </div>
              <div>
                <strong>2023</strong>
                <span>Started at Udayana</span>
              </div>
              <div>
                <strong>Data</strong>
                <span>Current Focus</span>
              </div>
            </div>
          </div>

          <div className="hero-photo-wrap">
            <div className="photo-frame">
              <img src="/Profile.jpeg" alt="Yohani Yuviena Sianipar" />
            </div>

            <div className="photo-caption">
              <span>Based in Bali, Indonesia</span>
              <span>Available for opportunities</span>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="section about-section">
          <div className="section-heading">
            <p className="eyebrow">01 — ABOUT</p>
            <h2>A little about me.</h2>
          </div>

          <div className="about-grid">
            <div className="about-text">
              <p className="large-text">
                I&apos;m an Information Technology student who enjoys working
                with data and turning technical ideas into practical
                solutions.
              </p>

              <p>
                My current interests are focused on Data Science and Data
                Analytics, especially data processing, machine learning,
                recommendation systems, and analytical problem solving.
              </p>

              <p>
                I also enjoy learning through projects, competitions, and
                collaborative activities where technology can create something
                useful.
              </p>
            </div>

            <div className="info-card">
              <div className="info-item">
                <span>Education</span>
                <strong>Information Technology</strong>
                <small>Udayana University · 2023 — Present</small>
              </div>

              <div className="info-item">
                <span>Academic Performance</span>
                <strong>GPA 3.77 / 4.00</strong>
              </div>

              <div className="info-item">
                <span>Focus</span>
                <strong>Data Science & Analytics</strong>
              </div>

              <div className="info-item">
                <span>Location</span>
                <strong>Bali, Indonesia</strong>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="section projects-section">
          <div className="section-heading heading-row">
            <div>
              <p className="eyebrow">02 — SELECTED WORK</p>
              <h2>Projects I&apos;ve worked on.</h2>
            </div>

            <span className="section-number">03 PROJECTS</span>
          </div>

          <div className="projects-list">
            {projects.map((project, index) => (
              <article
                className={`project-card ${
                  index === 0 ? "featured-project" : ""
                }`}
                key={project.title}
              >
                <div className="project-number">0{index + 1}</div>

                <div className="project-content">
                  <p className="project-category">{project.category}</p>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>

                  <div className="tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>

                <button
                  className="project-arrow"
                  onClick={() => setActiveProject(project)}
                  aria-label={`View ${project.title}`}
                >
                  ↗
                </button>
              </article>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="section experience-section">
          <div className="section-heading">
            <p className="eyebrow">03 — EXPERIENCE</p>
            <h2>Where I&apos;ve learned.</h2>
          </div>

          <div className="timeline">
            {experiences.map((experience) => (
              <article className="timeline-item" key={experience.role}>
                <div className="timeline-year">{experience.year}</div>

                <div className="timeline-line">
                  <span></span>
                </div>

                <div className="timeline-content">
                  <p>{experience.company}</p>
                  <h3>{experience.role}</h3>
                  <span>{experience.description}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ACHIEVEMENTS */}
        <section className="section achievements-section">
          <div className="section-heading">
            <p className="eyebrow">04 — ACHIEVEMENTS</p>
            <h2>Milestones along the way.</h2>
          </div>

          <div className="achievement-grid">
            {achievements.map((achievement) => (
              <article className="achievement-card" key={achievement.title}>
                <span className="achievement-rank">{achievement.rank}</span>

                <div>
                  <p>{achievement.year}</p>
                  <h3>{achievement.title}</h3>
                  <span>{achievement.organization}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section className="section skills-section">
          <div className="section-heading">
            <p className="eyebrow">05 — SKILLS</p>
            <h2>Tools I work with.</h2>
          </div>

          <div className="skills-grid">
            {skillGroups.map((group) => (
              <div className="skill-group" key={group.title}>
                <h3>{group.title}</h3>

                <div className="skill-list">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="contact-section">
          <div className="contact-inner">
            <p className="eyebrow">06 — CONTACT</p>

            <h2>
              Let&apos;s build something
              <span> meaningful.</span>
            </h2>

            <p>
              Whether it&apos;s a project, collaboration, or opportunity, feel
              free to reach out.
            </p>

            <a
              className="contact-email"
              href="mailto:yuvienayohani22@gmail.com"
            >
              yuvienayohani22@gmail.com
              <span>↗</span>
            </a>

            <div className="social-links">
              <a
                href="https://www.linkedin.com/in/yohani-yuviena/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>

              <a href="mailto:yuvienayohani22@gmail.com">Email ↗</a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <span>© 2026 Yohani Yuviena Sianipar</span>
        <span>Designed & built with React</span>
      </footer>

      {/* PROJECT MODAL */}
      {activeProject && (
        <div
          className="modal-overlay"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setActiveProject(null)}
            >
              ×
            </button>

            <p className="project-category">{activeProject.category}</p>
            <h2>{activeProject.title}</h2>
            <p>{activeProject.description}</p>

            <div className="tags">
              {activeProject.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
