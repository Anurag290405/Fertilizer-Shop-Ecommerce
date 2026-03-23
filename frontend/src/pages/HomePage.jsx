import { useGetProductsQuery } from '../slices/productsApiSlice';
import Product from '../components/Product';
import ProductSkeleton from '../components/ProductSkeleton';
import Paginate from '../components/Paginate';
import { useSearchParams } from 'react-router-dom';

const HomePage = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const keyword = searchParams.get('keyword') || '';
    const pageNumber = Number(searchParams.get('pageNumber')) || 1;

    const { data, isLoading, error } = useGetProductsQuery({ keyword, pageNumber, pageSize: 12 });

    const products = data?.products || [];

    const onSearch = (e) => {
        e.preventDefault();
        const value = e.target.keyword.value.trim();
        setSearchParams(value ? { keyword: value, pageNumber: '1' } : {});
    };

    if (error) return <div>{error?.data?.message || error.error}</div>;

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                <h1 className="text-3xl font-bold text-gray-800">Latest Products</h1>
                <form onSubmit={onSearch} className="flex gap-2 w-full md:w-auto">
                    <input
                        name="keyword"
                        defaultValue={keyword}
                        placeholder="Search by name, brand, crop..."
                        className="border rounded px-3 py-2 w-full md:w-72"
                    />
                    <button className="bg-green-700 text-white px-4 rounded hover:bg-green-800">Search</button>
                </form>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {isLoading
                    ? [...Array(8).keys()].map((x) => <ProductSkeleton key={x} />)
                    : products.map((product) => <Product key={product._id} product={product} />)}
            </div>

            {!isLoading && products.length === 0 && (
                <div className="bg-white rounded-lg shadow p-8 text-center text-gray-600 mt-6">
                    No products found for your search.
                </div>
            )}

            <Paginate pages={data?.pages} page={data?.page} basePath="/" keyword={keyword} />
        </div>
    );
};

export default HomePage;
