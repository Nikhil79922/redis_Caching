import Navbar from "../components/Navbar";
import ProductList from "../components/ProductList";

const Home = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-black via-slate-900 to-black">
            <Navbar />

            <div className="max-w-7xl mx-auto px-6 py-12">
                <div className="mb-12 text-center">
                    <h2 className="text-4xl font-bold text-purple-400 mb-4">
                        Huge Metadata Optimized with Redis Cache
                    </h2>
                    <p className="text-gray-400">
                        High performance catalog with page-level caching
                    </p>
                </div>

                <ProductList />
            </div>
        </div>
    );
};

export default Home;
