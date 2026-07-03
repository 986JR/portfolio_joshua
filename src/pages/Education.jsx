import PageTransition from "../components/PageTransition.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import education from "../data/education.json";

export default function Education() {
  return (
    <PageTransition>
      <SectionHeader eyebrow="Learning Path" title="Education" description="University study reinforced with project-based learning and documentation-first engineering practice." />
      <div className="grid gap-6 lg:grid-cols-2">
        {education.map((item) => (
          <article className="neo-card" key={item.school}>
            <p className="eyebrow">{item.period} / {item.location}</p>
            <h2 className="card-title mt-2">{item.school}</h2>
            <p className="mt-1 text-accentSoft">{item.program}</p>
            <p className="card-copy mt-4">{item.details}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {item.courses.map((course) => <span className="badge" key={course}>{course}</span>)}
            </div>
          </article>
        ))}
      </div>
    </PageTransition>
  );
}