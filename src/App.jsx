import { useState } from "react";
import "./App.css";

import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import MovieList from "./components/MovieList";

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

function App() {
    const [searchTerm, setSearchTerm] = useState("");
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function searchMovies(event) {
        event.preventDefault();

        if (searchTerm.trim() === "") {
            setError("Please enter a movie title.");
            setMovies([]);
            return;
        }

        try {
            setLoading(true);
            setError("");

            const response = await fetch(
                `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(searchTerm)}`
            );

            const data = await response.json();

            if (data.Response === "False") {
                setMovies([]);
                setError(data.Error || "No movies found.");
                return;
            }

            const formattedMovies = data.Search.map((movie) => ({
                id: movie.imdbID,
                title: movie.Title,
                year: movie.Year,
                type: movie.Type,
                poster: movie.Poster
            }));

            setMovies(formattedMovies);
        } catch {
            setError("Something went wrong. Please try again.");
            setMovies([]);
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="app">
            <Header />

            <SearchBar
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                onSearchSubmit={searchMovies}
            />

            {loading && <p className="status-message">Searching movies...</p>}

            {error && <p className="error-message">{error}</p>}

            {!loading && !error && <MovieList movies={movies} />}
        </main>
    );
}

export default App;