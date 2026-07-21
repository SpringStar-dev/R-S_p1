import { skillGroups } from "@/data/resume";
import { Section } from "@/components/Section";

export function Skills() {
  return (
    <Section id="skills" title="Technical Skills">
      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div className="skill-category" key={group.title}>
            <h3>{group.title}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
