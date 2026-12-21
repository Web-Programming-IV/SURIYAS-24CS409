import { Router } from "express";
import {
  createCostume, deleteCostume, getCostume, listCostumes, updateCostume
} from "../controllers/costumeController.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.get("/", listCostumes);
router.get("/:id", getCostume);
router.post("/", requireAuth, createCostume);
router.put("/:id", requireAuth, updateCostume);
router.delete("/:id", requireAuth, deleteCostume);

export default router;
