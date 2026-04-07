import { Router } from "express";
import {
  getAll,
  getProfile,
  getStats,
  getSkills,
  getExperience,
  getProjects,
  getPromptEngineering,
} from "../controllers/profileController.js";

const router = Router();

router.get("/", getAll);
router.get("/info", getProfile);
router.get("/stats", getStats);
router.get("/skills", getSkills);
router.get("/experience", getExperience);
router.get("/projects", getProjects);
router.get("/prompt", getPromptEngineering);

export default router;
