import express from "express";
import {
  register,
  login,
  refreshToken,
  logout,
} from "../controllers/auth_controller.js";
import verifyToken from "../middleware/verify_token.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/refresh-token", refreshToken);
router.post("/logout", logout);

// Test protected route
router.get("/me", verifyToken, (req, res) => {
  res.json({ user: req.user });
});

export default router;
