/**
 * Serves the HTML/CSS/JS folder and POST /api/create-order for Razorpay Checkout.
 * Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in .env (from Razorpay Dashboard).
 * Run: npm install && npm start — open http://localhost:3000
 */
require("dotenv").config();
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });
const express = require("express");
const cors = require("cors");
const Razorpay = require("razorpay");

const app = express();
app.use(cors());
app.use(express.json());

const root = __dirname;

app.get("/", function (req, res) {
    res.sendFile(path.join(root, "main.html"));
});

app.use(express.static(root));

const keyId = process.env.RAZORPAY_KEY_ID;
const keySecret = process.env.RAZORPAY_KEY_SECRET;
const razorpay =
    keyId && keySecret
        ? new Razorpay({
              key_id: keyId,
              key_secret: keySecret,
          })
        : null;

app.post("/api/create-order", async function (req, res) {
    if (!razorpay) {
        return res.status(503).json({
            error: "Razorpay keys missing. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET to .env",
        });
    }
    var amountPaise = Number(req.body && req.body.amountPaise);
    if (!amountPaise || amountPaise < 100 || amountPaise > 9999999900) {
        return res.status(400).json({ error: "Invalid amountPaise (use paise, min 100)" });
    }
    try {
        var order = await razorpay.orders.create({
            amount: amountPaise,
            currency: "INR",
            receipt: "rcpt_" + Date.now(),
        });
        return res.json({
            orderId: order.id,
            amount: order.amount,
            currency: order.currency,
        });
    } catch (e) {
        return res.status(500).json({
            error: e.error && e.error.description ? e.error.description : e.message || "Order creation failed",
        });
    }
});

var PORT = Number(process.env.PORT) || 3000;
app.listen(PORT, function () {
    console.log("Hotel menu site: http://localhost:" + PORT);
    if (!razorpay) {
        console.warn("Razorpay: set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in .env for online pay.");
    }
});
