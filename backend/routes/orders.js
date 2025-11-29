import express from "express";
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import { authenticate } from "../middleware/authMiddleware.js";
import { requireRole } from "../middleware/roleMiddleware.js";
const router = express.Router();
router.post("/", async (req, res) => {
  try {
    const { items, amount, customerName, customerEmail, address, paymentId, paymentMethod } = req.body;
    const order = await Order.create({
      products: items,
      amount,
      customerName,
      customerEmail,
      address,
      paymentId,
      paymentMethod,
      status: "Pending"
    });
    for (const it of items) {
      await Product.findByIdAndUpdate(it.productId, { $inc: { stock: -Math.max(0, it.quantity) } });
    }
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
router.get("/", authenticate, requireRole("owner"), async (req, res) => {
  const orders = await Order.find().populate("products.productId");
  res.json(orders);
});
router.get("/supplier", authenticate, requireRole("supplier"), async (req, res) => {
  const supplierProducts = await Product.find({ supplierId: req.user._id }).select("_id");
  const ids = supplierProducts.map(p => p._id);
  const orders = await Order.find({ "products.productId": { $in: ids } }).populate("products.productId");
  res.json(orders);
});
router.put("/:id/status", authenticate, requireRole("owner"), async (req, res) => {
  const { status } = req.body;
  await Order.findByIdAndUpdate(req.params.id, { status });
  res.json({ message: "Status updated" });
});
export default router;
