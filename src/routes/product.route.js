const express = require('express');
const router = express.Router();
const { tokenValidation, verifyAdmin } = require('../middlewares/auth.middleware');
const {
    createProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    deleteProduct
} = require('../controllers/product.controller');

// Create product (admin only)
router.post('/create', tokenValidation, verifyAdmin, createProduct);

// Get all products
router.get('/', tokenValidation, getAllProducts);

// Get product by ID
router.get('/:id', tokenValidation, getProductById);

// Update product (admin only)
router.put('/update/:id', tokenValidation, verifyAdmin, updateProduct);

// Delete product (admin only)
router.delete('/delete/:id', tokenValidation, verifyAdmin, deleteProduct);

module.exports = router;

