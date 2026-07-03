import PageTransition from "../components/PageTransition.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import ButtonLink from "../components/ButtonLink.jsx";
import profile from "../data/profile.json";

export default function About() {
  return (
    <PageTransition>
      <SectionHeader eyebrow="Profile" title="About Joshua" description="A backend-leaning full-stack developer building toward reliable, useful, secure software." />
      <section className="grid gap-6 lg:grid-cols-[.8fr_1.2fr]">
        <div className="neo-card">
          <img src={profile.avatar} alt={profile.name} className="aspect-square w-full rounded-2xl object-cover shadow-neo" />
        </div>
        <article className="neo-card space-y-5">
          <h2 className="card-title">Engineering With Practical Intent</h2>
          <p className="card-copy">{profile.summary}</p>
          <p className="card-copy">Joshua&apos;s work is shaped by real student and institution needs: sharing learning resources, submitting daily work reports, verifying exam eligibility, and reducing the cost of library management software for institutions in Tanzania.</p>
          <p className="card-copy">The current focus is becoming a stronger full-stack engineer while keeping the backend foundation sharp: Java, Spring Boot, REST APIs, authentication, databases, and maintainable architecture.</p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink to="/projects" icon="FolderGit2">Explore Work</ButtonLink>
            <ButtonLink to="/contact" variant="secondary" icon="Mail">Start a Conversation</ButtonLink>
          </div>
        </article>
      </section>
    </PageTransition>
  );
}
