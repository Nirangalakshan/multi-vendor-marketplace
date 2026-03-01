import express from "express";
import cors from "cors";
import "dotenv/config";

import customerRoutes from "./routes/customer_route.js";
import providerRoutes from "./routes/provider_route.js";
import connectDB from "./config/db.js";

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  }),
);
app.use(express.json());

app.get("/", (req, res) => {
  res.send("server is running....");
});

// Routes
app.use("/api/customers", customerRoutes);
app.use("/api/providers", providerRoutes);

connectDB();

const PORT = process.env.PORT || 3002;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
