import mongoose from "mongoose";

const providerSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
      unique: true, // links to auth service user ID
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    phone: {
      type: String,
      default: null,
    },
    avatar: {
      type: String,
      default: null,
    },

    // Store Info
    storeName: {
      type: String,
      required: true,
      trim: true,
    },
    storeSlug: {
      type: String,
      unique: true,
      lowercase: true, // e.g. "sues-cakes"
    },
    storeLogo: {
      type: String,
      default: null,
    },
    storeBanner: {
      type: String,
      default: null,
    },
    storeDescription: {
      type: String,
      default: null,
    },
    storeCategory: {
      type: String,
      enum: ["sweet_order", "handmade", "both"],
      required: true,
    },

    // Location
    city: {
      type: String,
      required: true,
    },
    address: {
      type: String,
      default: null,
    },

    // Status
    approvalStatus: {
      type: String,
      enum: ["pending", "approved", "suspended", "rejected"],
      default: "pending",
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },

    // Portfolio — photos of their work
    portfolio: [
      {
        imageUrl: String,
        caption: String,
        addedAt: { type: Date, default: Date.now },
      },
    ],

    // Stats (updated from other services via events)
    totalOrders: { type: Number, default: 0 },
    rating: { type: Number, default: 0 },
    totalReviews: { type: Number, default: 0 },
  },
  { timestamps: true },
);

const Provider = mongoose.model("Provider", providerSchema);

export default Provider;
