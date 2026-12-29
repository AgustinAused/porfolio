import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import { labels } from "@/content/es-AR";

export default function Home() {
  return (
    <div className="page-shell" id="hero">
      <a className="skip-link" href="#main">{labels.skip}</a>
      <Navbar />
      <main id="main">
        <Hero />
        <Projects />
        <Experience />
      </main>
      <Contact />
    </div>
  );
}
