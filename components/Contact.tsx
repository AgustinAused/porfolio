import { labels, profile } from "@/content/es-AR";
import Arrow from "./Arrow";

export default function Contact() {
  return (
    <footer id="contact" className="chapter" aria-labelledby="contact-heading">
      <h2 id="contact-heading">{labels.contact}</h2>
      <address>
        <a className="email" href={`mailto:${profile.email}`}>{profile.email}</a>
        <ul className="socials flex flex-wrap items-center">
          {profile.socials.map(({ name, url }) => (
            <li key={url}>
              <a className="inline-flex items-center" href={url} rel="me">
                {name} <Arrow />
              </a>
            </li>
          ))}
        </ul>
      </address>
    </footer>
  );
}
