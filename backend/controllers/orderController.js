import Order from '../models/Order.js';
import Product from '../models/Product.js';

// @desc    Create an order
// @route   POST /api/orders
export const createOrder = async (req, res) => {
    try {
        const { products, shippingAddress } = req.body;

        if (!products || products.length === 0) {
            return res.status(400).json({ message: 'No products in order' });
        }
        if (!shippingAddress) {
            return res.status(400).json({ message: 'Shipping address is required' });
        }

        // Calculate total and validate products
        let totalAmount = 0;
        const orderProducts = [];

        for (const item of products) {
            const product = await Product.findById(item.productId);
            if (!product) {
                return res.status(404).json({ message: `Product ${item.productId} not found` });
            }
            const priceAtPurchase = product.price;
            totalAmount += priceAtPurchase * item.quantity;
            orderProducts.push({
                productId: product._id,
                quantity: item.quantity,
                priceAtPurchase,
            });
        }

        // Use the farmerId from the first product
        const firstProduct = await Product.findById(products[0].productId);

        const order = await Order.create({
            customerId: req.user._id,
            farmerId: firstProduct.farmerId,
            products: orderProducts,
            totalAmount,
            shippingAddress,
        });

        res.status(201).json(order);
    } catch (error) {
        console.error('Create order error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get orders for logged-in customer
// @route   GET /api/orders/my-orders
export const getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({ customerId: req.user._id }).sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get orders for a farmer
// @route   GET /api/orders/farmer-orders
export const getFarmerOrders = async (req, res) => {
    try {
        const orders = await Order.find({ farmerId: req.user._id }).sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get all orders (admin)
// @route   GET /api/orders
export const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find().sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Update order status
// @route   PUT /api/orders/:id/status
export const updateOrderStatus = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);
        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        const { status } = req.body;
        const validStatuses = ['Pending', 'Accepted', 'Rejected', 'Out for Delivery', 'Delivered', 'Cancelled'];
        if (!validStatuses.includes(status)) {
            return res.status(400).json({ message: 'Invalid status' });
        }

        order.status = status;
        await order.save();
        res.json(order);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};
