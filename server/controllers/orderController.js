import { Order } from "../models/Order.js";

export const createOrder = async (req, res, next) => {
  try {
    const { items = [], quantity = 1, cafe } = req.body || {};
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: "items[] required" });
    }
    // Normalize items if they are strings like ["espresso"]
    const normalized = items.map(it =>
      typeof it === "string" ? { id: it } : it
    );

    const doc = await Order.create({ items: normalized, quantity, cafe });
    res.status(201).json(doc.toJSON());
  } catch (err) {
    next(err);
  }
};

export const listOrders = async (_req, res, next) => {
  try {
    const docs = await Order.find().sort({ createdAt: -1 }).limit(100).lean();
    const out = docs.map(d => ({ ...d, id: d._id.toString(), _id: undefined }));
    res.json(out);
  } catch (err) {
    next(err);
  }
};

export const getOrder = async (req, res, next) => {
  try {
    const doc = await Order.findById(req.params.id).lean();
    if (!doc) return res.status(404).json({ error: "Order not found" });
    res.json({ ...doc, id: doc._id.toString(), _id: undefined });
  } catch (err) {
    next(err);
  }
};
