import mongoose from "mongoose";
const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  description: String,
  image: String,
  category: String,
  supplierId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  stock: { type: Number, default: 1 },
  createdAt: { type: Date, default: Date.now }
});
export default mongoose.model("Product", productSchema);
