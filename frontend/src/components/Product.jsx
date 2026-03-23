import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';

const Product = ({ product }) => {
    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <Link to={`/product/${product._id}`}>
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover"
                />
            </Link>
            <div className="p-4">
                <Link to={`/product/${product._id}`}>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2 truncate">
                        {product.name}
                    </h3>
                </Link>

                <div className="flex items-center mb-2">
                    <div className="flex text-yellow-500">
                        {[...Array(5)].map((_, index) => (
                            <Star
                                key={index}
                                className={`w-4 h-4 ${index < product.rating ? 'fill-current' : 'text-gray-300'}`}
                            />
                        ))}
                    </div>
                    <span className="text-gray-600 text-sm ml-2">({product.numReviews} reviews)</span>
                </div>

                <div className="flex justify-between items-center">
                    <span className="text-xl font-bold text-green-700">${product.price}</span>
                    <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full uppercase tracking-wide">
                        {product.fertilizerType || 'Fertilizer'}
                    </span>
                </div>
                <div className="mt-3 text-xs text-gray-600 space-y-1">
                    <p><span className="font-semibold">Crop:</span> {product.cropType || 'general'}</p>
                    {product.nutrients && (
                        <p><span className="font-semibold">NPK:</span> {product.nutrients.n}-{product.nutrients.p}-{product.nutrients.k}</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Product;
