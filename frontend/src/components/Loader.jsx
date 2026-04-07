import React from "react";

const Loader = () => (
  <div className="min-h-screen bg-bg flex items-center justify-center">
    <div className="flex flex-col items-center gap-4">
      <div className="w-10 h-10 border-2 border-border border-t-accent rounded-full animate-spin" />
      <p className="text-muted text-sm font-mono">Loading portfolio...</p>
    </div>
  </div>
);

export default Loader;
