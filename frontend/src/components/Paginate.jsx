import { Link } from 'react-router-dom';

const Paginate = ({ pages, page, basePath = '/', keyword = '' }) => {
    if (!pages || pages <= 1) {
        return null;
    }

    return (
        <div className="flex flex-wrap gap-2 justify-center mt-8">
            {[...Array(pages).keys()].map((x) => (
                <Link
                    key={x + 1}
                    to={`${basePath}?pageNumber=${x + 1}${keyword ? `&keyword=${encodeURIComponent(keyword)}` : ''}`}
                    className={`px-3 py-1 rounded border ${
                        x + 1 === page
                            ? 'bg-green-700 text-white border-green-700'
                            : 'bg-white text-gray-700 border-gray-300 hover:border-green-600'
                    }`}
                >
                    {x + 1}
                </Link>
            ))}
        </div>
    );
};

export default Paginate;
