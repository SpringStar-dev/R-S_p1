import { experience } from "@/data/resume";
import { Section } from "@/components/Section";

export function Experience() {
  return (
    <Section id="experience" title="Professional Experience">
      <div className="experience-timeline">
        {experience.map((job) => (
          <article className="experience-item" key={`${job.company}-${job.period}`}>
            <h3>{job.role}</h3>
            <div className="company-row">
              <span className="company">{job.company}</span>
              <span className="duration">{job.period}</span>
            </div>
            <p>
              {job.location} — {job.description}
            </p>
            <ul className="achievements">
              {job.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
