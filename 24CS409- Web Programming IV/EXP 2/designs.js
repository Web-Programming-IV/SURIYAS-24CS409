import { Router } from "express";
import { createDesign, listMyDesigns } from "../controllers/designController.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.post("/", createDesign);
router.get("/mine", requireAuth, listMyDesigns);
router.get("/", requireAuth, listMyDesigns);

export default router;
