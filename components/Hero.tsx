import { labels, profile } from "@/content/es-AR";
import { Signature } from "./Signature";

export default function Hero() {
  return (
    <section className="intro" aria-labelledby="name">
      <div>
        <h1 id="name">{profile.firstName} <i>{profile.lastName}</i></h1>
        <p className="intro-text" id="about">{profile.intro}</p>
        <p className="location">{profile.city}, {profile.country}</p>
      </div>
      <figure className="signature">
        <Signature className="signature-art" />
        <figcaption>
          <span className="sr-only">{labels.signatureExplanation}</span>
          <i aria-hidden="true" className="md:hidden">{labels.compactSignature}</i>
          <i aria-hidden="true" className="hidden md:inline">{labels.signature}</i>
          <span className="bytes" aria-hidden="true">
            <span>EBCDIC 11000001</span>
            <span>ASCII 01000001</span>
          </span>
        </figcaption>
      </figure>
    </section>
  );
}
