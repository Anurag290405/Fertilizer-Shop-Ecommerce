const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const {
    addOrderItems,
    getMyOrders,
    getOrders,
    getOrderById,
    updateOrderToPaid,
    verifyOrderPayment,
    updateOrderToDelivered,
} = require('../controllers/orderController.js');
const { protect, admin } = require('../middleware/authMiddleware.js');
const { validateRequest } = require('../middleware/validateMiddleware.js');

router.route('/')
    .post(
        protect,
        [
            body('orderItems').isArray({ min: 1 }).withMessage('Order items are required'),
            body('shippingAddress.address').notEmpty().withMessage('Shipping address is required'),
            body('shippingAddress.city').notEmpty().withMessage('City is required'),
            body('shippingAddress.postalCode').notEmpty().withMessage('Postal code is required'),
            body('shippingAddress.country').notEmpty().withMessage('Country is required'),
            body('paymentMethod').isIn(['PayPal', 'Razorpay']).withMessage('Invalid payment method'),
            body('totalPrice').isFloat({ gt: 0 }).withMessage('Total price must be greater than 0'),
        ],
        validateRequest,
        addOrderItems
    )
    .get(protect, admin, getOrders);
router.route('/myorders').get(protect, getMyOrders);
router.route('/:id').get(protect, getOrderById);
router.route('/:id/pay').put(protect, updateOrderToPaid);
router.route('/:id/verify-payment').put(
    protect,
    [
        body('provider').isIn(['PayPal', 'Razorpay']).withMessage('Invalid payment provider'),
        body('paymentId').notEmpty().withMessage('Payment ID is required'),
        body('status').isIn(['success', 'failed']).withMessage('Invalid payment status'),
    ],
    validateRequest,
    verifyOrderPayment
);
router.route('/:id/deliver').put(protect, admin, updateOrderToDelivered);

module.exports = router;
