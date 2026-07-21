"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { contactHighlights, profile } from "@/data/resume";
import { Section } from "@/components/Section";

export function Contact() {
  const [status, setStatus] = useState("");
  const clearTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (clearTimer.current) clearTimeout(clearTimer.current);
    };
  }, []);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const company = String(data.get("company") || "");
    const role = String(data.get("role") || "");
    const message = String(data.get("message") || "");

    const subject = encodeURIComponent(
      `Portfolio inquiry from ${name}${company ? ` (${company})` : ""}`,
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nCompany: ${company}\nRole: ${role}\n\n${message}`,
    );

    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    form.reset();
    setStatus("Opening your email client…");

    if (clearTimer.current) clearTimeout(clearTimer.current);
    clearTimer.current = setTimeout(() => setStatus(""), 3000);
  };

  return (
    <Section id="contact" title="Let's Connect">
      <p className="contact-intro">
        I&apos;m always open to hearing about senior engineering opportunities
        on AI platforms, distributed systems, and backend infrastructure. If
        you think I&apos;d be a good fit, I&apos;d love to hear from you.
      </p>

      <div className="contact-grid">
        <div className="contact-form-box">
          <form className="contact-form" onSubmit={onSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name *</label>
              <input id="name" name="name" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input id="email" name="email" type="email" required />
            </div>
            <div className="form-group">
              <label htmlFor="company">Company *</label>
              <input id="company" name="company" required />
            </div>
            <div className="form-group">
              <label htmlFor="role">Position/Role</label>
              <select id="role" name="role" defaultValue="">
                <option value="" disabled>
                  Select a role type
                </option>
                <option value="senior-engineer">Senior Software Engineer</option>
                <option value="staff-engineer">Staff Software Engineer</option>
                <option value="principal-engineer">Principal Software Engineer</option>
                <option value="architect">Software Architect</option>
                <option value="tech-lead">Technical Lead</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="message">Message *</label>
              <textarea
                id="message"
                name="message"
                required
                placeholder="Tell me about the role, your team, and what you're looking for..."
              />
            </div>
            <button type="submit" className="submit-btn">
              Send Message
            </button>
            {status ? (
              <p style={{ margin: 0, color: "var(--text-light)", fontSize: "0.95rem" }}>
                {status}
              </p>
            ) : null}
          </form>
        </div>

        <div className="contact-side">
          <h3>Ready to Make an Impact</h3>
          <p>
            With 10+ years across Google, Intuit, DataRobot, and Observe.AI, I
            bring deep experience shipping reliable AI platforms and distributed
            backend systems at scale.
          </p>
          <div className="highlight-list">
            {contactHighlights.map((item) => (
              <div className="highlight-item" key={item.title}>
                <h4>{item.title}</h4>
                <p>{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
