import React from "react";

const About = ({ profile, stats }) => (
  <section id="about" className="py-24 px-6">
    <div className="max-w-6xl mx-auto">
      <p className="section-label">About</p>
      <h2 className="section-title">Backend-first. AI-aware. Impact-driven.</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <div className="space-y-4 text-muted text-base leading-relaxed">
          {profile.about.map((para, i) => <p key={i}>{para}</p>)}
        </div>

        <div className="grid grid-cols-2 gap-4">
          {stats.map((s, i) => (
            <div key={i} className="card">
              <span className="block text-3xl font-bold text-accent font-mono mb-1">{s.num}</span>
              <span className="text-xs text-muted">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default About;
