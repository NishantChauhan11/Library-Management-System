import express from 'express'
import { registerUser, verifyOtp, completeProfile, loginUser, getProfile, updateProfile, getUsers, registerAdmin } from "../controllers/authController.js";
import { authenticateToken, authorizeRoles } from "../middleware/authMiddleware.js";

const router = express.Router();
// Public routes
router.post("/register", registerUser);
router.post("/verify-otp", verifyOtp);
router.post("/complete-profile", completeProfile);
router.post("/login", loginUser);
router.post("/register-admin", registerAdmin);

// Protected routes (any authenticated user)
router.get("/me", authenticateToken, getProfile);
router.put("/update-profile", authenticateToken, updateProfile);

// Admin-only routes
router.get("/users", authenticateToken, authorizeRoles("admin"), getUsers);

export default router;
