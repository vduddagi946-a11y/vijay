import mongoose from "mongoose";
const orderSchema = new mongoose.Schema({
  products: [{ productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" }, quantity: Number, price: Number }],
  amount: Number,
  customerEmail: String,
  customerName: String,
  address: Object,
  paymentId: String,
  paymentMethod: String,
  status: { type: String, default: "Pending" },
  createdAt: { type: Date, default: Date.now }
});
export default mongoose.model("Order", orderSchema);
