import express from "express";
import Stripe from "stripe";
import Razorpay from "razorpay";
import { STRIPE_SECRET, RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET } from "../config.js";
const router = express.Router();
const stripe = new Stripe(STRIPE_SECRET || "", { apiVersion: "2024-11-01" });
const razor = new Razorpay({ key_id: RAZORPAY_KEY_ID || "", key_secret: RAZORPAY_KEY_SECRET || "" });
router.post("/stripe/create-session", async (req, res) => {
  const { items, successUrl, cancelUrl } = req.body;
  try {
    const line_items = items.map(i => ({
      price_data: {
        currency: "usd",
        product_data: { name: i.name, images: i.image ? [i.image] : [] },
        unit_amount: Math.round(i.price * 100)
      },
      quantity: i.quantity
    }));
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items,
      mode: "payment",
      success_url: successUrl,
      cancel_url: cancelUrl
    });
    res.json({ id: session.id, url: session.url });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
router.post("/razorpay/create-order", async (req, res) => {
  const { amount, currency = "INR", receipt = "rcptid_1" } = req.body;
  try {
    const options = { amount: Math.round(amount * 100), currency, receipt };
    const order = await razor.orders.create(options);
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
export default router;
