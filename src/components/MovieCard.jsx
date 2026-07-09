function MovieCard({ movie }) {
    const poster =
        movie.poster !== "N/A"
            ? movie.poster
            : "https://via.placeholder.com/300x450?text=No+Poster";

    return (
        <article className="movie-card">
            <img src={poster} alt={movie.title} />

            <div className="movie-content">
                <h3>{movie.title}</h3>
                <p>{movie.year}</p>
                <span>{movie.type}</span>
            </div>
        </article>
    );
}

export default MovieCard;