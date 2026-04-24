const prisma = require("../prisma/client");

async function getCart(req, res, next) {
  try {
    const userId = req.user.userId;
    const items = await prisma.cartItem.findMany({
      where: { userId },
      include: { product: true },
      orderBy: { id: "desc" },
    });

    const total = items.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0,
    );
    return res.json({ items, total });
  } catch (error) {
    return next(error);
  }
}

async function addCartItem(req, res, next) {
  try {
    const userId = req.user.userId;
    const productId = Number(req.body.productId);
    const quantity = Number(req.body.quantity || 1);

    if (!productId || quantity < 1) {
      return res.status(400).json({ message: "invalid productId or quantity" });
    }

    const product = await prisma.product.findUnique({ where: { id: productId } });
    if (!product) {
      return res.status(404).json({ message: "product not found" });
    }

    const cartItem = await prisma.cartItem.upsert({
      where: { userId_productId: { userId, productId } },
      update: { quantity: { increment: quantity } },
      create: { userId, productId, quantity },
      include: { product: true },
    });

    return res.status(201).json(cartItem);
  } catch (error) {
    return next(error);
  }
}

async function updateCartItem(req, res, next) {
  try {
    const userId = req.user.userId;
    const productId = Number(req.params.productId);
    const quantity = Number(req.body.quantity);

    if (!productId || !quantity || quantity < 1) {
      return res.status(400).json({ message: "quantity must be >= 1" });
    }

    const existing = await prisma.cartItem.findUnique({
      where: { userId_productId: { userId, productId } },
    });
    if (!existing) {
      return res.status(404).json({ message: "cart item not found" });
    }

    const updated = await prisma.cartItem.update({
      where: { userId_productId: { userId, productId } },
      data: { quantity },
      include: { product: true },
    });
    return res.json(updated);
  } catch (error) {
    return next(error);
  }
}

async function deleteCartItem(req, res, next) {
  try {
    const userId = req.user.userId;
    const productId = Number(req.params.productId);

    await prisma.cartItem.delete({
      where: { userId_productId: { userId, productId } },
    });

    return res.json({ message: "cart item deleted" });
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({ message: "cart item not found" });
    }
    return next(error);
  }
}

module.exports = {
  getCart,
  addCartItem,
  updateCartItem,
  deleteCartItem,
};
