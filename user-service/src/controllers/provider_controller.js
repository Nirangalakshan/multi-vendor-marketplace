import Provider from "../models/provider_model.js";

// Helper to generate store slug
const generateSlug = (storeName) => {
  return storeName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
};

// Create provider profile (right after registration)
export const createProfile = async (req, res) => {
  try {
    const { name, email, storeName, storeCategory, city } = req.body;

    const existing = await Provider.findOne({ userId: req.user.id });
    if (existing) {
      return res.status(400).json({ message: "Profile already exists" });
    }

    // Generate unique slug
    let slug = generateSlug(storeName);
    const slugExists = await Provider.findOne({ storeSlug: slug });
    if (slugExists) slug = `${slug}-${Date.now()}`;

    const provider = await Provider.create({
      userId: req.user.id,
      name,
      email,
      storeName,
      storeSlug: slug,
      storeCategory,
      city,
    });

    res.status(201).json(provider);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get my profile (provider)
export const getMyProfile = async (req, res) => {
  try {
    const provider = await Provider.findOne({ userId: req.user.id });
    if (!provider) {
      return res.status(404).json({ message: "Provider profile not found" });
    }
    res.status(200).json(provider);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get public store page by slug
export const getStoreBySlug = async (req, res) => {
  try {
    const provider = await Provider.findOne({
      storeSlug: req.params.slug,
      approvalStatus: "approved",
    });

    if (!provider) {
      return res.status(404).json({ message: "Store not found" });
    }

    res.status(200).json(provider);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get all approved providers (public browsing)
export const getAllProviders = async (req, res) => {
  try {
    const { category, city, page = 1, limit = 10 } = req.query;

    const filter = { approvalStatus: "approved" };
    if (category) filter.storeCategory = category;
    if (city) filter.city = new RegExp(city, "i");

    const providers = await Provider.find(filter)
      .select("-userId -refreshToken")
      .sort({ rating: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Provider.countDocuments(filter);

    res.status(200).json({
      providers,
      totalPages: Math.ceil(total / limit),
      currentPage: Number(page),
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Update store info
export const updateStore = async (req, res) => {
  try {
    const {
      storeName,
      storeLogo,
      storeBanner,
      storeDescription,
      phone,
      city,
      address,
    } = req.body;

    const provider = await Provider.findOneAndUpdate(
      { userId: req.user.id },
      {
        storeName,
        storeLogo,
        storeBanner,
        storeDescription,
        phone,
        city,
        address,
      },
      { new: true },
    );

    if (!provider) {
      return res.status(404).json({ message: "Provider not found" });
    }

    res.status(200).json(provider);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Toggle availability
export const toggleAvailability = async (req, res) => {
  try {
    const provider = await Provider.findOne({ userId: req.user.id });
    if (!provider) {
      return res.status(404).json({ message: "Provider not found" });
    }

    provider.isAvailable = !provider.isAvailable;
    await provider.save();

    res.status(200).json({
      message: `You are now ${provider.isAvailable ? "available" : "unavailable"}`,
      isAvailable: provider.isAvailable,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Add portfolio image
export const addPortfolioImage = async (req, res) => {
  try {
    const { imageUrl, caption } = req.body;

    const provider = await Provider.findOne({ userId: req.user.id });
    if (!provider) {
      return res.status(404).json({ message: "Provider not found" });
    }

    provider.portfolio.push({ imageUrl, caption });
    await provider.save();

    res.status(200).json(provider.portfolio);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Remove portfolio image
export const removePortfolioImage = async (req, res) => {
  try {
    const provider = await Provider.findOne({ userId: req.user.id });
    if (!provider) {
      return res.status(404).json({ message: "Provider not found" });
    }

    provider.portfolio = provider.portfolio.filter(
      (img) => img._id.toString() !== req.params.imageId,
    );
    await provider.save();

    res.status(200).json(provider.portfolio);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ---- ADMIN ONLY ----

// Get all providers (admin)
export const adminGetAllProviders = async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;

    const filter = {};
    if (status) filter.approvalStatus = status;

    const providers = await Provider.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Provider.countDocuments(filter);

    res.status(200).json({
      providers,
      totalPages: Math.ceil(total / limit),
      currentPage: Number(page),
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Approve provider
export const approveProvider = async (req, res) => {
  try {
    const provider = await Provider.findByIdAndUpdate(
      req.params.id,
      { approvalStatus: "approved" },
      { new: true },
    );

    if (!provider) {
      return res.status(404).json({ message: "Provider not found" });
    }

    res.status(200).json({ message: "Provider approved", provider });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Suspend provider
export const suspendProvider = async (req, res) => {
  try {
    const provider = await Provider.findByIdAndUpdate(
      req.params.id,
      { approvalStatus: "suspended" },
      { new: true },
    );

    if (!provider) {
      return res.status(404).json({ message: "Provider not found" });
    }

    res.status(200).json({ message: "Provider suspended", provider });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
