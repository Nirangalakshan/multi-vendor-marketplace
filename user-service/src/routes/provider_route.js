import express from "express";
const router = express.Router();
import {
  createProfile,
  getMyProfile,
  getStoreBySlug,
  getAllProviders,
  updateStore,
  toggleAvailability,
  addPortfolioImage,
  removePortfolioImage,
  adminGetAllProviders,
  approveProvider,
  suspendProvider,
} from "../controllers/provider_controller.js";
import { verifyToken, verifyRole } from "../middleware/verify_token.js";

// Public routes
router.get("/", getAllProviders);
router.get("/store/:slug", getStoreBySlug);

// Provider protected routes
router.post("/", verifyToken, verifyRole("provider"), createProfile);
router.get("/profile", verifyToken, verifyRole("provider"), getMyProfile);
router.put("/store", verifyToken, verifyRole("provider"), updateStore);
router.put(
  "/availability",
  verifyToken,
  verifyRole("provider"),
  toggleAvailability,
);
router.post(
  "/portfolio",
  verifyToken,
  verifyRole("provider"),
  addPortfolioImage,
);
router.delete(
  "/portfolio/:imageId",
  verifyToken,
  verifyRole("provider"),
  removePortfolioImage,
);

// Admin only routes
router.get(
  "/admin/all",
  verifyToken,
  verifyRole("admin"),
  adminGetAllProviders,
);
router.put(
  "/admin/:id/approve",
  verifyToken,
  verifyRole("admin"),
  approveProvider,
);
router.put(
  "/admin/:id/suspend",
  verifyToken,
  verifyRole("admin"),
  suspendProvider,
);

export default router;
