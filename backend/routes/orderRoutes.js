import express from 'express';
import {
    createOrder,
    getMyOrders,
    getFarmerOrders,
    getAllOrders,
    updateOrderStatus,
} from '../controllers/orderController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

// Customer routes
router.post('/', protect, authorize('customer'), createOrder);
router.get('/my-orders', protect, authorize('customer'), getMyOrders);

// Farmer routes
router.get('/farmer-orders', protect, authorize('farmer'), getFarmerOrders);
router.put('/:id/status', protect, authorize('farmer', 'admin'), updateOrderStatus);

// Admin routes
router.get('/', protect, authorize('admin'), getAllOrders);

export default router;
