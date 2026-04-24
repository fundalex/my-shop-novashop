const express = require("express");
const auth = require("../middleware/auth.middleware");
const {
  getCart,
  addCartItem,
  updateCartItem,
  deleteCartItem,
} = require("../controllers/cart.controller");

const router = express.Router();

router.use(auth);
router.get("/", getCart);
router.post("/", addCartItem);
router.put("/:productId", updateCartItem);
router.delete("/:productId", deleteCartItem);

module.exports = router;
