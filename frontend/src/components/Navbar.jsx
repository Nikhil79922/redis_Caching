const Navbar = () => {
    return (
        <div className="bg-slate-900 border-b border-slate-800 shadow-md">
            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                <h1 className="text-2xl font-bold text-purple-500">
                    Redis Metadata Store
                </h1>

                <span className="text-sm text-gray-400">
                    High Performance Catalog
                </span>
            </div>
        </div>
    );
};

export default Navbar;
