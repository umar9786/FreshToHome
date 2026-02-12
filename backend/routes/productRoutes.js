import express from 'express';
import {
    getProducts,
    getMyProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
} from '../controllers/productController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public routes
router.get('/', getProducts);

// Protected farmer routes (must be before /:id)
router.get('/my-products', protect, authorize('farmer'), getMyProducts);
router.post('/', protect, authorize('farmer'), createProduct);

// Parameterized routes
router.get('/:id', getProductById);
router.put('/:id', protect, authorize('farmer', 'admin'), updateProduct);
router.delete('/:id', protect, authorize('farmer', 'admin'), deleteProduct);

export default router;
