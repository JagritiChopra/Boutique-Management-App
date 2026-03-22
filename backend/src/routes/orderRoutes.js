import { Router } from "express";
import { body } from "express-validator";
import {
  getAllOrders,
  createOrder,
  getOrderById,
  updateOrder,
  updateOrderStatus,
  updatePayment,
  deleteOrder,
} from "../controllers/orderController.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = Router();

router.use(protect);

// GET /api/orders?status=&paymentStatus=&clientId=&deliveryDateFrom=&deliveryDateTo=&page=&limit=
router.get("/", getAllOrders);

router.post(
  "/",
  [
    body("client").notEmpty().withMessage("Client ID required"),
    body("name").notEmpty().withMessage("Order name required"),
    body("deliveryDate").isISO8601().withMessage("Valid delivery date required"),
  ],
  createOrder
);

router.get("/:id", getOrderById);

router.put("/:id", updateOrder);

// PATCH /api/orders/:id/status  — quick status update
router.patch(
  "/:id/status",
  [body("status").isIn(["not_started", "in_progress", "ready", "delivered"])],
  updateOrderStatus
);

// PATCH /api/orders/:id/payment  — update paid amount
router.patch(
  "/:id/payment",
  [body("paidAmount").isNumeric().withMessage("paidAmount must be a number")],
  updatePayment
);

router.delete("/:id", adminOnly, deleteOrder);

export default router;
