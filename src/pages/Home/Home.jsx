import { Link } from "react-router";
import { SKILLS, EDUCATION, COMPETITIONS_AND_COMMUNITY, CERTIFICATES, PRIMARY_SKILLS, selectedProjects } from "../../data/home";
import { EXPERIENCE } from "../../data/experience";
import EduCard from "../../components/EduCard";
import photo from "../../assets/photo.png";
import "./Home.css";

const CV_URL = "/cv.pdf";
const GITHUB_URL = "https://github.com/bugradaryal";

const PRIMARY = new Set(PRIMARY_SKILLS);

function Section({ id, label, children }) {
  return (
    <section className="home-section" aria-labelledby={id}>
      <h2 className="home-label" id={id}>{label}</h2>
      <div className="home-section-body">{children}</div>
    </section>
  );
}

export default function Home() {
  return (
    <main className="home">
      {/* ---------- Hero ---------- */}
      <header className="home-hero">
        <div className="home-hero-text">
          <p className="home-eyebrow">Software Developer / Full-Stack Developer</p>
          <h1 className="home-title">
            Learning by building; APIs, auth, containers, and the UI that sits on top.
          </h1>
          <p className="home-lead">
            I build full-stack systems, AI integrations, and end-to-end digital products, from API services to web,
            mobile, and desktop applications.
          </p>
          <div className="home-cta">
            <a className="home-btn home-btn-primary" href={CV_URL} target="_blank" rel="noreferrer">
              View CV <span aria-hidden="true">→</span>
            </a>
            <Link className="home-btn" to="/contact">Get in touch</Link>
            <a className="home-btn" href={GITHUB_URL} target="_blank" rel="noreferrer">
              GitHub <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <figure className="home-term">
          <figcaption className="home-term-bar">
            <span className="home-dot home-dot-red" />
            <span className="home-dot home-dot-amber" />
            <span className="home-dot home-dot-green" />
            <span className="home-term-name">bugra_daryal.container</span>
          </figcaption>
          <img className="home-term-photo" src={photo} alt="Buğra Daryal" />
          <div className="home-term-foot">
            <span>Tekirdağ, TR</span>
            <span className="home-running">● running</span>
          </div>
        </figure>
      </header>

      {/* ---------- About ---------- */}
      <Section id="home-about" label="// about">
        <div className="home-prose">
          <p>
            I'm a Full Stack Software Developer specializing in backend development, software architecture,
            and building modern web and mobile applications. I have experience developing SaaS platforms,
            fintech solutions, ERP systems, and RESTful APIs, with a focus on scalable architectures,
            complex business logic, and reliable software solutions.
          </p>
          <p>
            I emphasize Object-Oriented Programming (OOP), SOLID principles, clean code, layered
            architecture, CQRS, and design patterns to build maintainable and well-structured systems.
            I also work with database design, authentication and authorization, caching, automated testing,
            centralized logging, and containerized environments. Additionally, I have an interest in
            AI-powered applications, including LLM integrations, multi-provider AI systems, vector databases,
            and Retrieval-Augmented Generation (RAG).
          </p>
          <p>
            My primary technology stack includes .NET, Java, React, SQL, and Docker. I continuously
            strive to improve my engineering skills, explore modern software development practices,
            and develop effective solutions to complex technical challenges.
          </p>
        </div>
      </Section>

      {/* ---------- Experience ---------- */}
      <Section id="home-experience" label="// experience">
        <ol className="home-log">
          {EXPERIENCE.map((job) => (
            <li className="home-log-entry" key={job.role + job.org}>
              <div className="home-log-meta">
                <span className={`home-log-status${job.status === "active" ? " is-active" : ""}`}>
                  {job.status}
                </span>
                {job.period}
              </div>
              <h3 className="home-log-role">{job.role}</h3>
              <span className="home-log-org">{job.org}</span>
              <p className="home-log-project">{job.project}</p>
              <ul className="home-log-list">
                {job.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
              <ul className="home-chips">
                {job.tags.map((tag) => <li className="home-chip" key={tag}>{tag}</li>)}
              </ul>
            </li>
          ))}
        </ol>
      </Section>

      {/* ---------- Featured projects ---------- */}
      <Section id="home-projects" label="// selected projects">
        <div className="home-projects">
          {selectedProjects.map((project) => (
            <Link className="home-project" to="/projects" key={project.title}>
              <img className="home-project-image" src={project.image} alt={project.title} />
              <span className="home-project-type">{project.type}</span>
              <h3 className="home-project-title">
                {project.title} <span className="home-arrow" aria-hidden="true">→</span>
              </h3>
              <p className="home-project-desc">{project.description}</p>
              <ul className="home-chips">
                {project.languages.map((language) => <li className="home-chip" key={language}>{language}</li>)}
              </ul>
            </Link>
          ))}
        </div>
        <Link className="home-more" to="/projects">All projects <span aria-hidden="true">→</span></Link>
      </Section>

      {/* ---------- Skills ---------- */}
      <Section id="home-skills" label="// skills">
        <dl className="home-skills">
          {SKILLS.map((group) => (
            <div className="home-skill-row" key={group.label}>
              <dt>{group.label}</dt>
              <dd>
                <ul className="home-chips">
                  {group.items.map((item) => (
                    <li className={`home-chip${PRIMARY.has(item) ? " is-primary" : ""}`} key={item}>{item}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* ---------- Education ---------- */}
      <Section id="home-education" label="// education">
        <div className="home-edu-grid">
          {EDUCATION.map((item) => <EduCard item={item} key={item.title} />)}
        </div>
      </Section>

      {/* ---------- Competitions & community ---------- */}
      <Section id="home-competitions-community" label="// competitions & community">
        <div className="home-activities">
          {COMPETITIONS_AND_COMMUNITY.map((item) => (
            <article className="home-activity-card" key={item.title}>
              <div className="home-activity-info">
                <div className="home-activity-top">
                  <span className="home-activity-category">{item.category}</span>
                  {item.date && <span className="home-activity-date">{item.date}</span>}
                </div>
                <div>
                  <h3 className="home-activity-title">{item.title}</h3>
                  <p className="home-activity-description">{item.description}</p>
                </div>
              </div>
              <div className="home-activity-footer">
                {item.metric && <span className="home-activity-metric">{item.metric}</span>}
                {item.href ? (
                  <a className="home-activity-link" href={item.href} target="_blank" rel="noreferrer">
                    {item.actionLabel} <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <span className="home-activity-status">
                    {item.status}
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* ---------- Certificates & courses ---------- */}
      <Section id="home-certificates" label="// certificates & courses">
        <div className="home-edu-grid">
          {CERTIFICATES.map((item) => <EduCard item={item} key={item.title} />)}
        </div>
      </Section>
    </main>
  );
}