import express from "express";
const router = express.Router();
import {
  getProfile,
  createProfile,
  updateProfile,
  addAddress,
  deleteAddress,
  addToWishlist,
  removeFromWishlist,
} from "../controllers/customer_controller.js";
import { verifyToken, verifyRole } from "../middleware/verify_token.js";

router.use(verifyToken); // all routes protected

router.post("/", createProfile);
router.get("/profile", getProfile);
router.put("/profile", updateProfile);
router.post("/addresses", addAddress);
router.delete("/addresses/:addressId", deleteAddress);
router.post("/wishlist", addToWishlist);
router.delete("/wishlist/:listingId", removeFromWishlist);

export default router;
