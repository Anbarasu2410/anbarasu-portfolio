import {
  profile,
  stats,
  skills,
  experience,
  projects,
  promptEngineering,
} from "../data/portfolioData.js";

export const getProfile = (_req, res) => {
  res.json({ success: true, data: profile });
};

export const getStats = (_req, res) => {
  res.json({ success: true, data: stats });
};

export const getSkills = (_req, res) => {
  res.json({ success: true, data: skills });
};

export const getExperience = (_req, res) => {
  res.json({ success: true, data: experience });
};

export const getProjects = (_req, res) => {
  res.json({ success: true, data: projects });
};

export const getPromptEngineering = (_req, res) => {
  res.json({ success: true, data: promptEngineering });
};

export const getAll = (_req, res) => {
  res.json({
    success: true,
    data: { profile, stats, skills, experience, projects, promptEngineering },
  });
};
