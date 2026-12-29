const express = require("express");
const app = express();
const port = process.env.PORT || 5000;
const mongoose = require("mongoose");
require("dotenv").config();
const cors = require("cors");
const cookieParser = require("cookie-parser");
const cloudinary = require("cloudinary").v2;

app.set("trust proxy", 1);

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const isProd = process.env.NODE_ENV === "production";
const rawOrigins =
  process.env.CORS_ORIGIN ||
  process.env.CLIENT_URL ||
  "http://localhost:5173";
const allowedOrigins = rawOrigins
  .split(",")
  .map((o) => o.trim().replace(/\/+$/, ""))
  .filter(Boolean);

if (!isProd && !allowedOrigins.includes("http://localhost:5173")) {
  allowedOrigins.push("http://localhost:5173");
}

app.use(express.json({ limit: "25mb" }));

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);
      const normalized = origin.replace(/\/+$/, "");
      if (allowedOrigins.includes(normalized)) {
        return callback(null, true);
      }
      return callback(new Error(`Origin ${origin} not allowed by CORS`));
    },
    credentials: true,
  })
);

app.use(
  express.urlencoded({
    limit: "25mb",
    extended: true,
  })
);

app.use(cookieParser());

app.get("/", (req, res) => {
  res.send("CUET Trade Portal Backend is running!");
});

app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    db: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
  });
});

const authRoute = require("./src/users/user.route");

app.use("/api/auth", authRoute);

const productRoute = require("./src/products/products.route");

app.use("/api/products", productRoute);

const orderRoute = require("./src/orders/orders.route");

app.use("/api/orders", orderRoute);

const uploadRoute = require("./src/uploads/upload.route");

app.use("/api/upload", uploadRoute);

const cartRoutes = require("./src/carts/cart.route");
app.use("/api/cart", cartRoutes);

main()
  .then(() => console.log("MongoDB is succesfully connected"))
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect(process.env.DB_URL);
}

app.listen(port, () => {
  console.log(`CUET Trade Portal backend listening on port ${port}`);
});
