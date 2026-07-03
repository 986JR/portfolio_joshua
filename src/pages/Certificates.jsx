import { useMemo, useState } from "react";
import ButtonLink from "../components/ButtonLink.jsx";
import FilterBar from "../components/FilterBar.jsx";
import PageTransition from "../components/PageTransition.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import certificates from "../data/certificates.json";

const all = "All";

export default function Certificates() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(all);
  const [year, setYear] = useState(all);
  const categories = [all, ...new Set(certificates.map((cert) => cert.category))];
  const years = [all, ...new Set(certificates.map((cert) => cert.year))];

  const filtered = useMemo(() => certificates
    .filter((cert) => [cert.title, cert.organization, cert.category].join(" ").toLowerCase().includes(search.toLowerCase()))
    .filter((cert) => category === all || cert.category === category)
    .filter((cert) => year === all || cert.year === year), [category, search, year]);

  return (
    <PageTransition>
      <SectionHeader eyebrow="Credentials" title="Certificates" description="Searchable cards for JavaScript and Java certifications from SoloLearn and W3Schools." />
      <FilterBar search={search} onSearch={setSearch} placeholder="Search certificates" filters={[
        { label: "Category", value: category, onChange: setCategory, options: categories },
        { label: "Year", value: year, onChange: setYear, options: years }
      ]} />
      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {filtered.map((cert) => (
          <article className="neo-card" key={cert.organization + cert.title}>
            <p className="eyebrow">{cert.organization}</p>
            <h2 className="card-title mt-2">{cert.title}</h2>
            <p className="card-copy mt-4">{cert.category} / {cert.year}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="status-pill static inline-flex">{cert.status}</span>
              {cert.credentialUrl ? (
                <ButtonLink href={cert.credentialUrl} variant="ghost" icon="ExternalLink">Open</ButtonLink>
              ) : (
                <span className="btn btn-disabled">Credential Soon</span>
              )}
            </div>
          </article>
        ))}
      </div>
    </PageTransition>
  );
}
