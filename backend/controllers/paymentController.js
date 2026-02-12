import Order from '../models/Order.js';
import crypto from 'crypto';

export const simulatePayment = async (req, res) => {
  try {
    const { orderId, paymentDetails } = req.body;
    if (!orderId || !paymentDetails) {
      return res.status(400).json({ message: 'orderId and paymentDetails are required' });
    }

    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ message: 'Order not found' });

    if (req.user.role !== 'admin' && req.user.role !== 'customer') {
      return res.status(403).json({ message: 'Only customer can make payment' });
    }
    if (req.user.role === 'customer' && order.customerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You can only pay for your own orders' });
    }

    const { cardNumber, nameOnCard, expiry, cvv } = paymentDetails;
    if (!cardNumber || !nameOnCard || !expiry || !cvv) {
      return res.status(400).json({ message: 'Incomplete paymentDetails' });
    }

    const txId = 'FT' + crypto.randomBytes(8).toString('hex');

    order.paymentStatus = 'Paid';
    order.paymentResult = {
      transactionId: txId,
      paidAt: new Date(),
      method: 'Simulated Card',
      raw: {
        nameOnCard,
        last4: String(cardNumber).slice(-4)
      }
    };

    await order.save();

    return res.json({
      message: 'Payment simulated successfully',
      transactionId: txId,
      orderId: order._id,
      paymentStatus: order.paymentStatus
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};
