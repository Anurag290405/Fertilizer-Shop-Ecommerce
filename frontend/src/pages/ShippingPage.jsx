import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { saveShippingAddress } from '../slices/cartSlice';
import { useToast } from '../components/ToastProvider';

const ShippingPage = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const toast = useToast();

    const { shippingAddress } = useSelector((state) => state.cart);

    const [address, setAddress] = useState(shippingAddress?.address || '');
    const [city, setCity] = useState(shippingAddress?.city || '');
    const [postalCode, setPostalCode] = useState(shippingAddress?.postalCode || '');
    const [country, setCountry] = useState(shippingAddress?.country || 'India');

    const submitHandler = (e) => {
        e.preventDefault();

        if (!address || !city || !postalCode || !country) {
            toast.error('Please fill all shipping fields');
            return;
        }

        dispatch(saveShippingAddress({ address, city, postalCode, country }));
        toast.success('Shipping address saved');
        navigate('/payment');
    };

    return (
        <div className="container mx-auto px-4 py-8 flex justify-center">
            <div className="w-full max-w-lg bg-white rounded-lg shadow-md p-8">
                <h1 className="text-2xl font-bold mb-6 text-gray-800">Shipping</h1>
                <form onSubmit={submitHandler} className="space-y-4">
                    <input className="w-full px-3 py-2 border rounded" placeholder="Address" value={address} onChange={(e) => setAddress(e.target.value)} />
                    <input className="w-full px-3 py-2 border rounded" placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} />
                    <input className="w-full px-3 py-2 border rounded" placeholder="Postal Code" value={postalCode} onChange={(e) => setPostalCode(e.target.value)} />
                    <input className="w-full px-3 py-2 border rounded" placeholder="Country" value={country} onChange={(e) => setCountry(e.target.value)} />
                    <button type="submit" className="w-full bg-green-700 text-white py-2 rounded hover:bg-green-800">Continue</button>
                </form>
            </div>
        </div>
    );
};

export default ShippingPage;
