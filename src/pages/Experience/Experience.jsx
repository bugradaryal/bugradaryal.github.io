import { EXPERIENCE } from "../../data/experience";
import "./Experience.css";

export default function Experience() {
  return (
    <main>
      <div className="page-head">
        <span className="eyebrow">work history</span>
        <h1>Experience</h1>
      </div>

      <section>
        {EXPERIENCE.map((item) => (
          <div className="log-entry" key={`${item.org}-${item.period}`}>
            <div className="log-meta">
              <span className={`status ${item.status === "active" ? "is-active" : ""}`}>
                {item.status}
              </span>
              {item.period}
            </div>
            <h3>{item.role}</h3>
            <span className="org">{item.org}</span>
            <p className="log-stack">{item.project}</p>
            <ul>
              {item.points.map((point, index) => (
                <li key={index}>{point}</li>
              ))}
            </ul>
            <div className="tags">
              {item.tags.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}