import mongoose from "mongoose";

const addressSchema = new mongoose.Schema({
  label: { type: String, required: true },
  street: { type: String, required: true },
  city: { type: String, required: true },
  state: { type: String, required: true },
  postalcode: { type: String, required: true },
  country: { type: String, required: true },
});

const customerSchema = new mongoose.Schema(
  {
    userID: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    phone: { type: String, required: true },
    address: [addressSchema],
    wishlist: [
      {
        listingID: String,
        dateAdded: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true },
);

const Customer = mongoose.model("Customer", customerSchema);

export default Customer;
