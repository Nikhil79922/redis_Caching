import { useEffect, useState } from "react";
import api from "../api/axios";
import ProductCard from "./ProductCard";
import Loader from "./Loader";
import Pagination from "./Pagination";

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);

    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            try {
                const res = await api.get(`/products?page=${page}&limit=12`);
                console.log("Data Source:", res.data.source);
                setProducts(res.data.data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, [page]);

    if (loading) return <Loader />;

    return (
        <>
           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {products.map((product) => (
                    <ProductCard key={product._id} product={product} />
                ))}
            </div>

            <Pagination page={page} setPage={setPage} />
        </>
    );
};

export default ProductList;
