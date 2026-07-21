import { profile } from "@/data/resume";
import { Section } from "@/components/Section";

export function Connect() {
  return (
    <Section id="connect" title="Connect">
      <div className="connect-grid">
        <a
          className="connect-card"
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          <h3>GitHub</h3>
          <p>justmytwospence</p>
        </a>
        <a
          className="connect-card"
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
        >
          <h3>LinkedIn</h3>
          <p>Connect on LinkedIn</p>
        </a>
        <a className="connect-card" href={`mailto:${profile.email}`}>
          <h3>Email</h3>
          <p>{profile.email}</p>
        </a>
        <a className="connect-card" href={`tel:${profile.phone.replace(/\s/g, "")}`}>
          <h3>Phone</h3>
          <p>{profile.phone}</p>
        </a>
      </div>
    </Section>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
      </div>
    </footer>
  );
}
