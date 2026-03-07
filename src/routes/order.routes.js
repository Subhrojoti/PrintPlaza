import express from "express";
import {
  getAllOrders,
  getOrderById,
  updateOrderStatus,
} from "../controllers/order.controller.js";

import { protect } from "../middlewares/auth.middleware.js";
import { authorizeRoles } from "../middlewares/role.middleware.js";

const router = express.Router();

router.get("/", protect, authorizeRoles("admin"), getAllOrders);

router.get("/:id", protect, authorizeRoles("admin"), getOrderById);

router.patch(
  "/:id/status",
  protect,
  authorizeRoles("admin"),
  updateOrderStatus,
);

export default router;
