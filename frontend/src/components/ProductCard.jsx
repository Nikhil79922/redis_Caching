const ProductCard = ({ product }) => {
    return (
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-lg hover:shadow-purple-500/20 transition duration-300">
            <h2 className="text-lg font-semibold mb-3">
                {product.title}
            </h2>

            <p className="text-purple-400 text-2xl font-bold mb-3">
                ₹ {product.price}
            </p>

            <div className="flex justify-between text-sm text-gray-400">
                <span>Stock: {product.stock}</span>
                <span>⭐ {product.rating}</span>
            </div>
        </div>
    );
};


export default ProductCard;
