import { Link, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useCreateOrderMutation } from '../slices/ordersApiSlice';
import { clearCartItems } from '../slices/cartSlice';
import { useToast } from '../components/ToastProvider';

const PlaceOrderPage = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const toast = useToast();
    const cart = useSelector((state) => state.cart);

    const [createOrder, { isLoading }] = useCreateOrderMutation();

    useEffect(() => {
        if (!cart.shippingAddress?.address) {
            navigate('/shipping');
        }

        if (!cart.paymentMethod) {
            navigate('/payment');
        }
    }, [cart.shippingAddress, cart.paymentMethod, navigate]);

    const placeOrderHandler = async () => {
        try {
            const res = await createOrder({
                orderItems: cart.cartItems,
                shippingAddress: cart.shippingAddress,
                paymentMethod: cart.paymentMethod,
                itemsPrice: cart.itemsPrice,
                shippingPrice: cart.shippingPrice,
                taxPrice: cart.taxPrice,
                totalPrice: cart.totalPrice,
            }).unwrap();

            dispatch(clearCartItems());
            toast.success('Order created successfully');
            navigate(`/order/${res._id}`);
        } catch (error) {
            toast.error(error?.data?.message || error.error || 'Failed to place order');
        }
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-2xl font-bold mb-6">Place Order</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2 space-y-4">
                    <div className="bg-white p-4 rounded shadow">
                        <h2 className="font-semibold mb-2">Shipping</h2>
                        <p>{cart.shippingAddress.address}, {cart.shippingAddress.city}, {cart.shippingAddress.postalCode}, {cart.shippingAddress.country}</p>
                    </div>
                    <div className="bg-white p-4 rounded shadow">
                        <h2 className="font-semibold mb-2">Payment</h2>
                        <p>Method: {cart.paymentMethod}</p>
                    </div>
                    <div className="bg-white p-4 rounded shadow">
                        <h2 className="font-semibold mb-2">Order Items</h2>
                        {cart.cartItems.length === 0 ? (
                            <p>Your cart is empty.</p>
                        ) : (
                            <div className="space-y-3">
                                {cart.cartItems.map((item) => (
                                    <div key={item._id} className="flex items-center justify-between">
                                        <Link to={`/product/${item._id}`} className="text-green-700 hover:underline">{item.name}</Link>
                                        <span>{item.qty} x ${item.price} = ${(item.qty * item.price).toFixed(2)}</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
                <div className="bg-white p-4 rounded shadow h-fit">
                    <h2 className="font-semibold mb-4">Order Summary</h2>
                    <div className="space-y-2 text-sm">
                        <div className="flex justify-between"><span>Items</span><span>${cart.itemsPrice}</span></div>
                        <div className="flex justify-between"><span>Shipping</span><span>${cart.shippingPrice}</span></div>
                        <div className="flex justify-between"><span>Tax</span><span>${cart.taxPrice}</span></div>
                        <div className="flex justify-between font-bold text-base"><span>Total</span><span>${cart.totalPrice}</span></div>
                    </div>
                    <button
                        type="button"
                        onClick={placeOrderHandler}
                        disabled={cart.cartItems.length === 0 || isLoading}
                        className="w-full mt-4 bg-green-700 text-white py-2 rounded hover:bg-green-800 disabled:bg-gray-400"
                    >
                        {isLoading ? 'Placing...' : 'Place Order'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PlaceOrderPage;
