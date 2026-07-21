"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/resume";

const COMMANDS = [
  "ls experience/",
  "cat about.txt",
  "whoami",
  "./build-platforms",
];

export function Hero() {
  const [command, setCommand] = useState("");
  const [cmdIndex, setCmdIndex] = useState(0);
  const [showTagline, setShowTagline] = useState(false);

  useEffect(() => {
    const full = COMMANDS[cmdIndex];
    let i = 0;
    setCommand("");
    setShowTagline(false);

    const type = setInterval(() => {
      i += 1;
      setCommand(full.slice(0, i));
      if (i >= full.length) {
        clearInterval(type);
        setShowTagline(true);
        setTimeout(() => {
          setCmdIndex((prev) => (prev + 1) % COMMANDS.length);
        }, 2800);
      }
    }, 70);

    return () => clearInterval(type);
  }, [cmdIndex]);

  return (
    <section id="hero">
      <div className="container">
        <div className="terminal-line" aria-hidden="true">
          <span className="prompt">$</span>
          <span>{command}</span>
          <span className="cursor">_</span>
        </div>
        <h2 className="hero-tagline" style={{ opacity: showTagline ? 1 : 0.85 }}>
          {profile.tagline}
        </h2>
        <p className="hero-subtitle">{profile.subtitle}</p>
      </div>
    </section>
  );
}
