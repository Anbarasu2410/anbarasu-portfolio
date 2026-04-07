import React from "react";

const Experience = ({ experience }) => (
  <section id="experience" className="py-24 px-6">
    <div className="max-w-6xl mx-auto">
      <p className="section-label">Experience</p>
      <h2 className="section-title">Work History</h2>

      <div className="relative pl-8 border-l border-border space-y-8">
        {experience.map((job, i) => (
          <div key={i} className="relative">
            <span className="absolute -left-[2.35rem] top-5 w-3.5 h-3.5 rounded-full bg-accent border-2 border-bg shadow-[0_0_10px_rgba(108,99,255,0.5)]" />
            <div className="card">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-base font-semibold">{job.title}</h3>
                  <p className="text-sm text-accent mt-0.5">{job.company}</p>
                </div>
                <span className="text-xs text-dim font-mono whitespace-nowrap">{job.period}</span>
              </div>
              <ul className="space-y-2">
                {job.points.map((point, j) => (
                  <li
                    key={j}
                    className="text-sm text-muted pl-4 relative before:content-['▸'] before:absolute before:left-0 before:text-accent"
                    dangerouslySetInnerHTML={{ __html: point }}
                  />
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
