import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/auth.js";
import costumeRoutes from "./routes/costumes.js";
import designRoutes from "./routes/designs.js";
import contactRoutes from "./routes/contact.js";
import { errorHandler, notFound } from "./middleware/errorHandler.js";

if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET must be set in backend/.env.");

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (req, res) => res.json({ status: "ok", service: "suriya-custom-api" }));
app.use("/api/auth", authRoutes);
app.use("/api/costumes", costumeRoutes);
app.use("/api/designs", designRoutes);
app.use("/api/contact", contactRoutes);
app.use(notFound);
app.use(errorHandler);

const port = process.env.PORT || 5000;
connectDB()
  .then(() => app.listen(port, () => console.log(`SURIYA CUSTOM API listening on http://localhost:${port}`)))
  .catch((error) => {
    console.error("Could not start the API:", error.message);
    process.exit(1);
  });
