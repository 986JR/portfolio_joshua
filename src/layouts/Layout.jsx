import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import { Icon } from "../utils/icons.jsx";
import profile from "../data/profile.json";

const links = [
  ["Home", "/"],
  ["Projects", "/projects"],
  ["Skills", "/skills"],
  ["Experience", "/experience"],
  ["Education", "/education"],
  ["GitHub", "/github"],
  ["Certificates", "/certificates"],
  ["About", "/about"],
  ["Contact", "/contact"]
];

export default function Layout({ children }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen overflow-x-hidden bg-ink text-text">
      <div className="site-aurora" aria-hidden="true" />
      <header className="fixed left-0 right-0 top-0 z-50 px-4 pt-4 sm:px-6">
        <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-white/10 bg-panel/72 px-4 py-3 shadow-glow backdrop-blur-xl">
          <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
            <img src={profile.avatar} alt="" className="h-10 w-10 rounded-xl object-cover shadow-neo" />
            <span className="font-semibold tracking-wide">{profile.brand}</span>
          </Link>
          <div className="hidden items-center gap-1 lg:flex">
            {links.map(([label, to]) => (
              <NavLink key={to} to={to} className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
                {label}
              </NavLink>
            ))}
          </div>
          <a className="btn btn-secondary hidden xl:inline-flex" href={profile.resume} download>
            Resume
            <Icon name="ExternalLink" className="h-4 w-4" />
          </a>
          <button className="icon-button lg:hidden" type="button" aria-label="Toggle menu" onClick={() => setOpen((value) => !value)}>
            <Icon name={open ? "X" : "Menu"} />
          </button>
        </nav>
        {open && (
          <div className="mx-auto mt-3 grid max-w-7xl gap-2 rounded-2xl border border-white/10 bg-panel/90 p-3 shadow-glow backdrop-blur-xl lg:hidden">
            {links.map(([label, to]) => (
              <NavLink key={to} to={to} onClick={() => setOpen(false)} className={({ isActive }) => `mobile-link ${isActive ? "active" : ""}`}>
                {label}
              </NavLink>
            ))}
            <a className="mobile-link text-accentSoft" href={profile.resume} download>Download Resume</a>
          </div>
        )}
      </header>
      {children}
      <footer className="mx-auto max-w-7xl px-4 pb-10 pt-8 text-sm text-muted sm:px-6">
        <div className="rounded-2xl border border-white/10 bg-panel/55 p-5 text-center shadow-neo">
          Built with React, Tailwind CSS, and Framer Motion. (c) 2026 {profile.name}.
        </div>
      </footer>
    </div>
  );
}
