import { Link, Outlet } from 'react-router-dom';

const AdminLayout = () => {
    return (
        <div className="container mx-auto px-4 py-8">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                <aside className="md:col-span-1 bg-white rounded shadow p-4 h-fit">
                    <h2 className="font-bold mb-4">Admin</h2>
                    <nav className="space-y-2">
                        <Link to="/admin" className="block hover:text-green-700">Dashboard</Link>
                        <Link to="/admin/products" className="block hover:text-green-700">Products</Link>
                        <Link to="/admin/orders" className="block hover:text-green-700">Orders</Link>
                        <Link to="/admin/users" className="block hover:text-green-700">Users</Link>
                    </nav>
                </aside>
                <section className="md:col-span-4">
                    <Outlet />
                </section>
            </div>
        </div>
    );
};

export default AdminLayout;
