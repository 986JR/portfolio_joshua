import { useMemo, useState } from "react";
import FilterBar from "../components/FilterBar.jsx";
import PageTransition from "../components/PageTransition.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import projects from "../data/projects.json";

const all = "All";

export default function Projects() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(all);
  const [technology, setTechnology] = useState(all);
  const [status, setStatus] = useState(all);
  const [sort, setSort] = useState("Featured");

  const categories = [all, ...new Set(projects.map((project) => project.category))];
  const technologies = [all, ...new Set(projects.flatMap((project) => project.technologies))].sort();
  const statuses = [all, ...new Set(projects.map((project) => project.status))];

  const filtered = useMemo(() => {
    return projects
      .filter((project) => [project.name, project.description, project.category, project.technologies.join(" ")].join(" ").toLowerCase().includes(search.toLowerCase()))
      .filter((project) => category === all || project.category === category)
      .filter((project) => technology === all || project.technologies.includes(technology))
      .filter((project) => status === all || project.status === status)
      .sort((a, b) => {
        if (sort === "Name") return a.name.localeCompare(b.name);
        if (sort === "Status") return a.status.localeCompare(b.status);
        return Number(b.featured) - Number(a.featured);
      });
  }, [category, search, sort, status, technology]);

  return (
    <PageTransition>
      <SectionHeader eyebrow="Selected Work" title="Projects" description="Search, filter, and explore the platforms Joshua is building across education, SaaS, reporting, and verification workflows." />
      <FilterBar
        search={search}
        onSearch={setSearch}
        placeholder="Search projects or technologies"
        sort={sort}
        onSort={setSort}
        filters={[
          { label: "Category", value: category, onChange: setCategory, options: categories },
          { label: "Technology", value: technology, onChange: setTechnology, options: technologies },
          { label: "Status", value: status, onChange: setStatus, options: statuses }
        ]}
      />
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {filtered.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}
      </div>
    </PageTransition>
  );
}
