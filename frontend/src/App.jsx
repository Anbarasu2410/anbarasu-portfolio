import React from "react";
import usePortfolio from "./hooks/usePortfolio";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import PromptEngineering from "./components/PromptEngineering";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Loader from "./components/Loader";

const App = () => {
  const { data, loading, error } = usePortfolio();

  if (loading) return <Loader />;

  if (error)
    return (
      <div className="min-h-screen flex items-center justify-center text-muted">
        <p>Failed to load portfolio data. Make sure the backend is running.</p>
      </div>
    );

  const { profile, stats, skills, experience, projects, promptEngineering } = data;

  return (
    <div className="bg-bg text-[#e2e2f0] font-sans">
      <Navbar name={profile.name} />
      <main>
        <Hero profile={profile} />
        <About profile={profile} stats={stats} />
        <Skills skills={skills} />
        <Experience experience={experience} />
        <Projects projects={projects} />
        <PromptEngineering data={promptEngineering} />
        <Contact profile={profile} />
      </main>
      <Footer name={profile.name} />
    </div>
  );
};

export default App;
