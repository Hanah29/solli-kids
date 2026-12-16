
const Product = require("../models/Product");

// GET ALL PRODUCTS
const getProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });

    const formattedProducts = products.map((product) => ({
      id: product._id.toString(),
      name: product.name,
      price: product.price,
      oldPrice: product.oldPrice,
      category: product.category,
      badge: product.badge,
      emoji: product.emoji,
      description: product.description,
      inStock: product.inStock,
    }));

    res.status(200).json({
      count: formattedProducts.length,
      products: formattedProducts,
    });
  } catch (error) {
    console.error("Get products error:", error.message);
    res.status(500).json({
      message: "Unable to retrieve products.",
    });
  }
};

// GET ONE PRODUCT
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found.",
      });
    }

    res.status(200).json({
      product: {
        id: product._id.toString(),
        name: product.name,
        price: product.price,
        oldPrice: product.oldPrice,
        category: product.category,
        badge: product.badge,
        emoji: product.emoji,
        description: product.description,
        inStock: product.inStock,
      },
    });
  } catch (error) {
    console.error("Get product error:", error.message);
    res.status(400).json({
      message: "Invalid product ID.",
    });
  }
};

module.exports = {
  getProducts,
  getProductById,
};
