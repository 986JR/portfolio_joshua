import { motion } from "framer-motion";
import ButtonLink from "./ButtonLink.jsx";

export default function ProjectCard({ project }) {
  return (
    <motion.article layout whileHover={{ y: -7 }} className="project-card">
      <div className="project-image-wrap">
        <img src={project.image} alt={project.name} loading="lazy" className="project-image" />
        <span className="status-pill">{project.status}</span>
      </div>
      <div className="flex flex-1 flex-col gap-5 p-5 sm:p-6">
        <div>
          <p className="eyebrow mb-2">{project.category}</p>
          <h2 className="card-title">{project.name}</h2>
          <p className="card-copy mt-3">{project.description}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => <span className="badge" key={tech}>{tech}</span>)}
        </div>
        <div className="mt-auto flex flex-wrap gap-3">
          {project.source && <ButtonLink href={project.source} variant="secondary" icon="Github">Source</ButtonLink>}
          {project.backend && <ButtonLink href={project.backend} variant="ghost" icon="Server">Backend</ButtonLink>}
          {project.live ? <ButtonLink href={project.live} icon="ExternalLink">Live Demo</ButtonLink> : <span className="btn btn-disabled">Demo Soon</span>}
        </div>
      </div>
    </motion.article>
  );
}