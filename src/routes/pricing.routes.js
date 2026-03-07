import express from "express";
import {
  getPricing,
  updatePricing,
  resetPricing,
} from "../controllers/pricing.controller.js";

import { protect } from "../middlewares/auth.middleware.js";
import { authorizeRoles } from "../middlewares/role.middleware.js";

const router = express.Router();

router.get("/", protect, authorizeRoles("admin"), getPricing);

router.put("/", protect, authorizeRoles("admin"), updatePricing);

router.post("/reset", protect, authorizeRoles("admin"), resetPricing);

export default router;
