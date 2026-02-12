import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  farmerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  products: [{
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    quantity: Number,
    priceAtPurchase: Number
  }],
  totalAmount: { type: Number, required: true },
  status: {
    type: String,
    enum: ['Pending', 'Accepted', 'Rejected', 'Out for Delivery', 'Delivered', 'Cancelled'],
    default: 'Pending'
  },
  shippingAddress: { type: String, required: true },
  paymentStatus: { type: String, default: 'Pending' },
  paymentResult: {
    transactionId: String,
    paidAt: Date,
    method: String,
    raw: Object
  },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Order', orderSchema);
