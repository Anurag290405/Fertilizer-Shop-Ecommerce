import { useState } from 'react';
import { ShoppingCart, User, Menu, X, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useLogoutMutation } from '../slices/usersApiSlice';
import { logout } from '../slices/authSlice';
import { useToast } from './ToastProvider';

const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [userMenuOpen, setUserMenuOpen] = useState(false);

    const dispatch = useDispatch();
    const toast = useToast();

    const { userInfo } = useSelector((state) => state.auth);
    const { cartItems } = useSelector((state) => state.cart);
    const [logoutApiCall] = useLogoutMutation();

    const cartCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

    const logoutHandler = async () => {
        try {
            await logoutApiCall().unwrap();
            dispatch(logout());
            setUserMenuOpen(false);
            setMenuOpen(false);
            toast.success('Logged out successfully');
        } catch (error) {
            toast.error(error?.data?.message || error.error || 'Logout failed');
        }
    };

    return (
        <header className="bg-green-700 text-white shadow-md">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center relative">
                <Link to="/" className="text-2xl font-bold flex items-center">
                    🌱 FertilizerShop
                </Link>

                <nav className="hidden md:flex space-x-8 items-center">
                    <Link to="/cart" className="flex items-center hover:text-green-200 relative">
                        <ShoppingCart className="w-5 h-5 mr-1" />
                        Cart
                        {cartCount > 0 && (
                            <span className="ml-2 text-xs bg-amber-400 text-gray-900 px-2 py-0.5 rounded-full font-semibold">
                                {cartCount}
                            </span>
                        )}
                    </Link>

                    {userInfo ? (
                        <div className="relative">
                            <button
                                type="button"
                                onClick={() => setUserMenuOpen((prev) => !prev)}
                                className="flex items-center hover:text-green-200"
                            >
                                <User className="w-5 h-5 mr-1" />
                                {userInfo.name}
                                <ChevronDown className="w-4 h-4 ml-1" />
                            </button>
                            {userMenuOpen && (
                                <div className="absolute right-0 mt-2 w-44 bg-white text-gray-800 rounded shadow-lg py-2 z-20">
                                    <Link to="/profile" className="block px-4 py-2 hover:bg-gray-100">Profile</Link>
                                    <Link to="/myorders" className="block px-4 py-2 hover:bg-gray-100">My Orders</Link>
                                    {userInfo.isAdmin && <Link to="/admin" className="block px-4 py-2 hover:bg-gray-100">Admin Panel</Link>}
                                    <button type="button" onClick={logoutHandler} className="w-full text-left px-4 py-2 hover:bg-gray-100">Logout</button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <Link to="/login" className="flex items-center hover:text-green-200">
                            <User className="w-5 h-5 mr-1" />
                            Sign In
                        </Link>
                    )}
                </nav>

                <button className="md:hidden" onClick={() => setMenuOpen((prev) => !prev)}>
                    {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {menuOpen && (
                <nav className="md:hidden px-4 pb-4 space-y-2 bg-green-800">
                    <Link to="/cart" onClick={() => setMenuOpen(false)} className="block py-2">Cart ({cartCount})</Link>
                    {userInfo ? (
                        <>
                            <Link to="/profile" onClick={() => setMenuOpen(false)} className="block py-2">Profile</Link>
                            <Link to="/myorders" onClick={() => setMenuOpen(false)} className="block py-2">My Orders</Link>
                            {userInfo.isAdmin && <Link to="/admin" onClick={() => setMenuOpen(false)} className="block py-2">Admin Panel</Link>}
                            <button type="button" onClick={logoutHandler} className="block py-2 text-left w-full">Logout</button>
                        </>
                    ) : (
                        <Link to="/login" onClick={() => setMenuOpen(false)} className="block py-2">Sign In</Link>
                    )}
                </nav>
            )}
        </header>
    );
};

export default Header;
