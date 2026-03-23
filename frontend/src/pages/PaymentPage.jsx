import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { savePaymentMethod } from '../slices/cartSlice';
import { useToast } from '../components/ToastProvider';

const PaymentPage = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const toast = useToast();

    const { shippingAddress, paymentMethod } = useSelector((state) => state.cart);
    const [method, setMethod] = useState(paymentMethod || 'Razorpay');

    useEffect(() => {
        if (!shippingAddress?.address) {
            navigate('/shipping');
        }
    }, [shippingAddress, navigate]);

    const submitHandler = (e) => {
        e.preventDefault();
        dispatch(savePaymentMethod(method));
        toast.success('Payment method saved');
        navigate('/placeorder');
    };

    return (
        <div className="container mx-auto px-4 py-8 flex justify-center">
            <div className="w-full max-w-lg bg-white rounded-lg shadow-md p-8">
                <h1 className="text-2xl font-bold mb-6 text-gray-800">Payment Method</h1>
                <form onSubmit={submitHandler}>
                    <div className="space-y-3 mb-6">
                        <label className="flex items-center gap-2">
                            <input
                                type="radio"
                                name="paymentMethod"
                                value="Razorpay"
                                checked={method === 'Razorpay'}
                                onChange={(e) => setMethod(e.target.value)}
                            />
                            Razorpay
                        </label>
                        <label className="flex items-center gap-2">
                            <input
                                type="radio"
                                name="paymentMethod"
                                value="PayPal"
                                checked={method === 'PayPal'}
                                onChange={(e) => setMethod(e.target.value)}
                            />
                            PayPal
                        </label>
                    </div>
                    <button type="submit" className="w-full bg-green-700 text-white py-2 rounded hover:bg-green-800">Continue</button>
                </form>
            </div>
        </div>
    );
};

export default PaymentPage;
