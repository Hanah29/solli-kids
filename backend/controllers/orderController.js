
const Order = require("../models/Order");
const Product = require("../models/Product");

// ======================================
// CREATE NEW ORDER
// ======================================

const createOrder = async (req, res) => {
  try {
    const {
      items,
      customer,
      shippingAddress,
      paymentMethod,
    } = req.body;

    const userId = req.user._id || req.user.id;

    // Validate required information
    if (
      !items ||
      !Array.isArray(items) ||
      items.length === 0
    ) {
      return res.status(400).json({
        message: "Your order must contain at least one product.",
      });
    }

    if (
      !customer?.firstName ||
      !customer?.lastName ||
      !customer?.email ||
      !customer?.phone ||
      !shippingAddress?.address ||
      !shippingAddress?.city ||
      !shippingAddress?.country
    ) {
      return res.status(400).json({
        message: "Please provide all customer and delivery information.",
      });
    }

    if (paymentMethod !== "cash") {
      return res.status(400).json({
        message: "Currently, only Cash on Delivery is available.",
      });
    }

    // Get actual product prices from MongoDB
    const orderItems = [];
    let total = 0;

    for (const item of items) {
      const productId = item.product || item._id || item.id;

      if (!productId) {
        return res.status(400).json({
          message: "Invalid product information.",
        });
      }

      const product = await Product.findById(productId);

      if (!product) {
        return res.status(404).json({
          message: `Product not found: ${item.name || productId}`,
        });
      }

      if (product.inStock === false) {
        return res.status(400).json({
          message: `${product.name} is currently out of stock.`,
        });
      }

      const quantity = Number(item.quantity);

      if (
        !Number.isInteger(quantity) ||
        quantity < 1
      ) {
        return res.status(400).json({
          message: "Invalid product quantity.",
        });
      }

      const price = Number(product.price);

      if (!Number.isFinite(price) || price < 0) {
        return res.status(400).json({
          message: "Invalid product price.",
        });
      }

      orderItems.push({
        product: product._id,
        name: product.name,
        price,
        quantity,
        size: item.size || "",
        emoji: product.emoji || "🛍️",
      });

      total += price * quantity;
    }

    // Create order number
    const orderNumber = `SOLLI-${Date.now()}-${Math.floor(
      Math.random() * 1000
    )}`;

    // Save order in MongoDB
    const order = await Order.create({
      user: userId,
      orderNumber,
      items: orderItems,
      customer,
      shippingAddress,
      paymentMethod,
      total,
      status: "Pending",
    });

    return res.status(201).json({
      success: true,
      message: "Your SOLLI KIDS order has been placed successfully!",
      order,
    });

  } catch (error) {
    console.error("Create order error:", error);

    return res.status(500).json({
      message: "Unable to place your order.",
      error: error.message,
    });
  }
};

// ======================================
// GET LOGGED-IN CUSTOMER ORDERS
// ======================================

const getMyOrders = async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;

    const orders = await Order.find({
      user: userId,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: orders.length,
      orders,
    });

  } catch (error) {
    console.error("Get customer orders error:", error);

    return res.status(500).json({
      message: "Unable to retrieve your orders.",
      error: error.message,
    });
  }
};

// ======================================
// GET ONE CUSTOMER ORDER
// ======================================

const getOrderById = async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;

    const order = await Order.findOne({
      _id: req.params.id,
      user: userId,
    });

    if (!order) {
      return res.status(404).json({
        message: "Order not found.",
      });
    }

    return res.status(200).json({
      success: true,
      order,
    });

  } catch (error) {
    console.error("Get order error:", error);

    return res.status(500).json({
      message: "Unable to retrieve this order.",
      error: error.message,
    });
  }
};

module.exports = {
  createOrder,
  getMyOrders,
  getOrderById,
};
