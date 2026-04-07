import React from "react";

const Skills = ({ skills }) => (
  <section id="skills" className="py-24 px-6 bg-bg-alt">
    <div className="max-w-6xl mx-auto">
      <p className="section-label">Skills</p>
      <h2 className="section-title">Tech Stack</h2>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {skills.map((group, i) => (
          <div key={i} className="card">
            <h3 className="text-sm font-semibold mb-3 flex items-center gap-1">
              <span className="text-accent">{group.icon}</span> {group.category}
            </h3>
            <ul className="space-y-2">
              {group.items.map((item, j) => (
                <li key={j} className="text-sm text-muted pl-3 relative before:content-['→'] before:absolute before:left-0 before:text-accent before:text-xs before:top-0.5">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
