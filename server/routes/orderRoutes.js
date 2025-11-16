import express from "express";
import { createOrder, listOrders, getOrder } from "../controllers/orderController.js";

const router = express.Router();

router.get("/", listOrders);
router.post("/", createOrder);
router.get("/:id", getOrder);

export default router;
