const express = require("express");
const router = express.Router();

const {
    createProduct,
    getProduct,
    updateProduct,
    getAllProducts
} = require("../controllers/productController");

router.post("/", createProduct);
router.get("/", getAllProducts);  
router.get("/:id", getProduct);
router.put("/:id", updateProduct);

module.exports = router;
