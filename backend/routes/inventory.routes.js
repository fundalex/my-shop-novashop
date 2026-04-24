const express = require("express");
const auth = require("../middleware/auth.middleware");
const {
  updateStock,
  increaseStock,
} = require("../controllers/inventory.controller");

const router = express.Router();

router.use(auth);
router.put("/:productId", updateStock);
router.patch("/:productId/increase", increaseStock);

module.exports = router;
