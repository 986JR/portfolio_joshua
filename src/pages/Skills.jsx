import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import FilterBar from "../components/FilterBar.jsx";
import PageTransition from "../components/PageTransition.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import { Icon } from "../utils/icons.jsx";
import skills from "../data/skills.json";

const all = "All";

export default function Skills() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(all);
  const categories = [all, ...skills.map((group) => group.category)];

  const filtered = useMemo(() => {
    return skills
      .filter((group) => category === all || group.category === category)
      .map((group) => ({ ...group, items: group.items.filter((item) => item.toLowerCase().includes(search.toLowerCase()) || group.category.toLowerCase().includes(search.toLowerCase())) }))
      .filter((group) => group.items.length);
  }, [category, search]);

  return (
    <PageTransition>
      <SectionHeader eyebrow="Capabilities" title="Skills" description="Organized by practical engineering workflow rather than alphabetically, from backend foundations through delivery and version control." />
      <FilterBar search={search} onSearch={setSearch} placeholder="Search skills" filters={[{ label: "Category", value: category, onChange: setCategory, options: categories }]} />
      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((group, index) => (
          <motion.article initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.04 }} className="neo-card" key={group.category}>
            <div className="mb-5 flex items-center gap-3">
              <div className="icon-tile"><Icon name={group.icon} /></div>
              <h2 className="card-title">{group.category}</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => <span className="badge" key={item}>{item}</span>)}
            </div>
          </motion.article>
        ))}
      </div>
    </PageTransition>
  );
}