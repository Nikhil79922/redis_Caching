const Pagination = ({ page, setPage }) => {
    return (
        <div className="flex justify-center items-center gap-6 mt-12">
            <button
                onClick={() => setPage(page - 1)}
                disabled={page === 1}
                className="px-6 py-2 bg-purple-600 rounded-lg hover:bg-purple-700 disabled:opacity-40 transition"
            >
                Prev
            </button>

            <span className="text-lg font-semibold text-white">
                Page {page}
            </span>

            <button
                onClick={() => setPage(page + 1)}
                className="px-6 py-2 bg-purple-600 rounded-lg hover:bg-purple-700 transition"
            >
                Next
            </button>
        </div>
    );
};


export default Pagination;
