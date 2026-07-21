import { profile } from "@/data/resume";
import { Section } from "@/components/Section";

export function About() {
  return (
    <Section id="about" title="About Me">
      <div className="about-content">
        <div className="about-image">
          <div className="profile-avatar" aria-hidden="true">
            RS
          </div>
        </div>
        <div className="about-text">
          {profile.about.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
          <div className="ai-box">
            <h3>AI Experience</h3>
            <p>{profile.aiExperience}</p>
          </div>
        </div>
      </div>
    </Section>
  );
}
