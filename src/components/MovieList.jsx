import MovieCard from "./MovieCard";

function MovieList({ movies }) {
    return (
        <section className="movie-section">
            <h2>Results</h2>

            {movies.length === 0 ? (
                <p className="empty-state">No movies found. Try another search.</p>
            ) : (
                <div className="movie-grid">
                    {movies.map((movie) => (
                        <MovieCard key={movie.id} movie={movie} />
                    ))}
                </div>
            )}
        </section>
    );
}

export default MovieList;