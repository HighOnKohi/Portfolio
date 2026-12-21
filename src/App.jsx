import { useState } from "react";
import adstraImage from "./res/adstra-card.jpeg";
import docudashImage from "./res/docudash-card.jpeg";
import monolithImage from "./res/monolith-card.jpeg";
import visualingoImage from "./res/visualingo-card.jpeg";

const formspreeEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;

const projects = [
  {
    number: "01",
    category: "ADMISSIONS & INVENTORY",
    title: "ADSTRA",
    summary: "An all-in-one admissions tracking system built for Siena College of Taytay to streamline monthly schedules, manage school inventory, and track key statistics at a glance.",
    type: "React · Firebase",
    href: "https://github.com/HighOnKohi/",
    image: adstraImage,
  },
  {
    number: "02",
    category: "AI & ACCESSIBILITY",
    title: "Visualingo",
    summary: "An interactive sign language training app that uses real-time camera recognition to track steady handshapes and dynamic movements, making FSL learning accessible and engaging.",
    type: "Computer Vision · EdTech",
    href: "https://github.com/HighOnKohi/",
    image: visualingoImage,
  },
  {
    number: "03",
    category: "HOSPITALITY & POS",
    title: "Monolith POS",
    summary: "An all-in-one restaurant POS featuring interactive floor plan management, QR table ordering, and unified kitchen and service interfaces.",
    type: "Full-Stack · Web App",
    href: "https://github.com/HighOnKohi/",
    image: monolithImage,
  },
  {
    number: "04",
    category: "CIVIC TECH",
    title: "DocuDash",
    summary: "An efficient barangay document request and queue management system that simplifies processing, tracking, and counter pickup for local communities and administrators.",
    type: "Queue Management · Web Portal",
    href: "https://github.com/HighOnKohi/",
    image: docudashImage,
  },
];

function GlassCard({ as: Element = "div", className = "", children, ...props }) {
  return (
    <Element className={`glass-panel ${className}`} {...props}>
      {children}
    </Element>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label="Vincent Gutierrez, home">VG<span>.</span></a>
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="site-nav"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span className="menu-toggle-label">Menu</span>
        <span className="menu-icon" aria-hidden="true" />
      </button>
      <nav className={`site-nav${menuOpen ? " is-open" : ""}`} id="site-nav" aria-label="Main navigation">
        <a href="#about" onClick={closeMenu}>About</a>
        <a href="#work" onClick={closeMenu}>Work</a>
        <a href="#contact" onClick={closeMenu}>Contact</a>
        <a className="nav-cta" href="#contact" onClick={closeMenu}>Let&apos;s talk <span aria-hidden="true">↗</span></a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero section-wrap" id="top" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow"><span className="status-dot" />AVAILABLE FOR INTERNSHIPS &amp; SELECT PROJECTS</p>
        <h1 id="hero-title">Thoughtful digital work,<br /><span>made with intention.</span></h1>
        <p className="hero-intro">I’m <strong>Vincent Gutierrez</strong> — a Computer Science student and aspiring software developer who turns real-world problems into clear, practical web and mobile applications. I care about clean architecture, the people using what I build, and doing the work well.</p>
        <div className="hero-actions">
          <a className="button button-dark" href="#work">Explore my work <span aria-hidden="true">↓</span></a>
          <a className="text-link" href="#contact">Get in touch <span aria-hidden="true">↗</span></a>
        </div>
        <div className="hero-meta">
          <span>Based in Taytay, Rizal, PH</span>
          <span className="meta-divider" aria-hidden="true" />
          <span>Working worldwide</span>
        </div>
      </div>
      <div className="hero-art" aria-label="Abstract geometric illustration" role="img">
        <div className="art-orbit orbit-one" />
        <div className="art-orbit orbit-two" />
        <div className="art-sun" />
        <div className="art-block block-one" />
        <div className="art-block block-two" />
        <span className="art-caption">A little structure.<br />A lot of curiosity.</span>
        <span className="art-index">01 / 04</span>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section-wrap about-section" id="about" aria-labelledby="about-title">
      <div className="section-heading">
        <p className="eyebrow">01 — A little about me</p>
        <h2 id="about-title">Good work starts<br />with <span>good questions.</span></h2>
      </div>
      <div className="about-content">
        <p className="about-lead">I like making complicated systems feel simple — and making everyday tools feel considered.</p>
        <p className="body-copy">I’m a Computer Science student at Siena College of Taytay with a strong interest in software development, system architecture, and database management. From building real-time sign language training tools to developing administrative, POS, and community management platforms, I blend thoughtful problem-solving with a hands-on approach to create software that feels useful, reliable, and human-centered.</p>
        <div className="skills">
          <span>What I do</span>
          <ul aria-label="Areas of expertise">
            <li>Full-Stack Web &amp; Mobile</li>
            <li>System &amp; DB Architecture</li>
            <li>Linux &amp; Networking</li>
            <li>React, TS &amp; JS</li>
            <li>Firebase &amp; Supabase</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <a className="project-visual" href={project.href} aria-label={`View ${project.title} on GitHub`} target="_blank" rel="noreferrer">
        <span className="visual-label">{project.number} / {project.category}</span>
        <img className="project-image" src={project.image} alt={`${project.title} desktop and mobile interface`} />
        <span className="visual-arrow" aria-hidden="true">↗</span>
      </a>
      <div className="project-info">
        <div><h3>{project.title}</h3><p>{project.summary}</p></div>
        <span className="project-type">{project.type}</span>
      </div>
    </article>
  );
}

function Work() {
  return (
    <section className="work-section" id="work" aria-labelledby="work-title">
      <div className="section-wrap">
        <div className="work-heading">
          <div className="section-heading">
            <p className="eyebrow">02 — Selected work</p>
            <h2 id="work-title">A few things<br /><span>I’ve made.</span></h2>
          </div>
          <p className="work-note">A selection of web and mobile applications I’ve built—each starting with a real problem worth solving.</p>
        </div>
        <div className="project-grid">
          {projects.map((project) => <ProjectCard key={project.number} project={project} />)}
        </div>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="education-section section-wrap" aria-labelledby="education-title">
      <p className="eyebrow" id="education-title">Education &amp; background</p>
      <div className="education-grid">
        <article>
          <p className="education-years">2023 – 2027</p>
          <h3>Siena College of Taytay</h3>
          <p className="education-program">BS in Computer Science</p>
          <p>Focused on full-stack web and mobile application development, relational database design, and software engineering.</p>
        </article>
        <article>
          <p className="education-years">2021 – 2023</p>
          <h3>Batangas Eastern Colleges</h3>
          <p className="education-program">Senior High School — ICT Strand</p>
          <p>Built foundational skills in programming logic, computer hardware, office productivity systems, and structured problem-solving.</p>
        </article>
      </div>
    </section>
  );
}

function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionMessage, setSubmissionMessage] = useState(
    formspreeEndpoint ? "" : "The form isn't connected yet. Please email me directly."
  );

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;

    if (!formspreeEndpoint) {
      setSubmissionMessage("The form isn't connected yet. Please email me directly.");
      return;
    }

    setIsSubmitting(true);
    setSubmissionMessage("");

    try {
      const response = await fetch(formspreeEndpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });

      if (!response.ok) {
        setSubmissionMessage(
          response.status === 429
            ? "Too many submissions right now. Please try again later or email me directly."
            : "Your message couldn't be sent. Please try again or email me directly."
        );
        return;
      }

      form.reset();
      setSubmissionMessage("Thanks for reaching out. Your message has been sent.");
    } catch (error) {
      console.error("Contact form submission failed:", error);
      setSubmissionMessage("Your message couldn't be sent. Please check your connection or email me directly.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="contact-section section-wrap" id="contact" aria-labelledby="contact-title">
      <div className="contact-copy">
        <p className="eyebrow">03 — Your turn</p>
        <h2 id="contact-title">Have something<br />good in <span>mind?</span></h2>
        <p className="body-copy">I’m always happy to hear about internship opportunities, thoughtful projects, or just say hello.</p>
        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Name
            <input name="name" type="text" autoComplete="name" maxLength="120" required />
          </label>
          <label>
            Email
            <input name="email" type="email" autoComplete="email" maxLength="254" required />
          </label>
          <label>
            Message
            <textarea name="message" rows="5" maxLength="5000" required />
          </label>
          <div className="form-honeypot" aria-hidden="true">
            <label>
              Leave this field empty
              <input name="_gotcha" type="text" tabIndex="-1" autoComplete="off" />
            </label>
          </div>
          <button className="button button-dark contact-submit" type="submit" disabled={isSubmitting || !formspreeEndpoint}>
            {isSubmitting ? "Sending…" : "Send message"} <span aria-hidden="true">↗</span>
          </button>
          <p className="form-status" role="status" aria-live="polite">{submissionMessage}</p>
        </form>
        <a className="contact-email" href="mailto:vincent.marcial.gutierrez@gmail.com">vincent.marcial.gutierrez@gmail.com <span aria-hidden="true">↗</span></a>
      </div>
      <GlassCard className="contact-side">
        <span className="contact-mark" aria-hidden="true">✳</span>
        <p>Good things happen<br />when we talk.</p>
        <div className="social-links">
          <a href="https://github.com/HighOnKohi/" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
          <a href="https://www.linkedin.com/in/vincent-gutierrez-4700753b0/" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
          <a href="mailto:vincent.marcial.gutierrez@gmail.com">Email <span aria-hidden="true">↗</span></a>
        </div>
      </GlassCard>
    </section>
  );
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <section className="intro-strip" aria-label="Introduction">
          <div className="section-wrap strip-inner">
            <span className="strip-label">A few things I bring</span>
            <p>Curiosity <span>✳</span> Craft <span>✳</span> Clear thinking <span>✳</span> Good energy</p>
          </div>
        </section>
        <About />
        <Work />
        <Education />
        <Contact />
      </main>
      <footer className="site-footer">
        <div className="section-wrap footer-inner">
          <a className="wordmark" href="#top" aria-label="Back to top">VG<span>.</span></a>
          <p>Designed with care. Built for the web.</p>
          <p>© {new Date().getFullYear()} Vincent Marcial Gutierrez</p>
        </div>
      </footer>
    </>
  );
}
