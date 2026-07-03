import ButtonLink from "../components/ButtonLink.jsx";
import PageTransition from "../components/PageTransition.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import projects from "../data/projects.json";

export default function Github() {
  return (
    <PageTransition>
      <SectionHeader eyebrow="Open Source" title="GitHub" description="Repository links and live GitHub visuals integrated with the portfolio system." />
      <div className="grid gap-6 xl:grid-cols-[1.15fr_.85fr]">
        <section className="neo-card space-y-5">
          <h2 className="card-title">Profile Analytics</h2>
          <div className="grid gap-4">
            <img className="github-panel" loading="lazy" alt="Joshua GitHub stats" src="https://github-readme-stats.vercel.app/api?username=986JR&show_icons=true&theme=tokyonight&hide_border=true&bg_color=0d1117&title_color=7c6af0&icon_color=7c6af0" />
            <img className="github-panel" loading="lazy" alt="Joshua top languages" src="https://github-readme-stats.vercel.app/api/top-langs/?username=986JR&layout=compact&theme=tokyonight&hide_border=true&bg_color=0d1117&title_color=7c6af0" />
            <img className="github-panel" loading="lazy" alt="Joshua GitHub contribution streak" src="https://streak-stats.demolab.com?user=986JR&theme=tokyonight&hide_border=true&background=0D1117&ring=7C6AF0&fire=7C6AF0&currStreakLabel=B8AFFF" />
            <img className="github-panel" loading="lazy" alt="Joshua GitHub contribution graph" src="https://github-readme-activity-graph.vercel.app/graph?username=986JR&theme=tokyo-night&hide_border=true&bg_color=0d1117&color=b8afff&line=7c6af0&point=38d39f" />
          </div>
        </section>
        <section className="neo-card space-y-4">
          <h2 className="card-title">Pinned Project Repositories</h2>
          {projects.map((project) => (
            <a className="repo-row" href={project.source || project.backend} target="_blank" rel="noopener noreferrer" key={project.id}>
              <span>
                <strong>{project.name}</strong>
                <small>{project.category}</small>
              </span>
              <span>{project.status}</span>
            </a>
          ))}
          <ButtonLink href="https://github.com/986JR" icon="Github">Open GitHub Profile</ButtonLink>
        </section>
      </div>
    </PageTransition>
  );
}
