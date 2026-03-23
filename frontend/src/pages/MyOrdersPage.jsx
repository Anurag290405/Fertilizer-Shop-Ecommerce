import { Link } from 'react-router-dom';
import { useGetMyOrdersQuery } from '../slices/ordersApiSlice';

const MyOrdersPage = () => {
    const { data: orders = [], isLoading, error } = useGetMyOrdersQuery();

    if (isLoading) return <h2 className="container mx-auto px-4 py-8">Loading orders...</h2>;
    if (error) return <div className="container mx-auto px-4 py-8">{error?.data?.message || error.error}</div>;

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-2xl font-bold mb-6">My Orders</h1>
            {orders.length === 0 ? (
                <div className="bg-white p-6 rounded shadow text-gray-600">No orders yet.</div>
            ) : (
                <div className="bg-white rounded shadow overflow-x-auto">
                    <table className="min-w-full text-sm">
                        <thead className="bg-gray-100 text-left">
                            <tr>
                                <th className="px-4 py-3">ID</th>
                                <th className="px-4 py-3">Date</th>
                                <th className="px-4 py-3">Total</th>
                                <th className="px-4 py-3">Paid</th>
                                <th className="px-4 py-3">Delivered</th>
                                <th className="px-4 py-3">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map((order) => (
                                <tr key={order._id} className="border-t">
                                    <td className="px-4 py-3">{order._id.slice(-8)}</td>
                                    <td className="px-4 py-3">{new Date(order.createdAt).toLocaleDateString()}</td>
                                    <td className="px-4 py-3">${order.totalPrice}</td>
                                    <td className="px-4 py-3">{order.isPaid ? 'Yes' : 'No'}</td>
                                    <td className="px-4 py-3">{order.isDelivered ? 'Yes' : 'No'}</td>
                                    <td className="px-4 py-3">
                                        <Link to={`/order/${order._id}`} className="text-green-700 hover:underline">Details</Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default MyOrdersPage;
