const express = require("express");
const auth = require("../middleware/auth.middleware");
const { createOrder, getOrders } = require("../controllers/order.controller");

const router = express.Router();

router.use(auth);
router.post("/", createOrder);
router.get("/", getOrders);

module.exports = router;
