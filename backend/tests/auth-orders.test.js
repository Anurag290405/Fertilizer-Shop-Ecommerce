const mongoose = require('mongoose');
const request = require('supertest');
const { MongoMemoryServer } = require('mongodb-memory-server');

process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test_secret';
process.env.CLIENT_URL = 'http://localhost:5173';

const app = require('../server');
const Product = require('../models/Product');

let mongoServer;

beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    const uri = mongoServer.getUri();
    await mongoose.connect(uri);
});

afterEach(async () => {
    const collections = mongoose.connection.collections;
    for (const key of Object.keys(collections)) {
        await collections[key].deleteMany({});
    }
});

afterAll(async () => {
    await mongoose.connection.close();
    await mongoServer.stop();
});

describe('Auth and Orders API', () => {
    test('register, login, profile, and order flow', async () => {
        const agent = request.agent(app);

        const registerRes = await agent.post('/api/users').send({
            name: 'Test User',
            email: 'test@example.com',
            password: 'password123',
        });

        expect(registerRes.status).toBe(201);
        expect(registerRes.body.email).toBe('test@example.com');

        const profileRes = await agent.get('/api/users/profile');
        expect(profileRes.status).toBe(200);
        expect(profileRes.body.email).toBe('test@example.com');

        const loginRes = await agent.post('/api/users/login').send({
            email: 'test@example.com',
            password: 'password123',
        });
        expect(loginRes.status).toBe(200);

        const product = await Product.create({
            user: new mongoose.Types.ObjectId(),
            name: 'Test Fertilizer',
            image: '/images/test.jpg',
            brand: 'TestBrand',
            category: 'Fertilizer',
            cropType: 'wheat',
            fertilizerType: 'organic',
            nutrients: { n: 10, p: 10, k: 10 },
            description: 'Sample product',
            usageInstructions: 'Use as directed',
            safetyInfo: 'Wear gloves',
            price: 100,
            countInStock: 10,
            stock: 10,
        });

        const orderRes = await agent.post('/api/orders').send({
            orderItems: [
                {
                    name: product.name,
                    qty: 1,
                    image: product.image,
                    price: product.price,
                    product: product._id,
                },
            ],
            shippingAddress: {
                address: '123 Street',
                city: 'Pune',
                postalCode: '411001',
                country: 'India',
            },
            paymentMethod: 'Razorpay',
            itemsPrice: 100,
            taxPrice: 15,
            shippingPrice: 0,
            totalPrice: 115,
        });

        expect(orderRes.status).toBe(201);
        expect(orderRes.body.orderItems).toHaveLength(1);

        const myOrdersRes = await agent.get('/api/orders/myorders');
        expect(myOrdersRes.status).toBe(200);
        expect(myOrdersRes.body).toHaveLength(1);
    });
});
