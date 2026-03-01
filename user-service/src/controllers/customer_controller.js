import Customer from "../models/customer_model.js";

// Get my profile
export const getProfile = async (req, res) => {
  try {
    const customer = await Customer.findOne({ userId: req.user.id });
    if (!customer) {
      return res.status(404).json({ message: "Customer profile not found" });
    }
    res.status(200).json(customer);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Create profile (called right after registration)
export const createProfile = async (req, res) => {
  try {
    const { name, email } = req.body;

    const existing = await Customer.findOne({ userId: req.user.id });
    if (existing) {
      return res.status(400).json({ message: "Profile already exists" });
    }

    const customer = await Customer.create({
      userId: req.user.id,
      name,
      email,
    });

    res.status(201).json(customer);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Update profile
export const updateProfile = async (req, res) => {
  try {
    const { name, phone, avatar } = req.body;

    const customer = await Customer.findOneAndUpdate(
      { userId: req.user.id },
      { name, phone, avatar },
      { new: true },
    );

    if (!customer) {
      return res.status(404).json({ message: "Customer not found" });
    }

    res.status(200).json(customer);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Add address
export const addAddress = async (req, res) => {
  try {
    const { label, street, city, state, postalCode, isDefault } = req.body;

    const customer = await Customer.findOne({ userId: req.user.id });
    if (!customer) {
      return res.status(404).json({ message: "Customer not found" });
    }

    // If new address is default, unset others
    if (isDefault) {
      customer.addresses.forEach((addr) => (addr.isDefault = false));
    }

    customer.addresses.push({
      label,
      street,
      city,
      state,
      postalCode,
      isDefault,
    });
    await customer.save();

    res.status(200).json(customer.addresses);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Delete address
export const deleteAddress = async (req, res) => {
  try {
    const customer = await Customer.findOne({ userId: req.user.id });
    if (!customer) {
      return res.status(404).json({ message: "Customer not found" });
    }

    customer.addresses = customer.addresses.filter(
      (addr) => addr._id.toString() !== req.params.addressId,
    );
    await customer.save();

    res.status(200).json(customer.addresses);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Add to wishlist
export const addToWishlist = async (req, res) => {
  try {
    const { listingId } = req.body;

    const customer = await Customer.findOne({ userId: req.user.id });
    if (!customer) {
      return res.status(404).json({ message: "Customer not found" });
    }

    const alreadyAdded = customer.wishlist.find(
      (item) => item.listingId === listingId,
    );
    if (alreadyAdded) {
      return res.status(400).json({ message: "Already in wishlist" });
    }

    customer.wishlist.push({ listingId });
    await customer.save();

    res.status(200).json({ message: "Added to wishlist" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Remove from wishlist
export const removeFromWishlist = async (req, res) => {
  try {
    const customer = await Customer.findOne({ userId: req.user.id });
    if (!customer) {
      return res.status(404).json({ message: "Customer not found" });
    }

    customer.wishlist = customer.wishlist.filter(
      (item) => item.listingId !== req.params.listingId,
    );
    await customer.save();

    res.status(200).json({ message: "Removed from wishlist" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
