import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useGetOrdersQuery } from '../../slices/ordersApiSlice';

const OrderAdminPage = () => {
    const [pageNumber, setPageNumber] = useState(1);
    const { data, isLoading, error } = useGetOrdersQuery({ pageNumber, pageSize: 10 });

    if (isLoading) return <div className="bg-white rounded shadow p-6">Loading orders...</div>;
    if (error) return <div className="bg-white rounded shadow p-6">{error?.data?.message || error.error}</div>;

    const orders = data?.orders || [];

    return (
        <div className="bg-white rounded shadow p-6">
            <h1 className="text-2xl font-bold mb-4">Order Management</h1>
            <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="px-3 py-2 text-left">ID</th>
                            <th className="px-3 py-2 text-left">User</th>
                            <th className="px-3 py-2 text-left">Total</th>
                            <th className="px-3 py-2 text-left">Paid</th>
                            <th className="px-3 py-2 text-left">Delivered</th>
                            <th className="px-3 py-2 text-left">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map((order) => (
                            <tr key={order._id} className="border-t">
                                <td className="px-3 py-2">{order._id.slice(-8)}</td>
                                <td className="px-3 py-2">{order.user?.name || '-'}</td>
                                <td className="px-3 py-2">${order.totalPrice}</td>
                                <td className="px-3 py-2">{order.isPaid ? 'Yes' : 'No'}</td>
                                <td className="px-3 py-2">{order.isDelivered ? 'Yes' : 'No'}</td>
                                <td className="px-3 py-2"><Link className="text-green-700 hover:underline" to={`/order/${order._id}`}>View</Link></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="flex gap-2 mt-4">
                <button className="px-3 py-1 border rounded disabled:opacity-50" disabled={pageNumber <= 1} onClick={() => setPageNumber((p) => p - 1)}>Prev</button>
                <span className="px-2 py-1">Page {data?.page || 1} / {data?.pages || 1}</span>
                <button className="px-3 py-1 border rounded disabled:opacity-50" disabled={(data?.page || 1) >= (data?.pages || 1)} onClick={() => setPageNumber((p) => p + 1)}>Next</button>
            </div>
        </div>
    );
};

export default OrderAdminPage;
