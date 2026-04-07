import React from "react";

const Hero = ({ profile }) => (
  <section id="home" className="min-h-screen flex items-center pt-20 pb-16 px-6">
    <div className="max-w-6xl mx-auto w-full flex flex-col lg:flex-row items-center gap-12">

      {/* Text */}
      <div className="flex-1">
        <span className="inline-flex items-center gap-2 text-xs font-semibold text-green-400 bg-green-400/10 border border-green-400/20 px-3 py-1.5 rounded-full mb-6">
          <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
          Available for opportunities
        </span>

        <h1 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight mb-5">
          I build{" "}
          <span className="text-accent">scalable backend systems</span> and{" "}
          <span className="text-accent">AI-powered applications</span> that solve real business problems.
        </h1>

        <p className="text-muted text-lg max-w-xl mb-8">
          Full Stack Engineer with expertise in APIs, system design, and AI integrations.
          Focused on performance, scalability, and real-world impact.
        </p>

        <div className="flex flex-wrap gap-4 mb-8">
          <a href="#projects" className="btn-primary">View Projects</a>
          <a href="#contact" className="btn-secondary">Contact Me</a>
        </div>

        <div className="flex flex-wrap gap-5 text-sm text-dim">
          <span>📍 {profile.location}</span>
          <span>Node.js · React · AI/LLM</span>
        </div>
      </div>

      {/* Code card */}
      <div className="flex-shrink-0 w-full lg:w-auto">
        <div className="bg-surface border border-border rounded-xl overflow-hidden shadow-2xl min-w-[300px]">
          <div className="flex items-center gap-2 px-4 py-3 bg-surface-2 border-b border-border">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
            <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
            <span className="w-3 h-3 rounded-full bg-[#28c840]" />
            <span className="ml-2 text-xs text-dim font-mono">engineer.js</span>
          </div>
          <pre className="p-5 font-mono text-sm leading-loose overflow-x-auto">
            <code>
              <span className="text-purple-400">const </span>
              <span className="text-blue-400">anbarasu</span>
              {" = {\n"}
              {"  role: "}
              <span className="text-green-300">"Full Stack Engineer"</span>
              {",\n  focus: ["}
              <span className="text-green-300">"Backend"</span>
              {", "}
              <span className="text-green-300">"AI"</span>
              {", "}
              <span className="text-green-300">"APIs"</span>
              {"],\n  stack: ["}
              <span className="text-green-300">"Node.js"</span>
              {", "}
              <span className="text-green-300">"React"</span>
              {", "}
              <span className="text-green-300">"MongoDB"</span>
              {"],\n  ai: ["}
              <span className="text-green-300">"LLM"</span>
              {", "}
              <span className="text-green-300">"RAG"</span>
              {", "}
              <span className="text-green-300">"Prompts"</span>
              {"],\n  available: "}
              <span className="text-purple-400">true</span>
              {"\n};"}
            </code>
          </pre>
        </div>
      </div>

    </div>
  </section>
);

export default Hero;
