const mongoose = require('mongoose');

const reviewSchema = mongoose.Schema({
    name: { type: String, required: true },
    rating: { type: Number, required: true },
    comment: { type: String, required: true },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User',
    },
}, {
    timestamps: true,
});

const productSchema = mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User',
    },
    name: {
        type: String,
        required: true,
    },
    image: {
        type: String,
        required: true,
    },
    brand: {
        type: String,
        required: true,
    },
    category: {
        type: String,
        required: true,
    },
    cropType: {
        type: String,
        required: true,
        default: 'general',
    },
    fertilizerType: {
        type: String,
        required: true,
        enum: ['organic', 'chemical', 'bio', 'mixed'],
        default: 'organic',
    },
    nutrients: {
        n: { type: Number, required: true, default: 0 },
        p: { type: Number, required: true, default: 0 },
        k: { type: Number, required: true, default: 0 },
    },
    description: {
        type: String,
        required: true,
    },
    usageInstructions: {
        type: String,
        required: true,
        default: 'Follow the product label for dosage and frequency.',
    },
    safetyInfo: {
        type: String,
        required: true,
        default: 'Store in a cool, dry place and keep away from children.',
    },
    reviews: [reviewSchema],
    rating: {
        type: Number,
        required: true,
        default: 0,
    },
    numReviews: {
        type: Number,
        required: true,
        default: 0,
    },
    price: {
        type: Number,
        required: true,
        default: 0,
    },
    countInStock: {
        type: Number,
        required: true,
        default: 0,
    },
    stock: {
        type: Number,
        required: true,
        default: 0,
    },
}, {
    timestamps: true,
});

productSchema.pre('validate', function (next) {
    if (this.stock === undefined || this.stock === null) {
        this.stock = this.countInStock;
    }

    if (this.countInStock === undefined || this.countInStock === null) {
        this.countInStock = this.stock;
    }

    next();
});

productSchema.index({ name: 'text', brand: 'text', category: 'text', cropType: 'text' });

const Product = mongoose.model('Product', productSchema);

module.exports = Product;
