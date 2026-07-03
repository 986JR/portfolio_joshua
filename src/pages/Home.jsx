import { motion } from "framer-motion";
import ButtonLink from "../components/ButtonLink.jsx";
import PageTransition from "../components/PageTransition.jsx";
import SummaryCard from "../components/SummaryCard.jsx";
import { Icon } from "../utils/icons.jsx";
import profile from "../data/profile.json";
import socials from "../data/socials.json";
import projects from "../data/projects.json";
import skills from "../data/skills.json";

export default function Home() {
  const featured = ["courseshare", "it-dailywork", "booksphere"]
    .map((id) => projects.find((project) => project.id === id))
    .filter(Boolean);

  return (
    <PageTransition>
      <section className="hero-grid">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="space-y-8">
          <p className="eyebrow">Available for Internship</p>
          <div className="space-y-5">
            <h1 className="hero-title">{profile.name}</h1>
            <p className="hero-subtitle">{profile.title}</p>
            <p className="hero-copy">{profile.summary}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink to="/projects" icon="FolderGit2">View Projects</ButtonLink>
            <ButtonLink to="/contact" variant="secondary" icon="Mail">Contact Me</ButtonLink>
            <a className="btn btn-ghost" href={profile.resume} download>Resume <Icon name="ExternalLink" className="h-4 w-4" /></a>
          </div>
          <div className="flex flex-wrap gap-3">
            {socials.map((social) => (
              <a key={social.label} className="social-chip" href={social.url} target="_blank" rel="noopener noreferrer" aria-label={social.label}>
                <Icon name={social.icon} className="h-4 w-4" />
                <span>{social.label}</span>
              </a>
            ))}
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.55, delay: 0.1 }} className="hero-portrait-card">
          <div className="portrait-ring">
            <img src={profile.avatar} alt={profile.name} className="portrait-image" />
          </div>
          <div className="grid grid-cols-3 gap-3">
            {profile.stats.map((stat) => (
              <div className="mini-stat" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="mt-16 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        <SummaryCard icon="FolderGit2" title="Projects Preview" text="Two active platforms and BookSphere, the SaaS library system currently being shaped for institutions." to="/projects">
          <div className="project-preview-list">
            {featured.map((project) => (
              <div className="project-preview-row" key={project.id}>
                <img src={project.image} alt="" loading="lazy" />
                <span>
                  <strong>{project.name}</strong>
                  <small>{project.status}</small>
                </span>
              </div>
            ))}
          </div>
        </SummaryCard>
        <SummaryCard icon="Code2" title="Skills Preview" text="A structured view of backend, frontend, databases, deployment, testing, and version-control skills." to="/skills">
          <div className="flex flex-wrap gap-2">
            {skills.slice(0, 4).map((group) => <span className="badge" key={group.category}>{group.category}</span>)}
          </div>
        </SummaryCard>
        <SummaryCard icon="BriefcaseBusiness" title="Experience" text="Hands-on work building useful software platforms with clean APIs, secure flows, and responsive UI." to="/experience" />
        <SummaryCard icon="GraduationCap" title="Education" text="Software Engineering study at UDOM, strengthened through self-directed full-stack project work." to="/education" />
        <SummaryCard icon="Github" title="GitHub" text="Explore repositories, contribution visuals, languages, and pinned project links from the 986JR profile." to="/github" />
        <SummaryCard icon="Award" title="Certificates" text="SoloLearn and W3Schools certificates in JavaScript and Java, organized with searchable filters." to="/certificates" />
        <SummaryCard icon="UserRound" title="About" text="A focused profile of how Joshua thinks about backend systems, product usefulness, and growth." to="/about" />
        <SummaryCard icon="Mail" title="Contact" text="Email, phone, WhatsApp, and social links for internship, collaboration, or project conversations." to="/contact" />
      </section>
    </PageTransition>
  );
}
