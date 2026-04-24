const prisma = require("../prisma/client");

async function updateStock(req, res, next) {
  try {
    const productId = Number(req.params.productId);
    const stock = Number(req.body.stock);

    if (!productId || Number.isNaN(stock) || stock < 0) {
      return res.status(400).json({ message: "invalid productId or stock" });
    }

    const product = await prisma.product.update({
      where: { id: productId },
      data: { stock },
    });
    return res.json(product);
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({ message: "product not found" });
    }
    return next(error);
  }
}

async function increaseStock(req, res, next) {
  try {
    const productId = Number(req.params.productId);
    const amount = Number(req.body.amount || 0);
    if (!productId || amount <= 0) {
      return res.status(400).json({ message: "amount must be > 0" });
    }

    const product = await prisma.product.update({
      where: { id: productId },
      data: { stock: { increment: amount } },
    });
    return res.json(product);
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({ message: "product not found" });
    }
    return next(error);
  }
}

module.exports = {
  updateStock,
  increaseStock,
};
