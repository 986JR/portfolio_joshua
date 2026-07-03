import PageTransition from "../components/PageTransition.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import experience from "../data/experience.json";

export default function Experience() {
  return (
    <PageTransition>
      <SectionHeader eyebrow="Practice" title="Experience" description="A concise timeline of hands-on project building and backend-focused growth." />
      <div className="timeline">
        {experience.map((item) => (
          <article className="timeline-item" key={item.role}>
            <p className="eyebrow">{item.period} / {item.location}</p>
            <h2 className="card-title">{item.role}</h2>
            <p className="mt-1 text-accentSoft">{item.company}</p>
            <p className="card-copy mt-4">{item.summary}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {item.highlights.map((highlight) => <span className="badge" key={highlight}>{highlight}</span>)}
            </div>
          </article>
        ))}
      </div>
    </PageTransition>
  );
}