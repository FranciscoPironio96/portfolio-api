import { Router } from "express";
import { createProject, getAllProjects, getProjectById, updateProject, deleteProject } from "../controllers/project.controller.js";
import authMiddleware from "../middlewares/auth.middlewares.js";


const router = Router();


router.get('/', getAllProjects);
router.get('/:id', getProjectById);
router.post('/', authMiddleware, createProject);
router.put('/:id', authMiddleware, updateProject);
router.delete('/:id', authMiddleware, deleteProject);

export default router;