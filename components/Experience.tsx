import { experience, labels, profile } from "@/content/es-AR";

export default function Experience() {
  return (
    <section id="experience" className="chapter" aria-labelledby="experience-heading">
      <h2 id="experience-heading">{labels.experience}</h2>
      <div>
        <p className="interests" id="skills">
          {profile.education} {profile.interests}
        </p>
        <ol>
          {experience.map((job) => (
            <li className="position" key={job.organization}>
              <h3>{job.organization}</h3>
              <p>{job.role}</p>
              <span>{job.period}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
