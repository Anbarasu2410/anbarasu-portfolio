import React from "react";

const PromptEngineering = ({ data }) => (
  <section id="prompt" className="py-24 px-6">
    <div className="max-w-6xl mx-auto">
      <p className="section-label">Prompt Engineering</p>
      <h2 className="section-title">Designing Inputs That Drive AI Output</h2>

      <p className="text-muted text-base max-w-2xl mb-10">{data.intro}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
        {data.examples.map((ex, i) => (
          <div key={i} className="card">
            <span className="block text-4xl font-bold text-border font-mono mb-2">{ex.num}</span>
            <p className="text-xs font-semibold text-accent uppercase tracking-widest mb-3">{ex.label}</p>
            <div className="bg-bg border border-border rounded-lg p-4 mb-3">
              <code className="font-mono text-sm text-green-300 leading-relaxed whitespace-pre-wrap">{ex.code}</code>
            </div>
            <p className="text-sm text-muted">{ex.result}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {data.benefits.map((b, i) => (
          <div key={i} className="card text-center">
            <span className="text-3xl block mb-3">{b.icon}</span>
            <h4 className="font-semibold text-sm mb-2">{b.title}</h4>
            <p className="text-sm text-muted">{b.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default PromptEngineering;
