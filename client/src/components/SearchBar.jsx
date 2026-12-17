function SearchBar({ searchTerm, onSearchChange }) {
    return (
        <div className="w-full">
            <label
                htmlFor="search"
                className="mb-2 block text-xs text-gray-700"
            >
                ค้นหาที่เที่ยว
            </label>

            <input
                id="search"
                type="text"
                value={searchTerm}
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder="คำที่เกี่ยวและไปกัน ..."
                className="w-full border-b border-gray-300 bg-transparent px-2 py-2 text-center text-sm outline-none focus:border-blue-500"
            />
        </div>
    );
}

export default SearchBar;
