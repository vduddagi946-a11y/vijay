import express from "express";
import multer from "multer";
import Product from "../models/Product.js";
import { authenticate } from "../middleware/authMiddleware.js";
import path from "path";
import fs from "fs";
const router = express.Router();
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = "uploads";
    if (!fs.existsSync(dir)) fs.mkdirSync(dir);
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, Date.now() + ext);
  }
});
const upload = multer({ storage });
router.get("/", async (req, res) => {
  const q = req.query.q;
  const filter = {};
  if (q) filter.name = { $regex: q, $options: "i" };
  const products = await Product.find(filter).populate("supplierId", "name email");
  res.json(products);
});
router.get("/:id", async (req, res) => {
  const p = await Product.findById(req.params.id).populate("supplierId", "name email");
  res.json(p);
});
router.post("/", authenticate, upload.single("image"), async (req, res) => {
  const { name, price, description, category, stock } = req.body;
  const image = req.file ? `/${req.file.path.replace(/\\/g, "/")}` : req.body.image;
  try {
    const product = await Product.create({
      name,
      price: Number(price),
      description,
      image,
      category,
      stock: Number(stock || 1),
      supplierId: req.user._id
    });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
router.put("/:id", authenticate, async (req, res) => {
  try {
    const prod = await Product.findById(req.params.id);
    if (!prod) return res.status(404).json({ message: "Not found" });
    if (req.user.role !== "owner" && prod.supplierId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Forbidden" });
    }
    const updates = req.body;
    await Product.findByIdAndUpdate(req.params.id, updates, { new: true });
    res.json({ message: "Updated" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
router.delete("/:id", authenticate, async (req, res) => {
  try {
    const prod = await Product.findById(req.params.id);
    if (!prod) return res.status(404).json({ message: "Not found" });
    if (req.user.role !== "owner" && prod.supplierId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Forbidden" });
    }
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
export default router;
