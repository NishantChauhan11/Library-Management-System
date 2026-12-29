import express from 'express'
import { searchStudentsByRoll } from "../controllers/studentController.js";
import { authenticateToken, authorizeRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/search-by-roll", authenticateToken, authorizeRoles("admin"), searchStudentsByRoll);

export default router;
