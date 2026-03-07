import express from "express";
import {
  getActiveServices,
  getAllServices,
  createService,
  updateService,
  deleteService,
} from "../controllers/service.controller.js";

import { protect } from "../middlewares/auth.middleware.js";
import { authorizeRoles } from "../middlewares/role.middleware.js";

const router = express.Router();

/* Public / mobile app */
router.get("/active", getActiveServices);

/* Admin routes */
router.get("/", protect, authorizeRoles("admin"), getAllServices);

router.post("/", protect, authorizeRoles("admin"), createService);

router.put("/:id", protect, authorizeRoles("admin"), updateService);

router.delete("/:id", protect, authorizeRoles("admin"), deleteService);

export default router;
