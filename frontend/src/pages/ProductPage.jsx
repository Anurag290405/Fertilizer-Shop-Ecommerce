import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Star } from 'lucide-react';
import { useGetProductDetailsQuery } from '../slices/productsApiSlice';
import { addToCart } from '../slices/cartSlice';

const ProductPage = () => {
    const { id: productId } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [qty, setQty] = useState(1);

    const { data: product, isLoading, error } = useGetProductDetailsQuery(productId);

    const addToCartHandler = () => {
        dispatch(addToCart({ ...product, qty }));
        navigate('/cart');
    };

    if (isLoading) return <h2>Loading...</h2>;
    if (error) return <div>{error?.data?.message || error.error}</div>;

    return (
        <div className="container mx-auto px-4 py-8">
            <Link to="/" className="inline-block mb-6 text-green-700 hover:underline">
                &larr; Back to Products
            </Link>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-auto rounded-lg shadow-md"
                    />
                </div>
                <div>
                    <h1 className="text-3xl font-bold text-gray-800 mb-4">{product.name}</h1>
                    <div className="flex items-center mb-4">
                        <div className="flex text-yellow-500">
                            {[...Array(5)].map((_, index) => (
                                <Star
                                    key={index}
                                    className={`w-5 h-5 ${index < product.rating ? 'fill-current' : 'text-gray-300'}`}
                                />
                            ))}
                        </div>
                        <span className="text-gray-600 ml-2">({product.numReviews} reviews)</span>
                    </div>
                    <div className="text-2xl font-bold text-green-700 mb-6 font-primary">
                        ${product.price}
                    </div>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                        {product.description}
                    </p>

                    <div className="bg-green-50 border border-green-100 rounded-lg p-4 mb-6 space-y-2 text-sm">
                        <p><span className="font-semibold text-green-900">Crop compatibility:</span> {product.cropType || 'General crops'}</p>
                        <p><span className="font-semibold text-green-900">Type:</span> {product.fertilizerType || 'Fertilizer'}</p>
                        {product.nutrients && (
                            <p><span className="font-semibold text-green-900">NPK:</span> {product.nutrients.n}-{product.nutrients.p}-{product.nutrients.k}</p>
                        )}
                        <p><span className="font-semibold text-green-900">Usage:</span> {product.usageInstructions || 'Use as directed on label.'}</p>
                        <p><span className="font-semibold text-green-900">Safety:</span> {product.safetyInfo || 'Keep out of reach of children.'}</p>
                    </div>

                    <div className="border-t border-b border-gray-200 py-4 mb-6">
                        <div className="flex justify-between items-center mb-4">
                            <span className="font-semibold text-gray-700">Status:</span>
                            <span className={product.countInStock > 0 ? 'text-green-600' : 'text-red-600'}>
                                {product.countInStock > 0 ? 'In Stock' : 'Out of Stock'}
                            </span>
                        </div>

                        {product.countInStock > 0 && (
                            <div className="flex justify-between items-center">
                                <span className="font-semibold text-gray-700">Qty:</span>
                                <select
                                    className='border rounded p-2'
                                    value={qty}
                                    onChange={(e) => setQty(Number(e.target.value))}
                                >
                                    {[...Array(product.countInStock).keys()].map((x) => (
                                        <option key={x + 1} value={x + 1}>
                                            {x + 1}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        )}
                    </div>

                    <button
                        className={`w-full py-3 px-6 rounded-lg font-bold text-white transition-colors ${product.countInStock > 0
                                ? 'bg-green-700 hover:bg-green-800'
                                : 'bg-gray-400 cursor-not-allowed'
                            }`}
                        disabled={product.countInStock === 0}
                        onClick={addToCartHandler}
                    >
                        {product.countInStock > 0 ? 'Add to Cart' : 'Out of Stock'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductPage;
