import express from "express";
import {
  getIssues, getStudentIssues, issueManualBooks, returnBook, applyFine,
  clearFine, getFineSettings, updateFineSettings
} from "../controllers/bookController.js";
import { authenticateToken, authorizeRoles } from "../middleware/authMiddleware.js";


const router = express.Router();
// Public/student-visible fine settings routes
router.get("/fine-settings", authenticateToken, getFineSettings);

// Student route to see their own manual issues
router.get("/issues/student", authenticateToken, authorizeRoles("user"), getStudentIssues);

// Admin-only routes
router.get("/issues", authenticateToken, authorizeRoles("admin"), getIssues);
router.post("/issue-manual", authenticateToken, authorizeRoles("admin"), issueManualBooks);
router.put("/issues/:id/return", authenticateToken, authorizeRoles("admin"), returnBook);
router.put("/issues/:id/fine", authenticateToken, authorizeRoles("admin"), applyFine);
router.put("/issues/:id/clear-fine", authenticateToken, authorizeRoles("admin"), clearFine);
router.put("/fine-settings", authenticateToken, authorizeRoles("admin"), updateFineSettings);

export default router;
