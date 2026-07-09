function SearchBar({ searchTerm, onSearchChange, onSearchSubmit }) {
    return (
        <section className="search-card">
            <form className="search-form" onSubmit={onSearchSubmit}>
                <input
                    type="text"
                    placeholder="Search for a movie..."
                    value={searchTerm}
                    onChange={(event) => onSearchChange(event.target.value)}
                />

                <button type="submit">Search</button>
            </form>
        </section>
    );
}

export default SearchBar;