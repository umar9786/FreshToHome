import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    image: { type: String, default: '' },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true, default: 0 },
    category: {
        type: String,
        enum: ['Fruits', 'Vegetables', 'Grains'],
        required: true,
    },
    farmerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    farmerName: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
});

export default mongoose.model('Product', productSchema);
