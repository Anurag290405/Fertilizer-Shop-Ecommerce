const Product = require('../models/Product.js');

// @desc    Fetch all products
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res) => {
    const pageSize = Number(req.query.pageSize) || 12;
    const page = Number(req.query.pageNumber) || 1;

    const keyword = req.query.keyword
        ? {
            $or: [
                { name: { $regex: req.query.keyword, $options: 'i' } },
                { brand: { $regex: req.query.keyword, $options: 'i' } },
                { category: { $regex: req.query.keyword, $options: 'i' } },
                { cropType: { $regex: req.query.keyword, $options: 'i' } },
            ],
        }
        : {};

    const count = await Product.countDocuments({ ...keyword });
    const products = await Product.find({ ...keyword })
        .sort({ createdAt: -1 })
        .limit(pageSize)
        .skip(pageSize * (page - 1));

    res.json({ products, page, pages: Math.ceil(count / pageSize), total: count });
};

// @desc    Fetch single product
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res) => {
    const product = await Product.findById(req.params.id);

    if (product) {
        res.json(product);
    } else {
        res.status(404);
        throw new Error('Product not found');
    }
};

// @desc    Create product
// @route   POST /api/products
// @access  Private/Admin
const createProduct = async (req, res) => {
    const product = new Product({
        user: req.user._id,
        name: 'Sample name',
        image: '/images/sample.jpg',
        brand: 'Sample brand',
        category: 'Fertilizer',
        description: 'Sample description',
        countInStock: 0,
        stock: 0,
        price: 0,
        cropType: 'general',
        fertilizerType: 'organic',
        nutrients: { n: 0, p: 0, k: 0 },
        usageInstructions: 'Follow product label dosage and timing.',
        safetyInfo: 'Wear gloves and avoid contact with eyes.',
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
};

// @desc    Update product
// @route   PUT /api/products/:id
// @access  Private/Admin
const updateProduct = async (req, res) => {
    const product = await Product.findById(req.params.id);

    if (!product) {
        res.status(404);
        throw new Error('Product not found');
    }

    product.name = req.body.name ?? product.name;
    product.price = req.body.price ?? product.price;
    product.description = req.body.description ?? product.description;
    product.image = req.body.image ?? product.image;
    product.brand = req.body.brand ?? product.brand;
    product.category = req.body.category ?? product.category;
    product.countInStock = req.body.countInStock ?? product.countInStock;
    product.stock = req.body.stock ?? product.countInStock;
    product.cropType = req.body.cropType ?? product.cropType;
    product.fertilizerType = req.body.fertilizerType ?? product.fertilizerType;
    product.nutrients = req.body.nutrients ?? product.nutrients;
    product.usageInstructions = req.body.usageInstructions ?? product.usageInstructions;
    product.safetyInfo = req.body.safetyInfo ?? product.safetyInfo;

    const updatedProduct = await product.save();
    res.json(updatedProduct);
};

// @desc    Delete product
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = async (req, res) => {
    const product = await Product.findById(req.params.id);

    if (!product) {
        res.status(404);
        throw new Error('Product not found');
    }

    await Product.deleteOne({ _id: product._id });
    res.json({ message: 'Product removed' });
};

module.exports = {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
};
