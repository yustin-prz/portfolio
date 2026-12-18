import React, { useEffect, useState } from 'react';
import { data } from './data';
import './App.css';

const SECTIONS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

function Section({ id, title, children }) {
  return (
    <section id={id} className="section">
      <h2 className="section-title">{title}</h2>
      <div className="section-body">{children}</div>
    </section>
  );
}

function ProjectActions({ p, onCaseStudy }) {
  return (
    <div className="project-actions">
      {p.demoUrl && <a href={p.demoUrl} target="_blank" rel="noreferrer" className="action action--primary">Live demo <span aria-hidden="true">↗</span></a>}
      {p.caseStudy && <button className="action" onClick={() => onCaseStudy(p)}>Case study</button>}
      <a href={p.url} target="_blank" rel="noreferrer" className="action">Code <span aria-hidden="true">↗</span></a>
    </div>
  );
}

export default function App() {
  const [activeNav, setActiveNav] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState('All');
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [caseStudyProject, setCaseStudyProject] = useState(null);
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(data.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  useEffect(() => {
    const handler = () => {
      let current = '';
      for (const { id } of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) current = id;
      }
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) current = SECTIONS[SECTIONS.length - 1].id;
      setActiveNav(current);
    };
    window.addEventListener('scroll', handler, { passive: true });
    handler();
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') { setCaseStudyProject(null); setSummaryOpen(false); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const nameParts = data.name.split(' ');
  const shortName = `${nameParts[0]} ${nameParts[2]}`;
  const filters = ['All', ...data.projectFilters];
  const filteredProjects = data.projects.filter(p => projectFilter === 'All' || p.category === projectFilter);
  // Projects with a live demo get the larger "featured" layout
  const featuredProjects = filteredProjects.filter(p => p.demoUrl);
  const otherProjects = filteredProjects.filter(p => !p.demoUrl);
  const countFor = f => (f === 'All' ? data.projects.length : data.projects.filter(p => p.category === f).length);
  const r = data.recruiterSummary;

  return (
    <div className="app">
      {/* NAV */}
      <nav className="nav">
        <div className="nav-inner">
          <a href="#top" className="nav-logo">{shortName}</a>
          <div className="nav-links">
            {SECTIONS.map(l => (
              <a key={l.id} href={`#${l.id}`} className={`nav-link ${activeNav === l.id ? 'nav-link--active' : ''}`}>{l.label}</a>
            ))}
            <button className="nav-summary" onClick={() => setSummaryOpen(v => !v)}>
              {summaryOpen ? 'Close summary' : 'Quick summary'}
            </button>
          </div>
          <button className="nav-menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu" aria-expanded={menuOpen}>
            <span /><span />
          </button>
        </div>
        {menuOpen && (
          <div className="nav-mobile">
            {SECTIONS.map(l => (
              <a key={l.id} href={`#${l.id}`} className="nav-mobile-link" onClick={() => setMenuOpen(false)}>{l.label}</a>
            ))}
            <button className="nav-mobile-link nav-mobile-summary" onClick={() => { setSummaryOpen(true); setMenuOpen(false); }}>
              Quick summary
            </button>
          </div>
        )}
      </nav>

      <main id="top" className="page">
        {/* HERO */}
        <header className="hero">
          <div className="hero-text">
            <p className="hero-kicker">{data.title} · {data.location}</p>
            <h1 className="hero-name">{shortName}</h1>
            <p className="hero-lead">
              I build data pipelines, automation and dashboards. Most recently I kept production
              Python scrapers running at Equifax; before that, at DHL Express, I rebuilt a manual
              Accounts Receivable process into an automated one, cutting its time by roughly 75%.
            </p>
            <p className="hero-status">Available now for roles in Costa Rica or remote.</p>
            <div className="hero-links">
              {data.resumeUrl && <a href={data.resumeUrl} target="_blank" rel="noreferrer" download className="btn">Download CV</a>}
              <a href="#projects" className="btn btn--outline">See my work</a>
              <span className="hero-social">
                <a href={data.linkedin} target="_blank" rel="noreferrer" className="social" aria-label="LinkedIn profile" title="LinkedIn">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" /></svg>
                  <span>LinkedIn</span>
                </a>
                <a href={data.github} target="_blank" rel="noreferrer" className="social" aria-label="GitHub profile" title="GitHub">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.6.2 2.9.1 3.2.8.8 1.3 1.9 1.3 3.1 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3Z" /></svg>
                  <span>GitHub</span>
                </a>
              </span>
            </div>
            <dl className="hero-facts">
              <div>
                <dt>Recent experience</dt>
                <dd>{data.experience.filter(e => e.company !== 'Freelance').map(e => e.company.replace(' Costa Rica', '')).join(' · ')}</dd>
              </div>
              <div>
                <dt>Education</dt>
                <dd>Software Engineering · UTN</dd>
              </div>
              <div>
                <dt>Languages</dt>
                <dd>Spanish · English C1</dd>
              </div>
            </dl>
          </div>
          <figure className="hero-photo">
            <picture>
              <source srcSet="/yustin.webp" type="image/webp" />
              <img src="/yustin.jpg" alt={`Portrait of ${data.name}`} width="640" height="800" />
            </picture>
            <figcaption>
              <span>{data.name}</span>
              <span>{data.location}</span>
            </figcaption>
          </figure>
        </header>

        {/* KEY NUMBERS */}
        <dl className="numbers">
          {data.impact.map((m, i) => (
            <div key={i} className="number">
              <dt className="number-label">{m.label}</dt>
              <dd className="number-value">{m.prefix === '-' ? '−' : (m.prefix || '')}{m.value}{m.suffix}</dd>
              <dd className="number-sub">{m.sub}</dd>
            </div>
          ))}
        </dl>

        {/* ABOUT */}
        <Section id="about" title="About">
          <p className="about-bio">{data.bio}</p>
          <dl className="facts">
            {data.about.map((c, i) => (
              <div key={i} className="fact">
                <dt>{c.title}</dt>
                <dd>{c.text}</dd>
              </div>
            ))}
          </dl>
        </Section>

        {/* EXPERIENCE */}
        <Section id="experience" title="Experience">
          <ol className="jobs">
            {data.experience.map((e, i) => (
              <li key={i} className="job">
                <div className="job-meta">
                  <span>{e.date}</span>
                  <span>{e.location}</span>
                </div>
                <div className="job-main">
                  <h3 className="job-company">{e.company}</h3>
                  <p className="job-role">{e.role}</p>
                  <ul className="job-bullets">
                    {e.bullets.map((b, bi) => <li key={bi}>{b}</li>)}
                  </ul>
                  <p className="job-tech">{e.tech.join(' · ')}</p>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        {/* PROJECTS */}
        <Section id="projects" title="Projects">
          <div className="filters" role="tablist" aria-label="Filter projects">
            {filters.map(f => (
              <button
                key={f}
                role="tab"
                aria-selected={projectFilter === f}
                className={`filter ${projectFilter === f ? 'filter--active' : ''}`}
                onClick={() => setProjectFilter(f)}
              >
                {f} <span className="filter-count">{countFor(f)}</span>
              </button>
            ))}
          </div>
          {featuredProjects.map(p => (
            <article key={p.url} className="feature">
              <div className="feature-main">
                <p className="project-type"><span className="feature-flag">Featured</span>{p.type}</p>
                <h3 className="feature-name">
                  <a href={p.url} target="_blank" rel="noreferrer">{p.name}</a>
                </h3>
                <p className="project-desc">{p.desc}</p>
                <ProjectActions p={p} onCaseStudy={setCaseStudyProject} />
              </div>
              <div className="feature-side">
                {p.highlight && (
                  <ul className="feature-metrics">
                    {p.highlight.split(' · ').map(h => <li key={h}>{h}</li>)}
                  </ul>
                )}
                <ul className="tags">{p.tech.map(t => <li key={t}>{t}</li>)}</ul>
              </div>
            </article>
          ))}
          <div className="projects">
            {otherProjects.map(p => (
              <article key={p.url} className="project">
                <p className="project-type">{p.type}</p>
                <h3 className="project-name">
                  <a href={p.url} target="_blank" rel="noreferrer">{p.name}</a>
                </h3>
                {p.highlight && <p className="project-highlight">{p.highlight}</p>}
                <p className="project-desc">{p.desc}</p>
                <ul className="tags">{p.tech.map(t => <li key={t}>{t}</li>)}</ul>
                <ProjectActions p={p} onCaseStudy={setCaseStudyProject} />
              </article>
            ))}
          </div>
        </Section>

        {/* SKILLS */}
        <Section id="skills" title="Skills">
          <dl className="skills">
            {data.skills.map((g, i) => (
              <div key={i} className="skill-row">
                <dt>{g.category}</dt>
                <dd>{g.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </Section>

        {/* CERTIFICATIONS */}
        <Section id="certifications" title="Certifications">
          <ul className="certs">
            {data.certifications.map((c, i) => (
              <li key={i} className="cert">
                <div>
                  <p className="cert-name">{c.name}</p>
                  <p className="cert-meta">{c.issuer} · {c.date}</p>
                </div>
                {c.link && (
                  <a className="cert-link" href={c.link} target="_blank" rel="noreferrer" aria-label={`View credential: ${c.name}`}>
                    <svg className="cert-link-icon" viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M8 1.5 13.5 4v3.6c0 3.2-2.3 5.9-5.5 6.9-3.2-1-5.5-3.7-5.5-6.9V4L8 1.5Z" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
                      <path d="m5.6 8 1.7 1.7 3.2-3.4" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    View credential
                    <span className="cert-link-arrow" aria-hidden="true">↗</span>
                  </a>
                )}
              </li>
            ))}
          </ul>
        </Section>

        {/* CONTACT */}
        <Section id="contact" title="Contact">
          <p className="contact-lead">
            Open to data engineering, data analyst, BI and automation roles in Costa Rica or remote.
          </p>
          <p className="contact-sub">Based in {data.location}. Available to start immediately.</p>
          <ul className="contact-list">
            <li className="contact-row">
              <span className="contact-label">Email</span>
              <a href={`mailto:${data.email}`} className="contact-value">{data.email}</a>
              <button className="contact-action" onClick={copyEmail}>{copied ? 'Copied' : 'Copy'}</button>
            </li>
            <li className="contact-row">
              <span className="contact-label">LinkedIn</span>
              <a href={data.linkedin} target="_blank" rel="noreferrer" className="contact-value">{data.linkedin.replace(/^https?:\/\//, '')}</a>
              <a href={data.linkedin} target="_blank" rel="noreferrer" className="contact-action" aria-label="Open LinkedIn">Open</a>
            </li>
            <li className="contact-row">
              <span className="contact-label">GitHub</span>
              <a href={data.github} target="_blank" rel="noreferrer" className="contact-value">{data.github.replace(/^https?:\/\//, '')}</a>
              <a href={data.github} target="_blank" rel="noreferrer" className="contact-action" aria-label="Open GitHub">Open</a>
            </li>
            {data.resumeUrl && (
              <li className="contact-row">
                <span className="contact-label">CV</span>
                <a href={data.resumeUrl} target="_blank" rel="noreferrer" download className="contact-value">Yustin_Perez_CV.pdf</a>
                <a href={data.resumeUrl} target="_blank" rel="noreferrer" download className="contact-action">Download</a>
              </li>
            )}
          </ul>
          <a href={`mailto:${data.email}`} className="btn">Send me an email</a>
        </Section>
      </main>

      <footer className="footer">
        <span>{data.name}</span>
        <span>© 2026</span>
      </footer>

      {/* QUICK SUMMARY (for recruiters) */}
      {summaryOpen && (
        <aside className="summary" aria-label="Quick summary">
          <div className="summary-head">
            <p className="summary-kicker">Quick summary</p>
            <button className="close" onClick={() => setSummaryOpen(false)} aria-label="Close">×</button>
          </div>
          <p className="summary-name">{shortName}</p>
          <p className="summary-role">{r.role}</p>
          <dl className="summary-metrics">
            {r.metrics.map((m, i) => (
              <div key={i}>
                <dd>{m.value}</dd>
                <dt>{m.label}</dt>
              </div>
            ))}
          </dl>
          <p className="summary-label">Top achievement</p>
          <p className="summary-text">{r.topAchievement}</p>
          <p className="summary-label">Availability</p>
          <p className="summary-text">{r.availability}</p>
          <p className="summary-label">Top skills</p>
          <p className="summary-text">{r.topSkills.join(', ')}</p>
          <div className="summary-actions">
            <a href={`mailto:${data.email}`} className="btn">Email me</a>
            {data.resumeUrl && <a href={data.resumeUrl} target="_blank" rel="noreferrer" download className="link">Download CV</a>}
          </div>
        </aside>
      )}

      {/* CASE STUDY */}
      {caseStudyProject && (
        <div className="modal-backdrop" onClick={() => setCaseStudyProject(null)}>
          <div className="modal" role="dialog" aria-modal="true" aria-label={`${caseStudyProject.name} case study`} onClick={e => e.stopPropagation()}>
            <div className="modal-head">
              <h3 className="modal-title">{caseStudyProject.name}</h3>
              <button className="close" onClick={() => setCaseStudyProject(null)} aria-label="Close">×</button>
            </div>
            {['problem', 'approach', 'results'].map(k => (
              <div key={k} className="modal-section">
                <p className="modal-label">{k}</p>
                <p className="modal-text">{caseStudyProject.caseStudy[k]}</p>
              </div>
            ))}
            <div className="modal-links">
              <a href={caseStudyProject.url} target="_blank" rel="noreferrer" className="link">Code on GitHub</a>
              {caseStudyProject.demoUrl && <a href={caseStudyProject.demoUrl} target="_blank" rel="noreferrer" className="link">Live demo</a>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
