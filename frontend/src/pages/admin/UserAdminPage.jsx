import { useMemo, useState } from 'react';
import { useDeleteUserMutation, useGetUsersQuery } from '../../slices/usersApiSlice';
import { useToast } from '../../components/ToastProvider';

const UserAdminPage = () => {
    const toast = useToast();
    const [keyword, setKeyword] = useState('');
    const [pageNumber, setPageNumber] = useState(1);
    const params = useMemo(() => ({ keyword, pageNumber, pageSize: 10 }), [keyword, pageNumber]);

    const { data, isLoading, error, refetch } = useGetUsersQuery(params);
    const [deleteUser, { isLoading: deleting }] = useDeleteUserMutation();

    const users = data?.users || [];

    const deleteHandler = async (id) => {
        try {
            await deleteUser(id).unwrap();
            toast.success('User deleted');
            refetch();
        } catch (err) {
            toast.error(err?.data?.message || err.error || 'Delete failed');
        }
    };

    if (isLoading) return <div className="bg-white rounded shadow p-6">Loading users...</div>;
    if (error) return <div className="bg-white rounded shadow p-6">{error?.data?.message || error.error}</div>;

    return (
        <div className="bg-white rounded shadow p-6">
            <h1 className="text-2xl font-bold mb-4">User Management</h1>
            <input
                className="w-full border rounded px-3 py-2 mb-4"
                placeholder="Search users..."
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
                            <th className="px-3 py-2 text-left">Email</th>
                            <th className="px-3 py-2 text-left">Admin</th>
                            <th className="px-3 py-2 text-left">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user) => (
                            <tr key={user._id} className="border-t">
                                <td className="px-3 py-2">{user.name}</td>
                                <td className="px-3 py-2">{user.email}</td>
                                <td className="px-3 py-2">{user.isAdmin ? 'Yes' : 'No'}</td>
                                <td className="px-3 py-2">
                                    {!user.isAdmin && (
                                        <button onClick={() => deleteHandler(user._id)} disabled={deleting} className="text-red-600 hover:underline">Delete</button>
                                    )}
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

export default UserAdminPage;
