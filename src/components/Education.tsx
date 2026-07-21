import { education } from "@/data/resume";
import { Section } from "@/components/Section";

export function Education() {
  return (
    <Section id="education" title="Education">
      <div className="education-grid">
        <div className="education-item">
          <h3>{education.school}</h3>
          <p>
            {education.degree} — 2015
          </p>
          <p>
            {education.location} · {education.period}
          </p>
        </div>
      </div>
    </Section>
  );
}
