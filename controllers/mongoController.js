const Product = require("../models/productModel");

async function getProducts(req, res) {
  try {
    const products = await Product.find(
      {},
      {
        name: 1,
        description: 1,
        price: 1,
      }
    ).sort({ createdAt: -1 });

    res.render("products/products.ejs", {
      pageTitle: "Products from MongoDB",
      products,
    });
  } catch (error) {
    console.error("MongoDB products error:", error.message);

    res.status(500).send(`Failed to load products from MongoDB: ${error.message}`);
  }
}

async function getProductsJson(req, res) {
  try {
    const products = await Product.find(
      {},
      {
        name: 1,
        description: 1,
        price: 1,
      }
    ).sort({ createdAt: -1 });

    res.json(products);
  } catch (error) {
    res.status(500).json({
      message: "Failed to load products",
      error: error.message,
    });
  }
}

async function insertOneProduct(req, res) {
  try {
    const { name, description, price } = req.body;

    const product = await Product.create({
      name,
      description,
      price,
    });

    res.status(201).json({
      message: "Product inserted successfully",
      product,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to insert product",
      error: error.message,
    });
  }
}

async function insertManyProducts(req, res) {
  try {
    const products = await Product.insertMany(req.body.products);

    res.status(201).json({
      message: "Products inserted successfully",
      products,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to insert products",
      error: error.message,
    });
  }
}

async function updateOneProduct(req, res) {
  try {
    const { id } = req.params;
    const update = req.body;

    const result = await Product.updateOne({ _id: id }, { $set: update });

    res.json({
      message: "Product updated successfully",
      result,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update product",
      error: error.message,
    });
  }
}

async function updateManyProducts(req, res) {
  try {
    const { maxPrice, newDescription } = req.body;

    const result = await Product.updateMany(
      { price: { $lte: maxPrice } },
      { $set: { description: newDescription } }
    );

    res.json({
      message: "Products updated successfully",
      result,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update products",
      error: error.message,
    });
  }
}

async function replaceOneProduct(req, res) {
  try {
    const { id } = req.params;
    const { name, description, price } = req.body;

    const result = await Product.replaceOne(
      { _id: id },
      {
        name,
        description,
        price,
      }
    );

    res.json({
      message: "Product replaced successfully",
      result,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to replace product",
      error: error.message,
    });
  }
}

async function deleteOneProduct(req, res) {
  try {
    const { id } = req.params;

    const result = await Product.deleteOne({ _id: id });

    res.json({
      message: "Product deleted successfully",
      result,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete product",
      error: error.message,
    });
  }
}

async function deleteManyProducts(req, res) {
  try {
    const { maxPrice } = req.body;

    const result = await Product.deleteMany({
      price: { $lte: maxPrice },
    });

    res.json({
      message: "Products deleted successfully",
      result,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete products",
      error: error.message,
    });
  }
}

module.exports = {
  getProducts,
  getProductsJson,
  insertOneProduct,
  insertManyProducts,
  updateOneProduct,
  updateManyProducts,
  replaceOneProduct,
  deleteOneProduct,
  deleteManyProducts,
};