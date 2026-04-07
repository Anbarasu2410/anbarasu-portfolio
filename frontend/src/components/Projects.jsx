import React, { useState } from "react";

const CoreCard = ({ p }) => (
  <div className="card flex flex-col gap-4">
    <div className="flex items-center justify-between">
      <span className="text-2xl">{p.icon}</span>
      <div className="flex flex-wrap gap-1.5 justify-end">
        {p.tags.map((t, i) => <span key={i} className="tag">{t}</span>)}
      </div>
    </div>
    <h3 className="font-semibold text-base">{p.title}</h3>
    <div className="space-y-2 text-sm">
      {[["Problem", p.problem], ["Solution", p.solution]].map(([label, val]) => (
        <div key={label}>
          <span className="text-[0.65rem] font-bold tracking-widest uppercase text-dim">{label}</span>
          <p className="text-muted mt-0.5">{val}</p>
        </div>
      ))}
      <div>
        <span className="text-[0.65rem] font-bold tracking-widest uppercase text-accent">Impact</span>
        <p className="text-muted mt-0.5">{p.impact}</p>
      </div>
    </div>
  </div>
);

const AiCard = ({ p }) => (
  <div className="card border-accent-2/20 hover:border-accent-2 flex flex-col gap-4">
    <div className="flex items-center justify-between">
      <span className="text-2xl">{p.icon}</span>
      <div className="flex flex-wrap gap-1.5 justify-end">
        {p.tags.map((t, i) => <span key={i} className="tag">{t}</span>)}
      </div>
    </div>
    <h3 className="font-semibold text-base">{p.title}</h3>
    <ul className="space-y-2">
      {p.points.map((pt, i) => (
        <li key={i} className="text-sm text-muted pl-4 relative before:content-['✦'] before:absolute before:left-0 before:text-accent-2 before:text-[0.6rem] before:top-1">
          {pt}
        </li>
      ))}
    </ul>
  </div>
);

const Projects = ({ projects }) => {
  const [filter, setFilter] = useState("all");
  const core = projects.filter((p) => p.type === "core");
  const ai = projects.filter((p) => p.type === "ai");
  const visible = filter === "all" ? projects : projects.filter((p) => p.type === filter);

  return (
    <section id="projects" className="py-24 px-6 bg-bg-alt">
      <div className="max-w-6xl mx-auto">
        <p className="section-label">Projects</p>
        <h2 className="section-title">What I've Built</h2>

        {/* Filter tabs */}
        <div className="flex gap-3 mb-8">
          {["all", "core", "ai"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-200 ${
                filter === f
                  ? "bg-accent text-white border-accent"
                  : "border-border text-muted hover:border-accent hover:text-[#e2e2f0]"
              }`}
            >
              {f === "all" ? "All" : f === "core" ? "Engineering" : "AI Projects"}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visible.map((p, i) =>
            p.type === "core" ? <CoreCard key={i} p={p} /> : <AiCard key={i} p={p} />
          )}
        </div>
      </div>
    </section>
  );
};

export default Projects;
