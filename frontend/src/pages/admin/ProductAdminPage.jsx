import { useMemo, useState } from 'react';
import {
    useCreateProductMutation,
    useDeleteProductMutation,
    useGetProductsQuery,
} from '../../slices/productsApiSlice';
import { useToast } from '../../components/ToastProvider';

const ProductAdminPage = () => {
    const toast = useToast();
    const [keyword, setKeyword] = useState('');
    const [pageNumber, setPageNumber] = useState(1);

    const params = useMemo(() => ({ keyword, pageNumber, pageSize: 10 }), [keyword, pageNumber]);
    const { data, isLoading, refetch } = useGetProductsQuery(params);
    const [createProduct, { isLoading: creating }] = useCreateProductMutation();
    const [deleteProduct, { isLoading: deleting }] = useDeleteProductMutation();

    const products = data?.products || [];

    const createHandler = async () => {
        try {
            await createProduct().unwrap();
            toast.success('Sample product created');
            refetch();
        } catch (error) {
            toast.error(error?.data?.message || error.error || 'Create failed');
        }
    };

    const deleteHandler = async (id) => {
        try {
            await deleteProduct(id).unwrap();
            toast.success('Product deleted');
            refetch();
        } catch (error) {
            toast.error(error?.data?.message || error.error || 'Delete failed');
        }
    };

    if (isLoading) return <div className="bg-white rounded shadow p-6">Loading products...</div>;

    return (
        <div className="bg-white rounded shadow p-6">
            <div className="flex flex-col sm:flex-row gap-3 justify-between mb-4">
                <h1 className="text-2xl font-bold">Product Management</h1>
                <button onClick={createHandler} disabled={creating} className="bg-green-700 text-white px-4 py-2 rounded hover:bg-green-800">
                    {creating ? 'Creating...' : 'Create Product'}
                </button>
            </div>
            <input
                className="w-full border rounded px-3 py-2 mb-4"
                placeholder="Search products..."
                value={keyword}
                onChange={(e) => {
                    setKeyword(e.target.value);
                    setPageNumber(1);
                }}
            />
            <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="px-3 py-2 text-left">Name</th>
                            <th className="px-3 py-2 text-left">Price</th>
                            <th className="px-3 py-2 text-left">Stock</th>
                            <th className="px-3 py-2 text-left">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((product) => (
                            <tr key={product._id} className="border-t">
                                <td className="px-3 py-2">{product.name}</td>
                                <td className="px-3 py-2">${product.price}</td>
                                <td className="px-3 py-2">{product.stock ?? product.countInStock}</td>
                                <td className="px-3 py-2">
                                    <button onClick={() => deleteHandler(product._id)} disabled={deleting} className="text-red-600 hover:underline">Delete</button>
                                </td>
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

export default ProductAdminPage;
