const express = require("express");
const {
  getProducts,
  getProductsJson,
  insertOneProduct,
  insertManyProducts,
  updateOneProduct,
  updateManyProducts,
  replaceOneProduct,
  deleteOneProduct,
  deleteManyProducts,
} = require("../controllers/mongoController");

const router = express.Router();

router.get("/products", getProducts);

router.get("/products/json", getProductsJson);

router.post("/products", insertOneProduct);
router.post("/products/bulk", insertManyProducts);

router.patch("/products/:id", updateOneProduct);
router.patch("/products", updateManyProducts);

router.put("/products/:id", replaceOneProduct);

router.delete("/products/:id", deleteOneProduct);
router.delete("/products", deleteManyProducts);

module.exports = router;