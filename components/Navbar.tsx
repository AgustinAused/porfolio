import { labels, name } from "@/content/es-AR";

export default function Navbar() {
  return (
    <header className="masthead flex items-center justify-between">
      <a className="monogram" href="#hero" aria-label={`${name} · ${labels.home}`}>
        <svg viewBox="0 0 60 37" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="5">
          <path d="M3 34 20 5 37 34 M23 34 40 5 57 34" />
        </svg>
      </a>
      <nav aria-label={labels.navigation} className="flex items-center justify-between">
        <a href="#projects">{labels.projects}</a>
        <a href="#experience">{labels.experience}</a>
        <a href="#contact">{labels.contact}</a>
      </nav>
    </header>
  );
}
