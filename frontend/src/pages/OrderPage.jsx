import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
    useDeliverOrderMutation,
    useGetOrderDetailsQuery,
    useVerifyOrderPaymentMutation,
} from '../slices/ordersApiSlice';
import { useToast } from '../components/ToastProvider';

const OrderPage = () => {
    const { id: orderId } = useParams();
    const toast = useToast();
    const { userInfo } = useSelector((state) => state.auth);

    const { data: order, isLoading, refetch } = useGetOrderDetailsQuery(orderId);
    const [verifyOrderPayment, { isLoading: loadingVerify }] = useVerifyOrderPaymentMutation();
    const [deliverOrder, { isLoading: loadingDeliver }] = useDeliverOrderMutation();

    const simulatePayment = async (status) => {
        try {
            await verifyOrderPayment({
                orderId,
                provider: order.paymentMethod,
                paymentId: `${order.paymentMethod}-${Date.now()}`,
                status,
            }).unwrap();
            toast.success(status === 'success' ? 'Payment verified successfully' : 'Payment failed');
            refetch();
        } catch (error) {
            toast.error(error?.data?.message || error.error || 'Payment verification failed');
        }
    };

    const deliverHandler = async () => {
        try {
            await deliverOrder(orderId).unwrap();
            toast.success('Order marked delivered');
            refetch();
        } catch (error) {
            toast.error(error?.data?.message || error.error || 'Failed to mark delivered');
        }
    };

    if (isLoading) return <h2 className="container mx-auto px-4 py-8">Loading order...</h2>;

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-2xl font-bold mb-6">Order {order._id}</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2 space-y-4">
                    <div className="bg-white p-4 rounded shadow">
                        <h2 className="font-semibold mb-2">Shipping</h2>
                        <p>{order.shippingAddress.address}, {order.shippingAddress.city}, {order.shippingAddress.postalCode}, {order.shippingAddress.country}</p>
                        <p className={`mt-2 font-medium ${order.isDelivered ? 'text-green-700' : 'text-amber-700'}`}>
                            {order.isDelivered ? `Delivered on ${new Date(order.deliveredAt).toLocaleDateString()}` : 'Not delivered'}
                        </p>
                    </div>
                    <div className="bg-white p-4 rounded shadow">
                        <h2 className="font-semibold mb-2">Payment</h2>
                        <p>Method: {order.paymentMethod}</p>
                        <p className={`mt-2 font-medium ${order.isPaid ? 'text-green-700' : 'text-red-700'}`}>
                            {order.isPaid ? `Paid on ${new Date(order.paidAt).toLocaleDateString()}` : 'Not paid'}
                        </p>
                    </div>
                </div>
                <div className="bg-white p-4 rounded shadow h-fit space-y-3">
                    <h2 className="font-semibold">Summary</h2>
                    <div className="flex justify-between"><span>Items</span><span>${order.itemsPrice}</span></div>
                    <div className="flex justify-between"><span>Shipping</span><span>${order.shippingPrice}</span></div>
                    <div className="flex justify-between"><span>Tax</span><span>${order.taxPrice}</span></div>
                    <div className="flex justify-between font-bold"><span>Total</span><span>${order.totalPrice}</span></div>

                    {!order.isPaid && (
                        <div className="space-y-2 pt-3">
                            <button onClick={() => simulatePayment('success')} disabled={loadingVerify} className="w-full bg-green-700 text-white py-2 rounded hover:bg-green-800">Pay Success (Simulate)</button>
                            <button onClick={() => simulatePayment('failed')} disabled={loadingVerify} className="w-full bg-red-600 text-white py-2 rounded hover:bg-red-700">Pay Fail (Simulate)</button>
                        </div>
                    )}

                    {userInfo?.isAdmin && order.isPaid && !order.isDelivered && (
                        <button onClick={deliverHandler} disabled={loadingDeliver} className="w-full bg-blue-700 text-white py-2 rounded hover:bg-blue-800">
                            Mark Delivered
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default OrderPage;
