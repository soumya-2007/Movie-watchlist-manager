import { useEffect, useState } from "react";
import MovieItem from "./MovieItem";
import "./App.css";

export default function App2() {
  const [movies, setMovies] = useState([]);
  const [input, setInput] = useState("");
  const [search, setSearch] = useState("");

  // Load from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("movies");
    if (stored) {
      setMovies(JSON.parse(stored));
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("movies", JSON.stringify(movies));
  }, [movies]);

  // Add Movie
  function handleAddMovie() {
    if (input.trim() === "") return;

    const movie = {
      id: crypto.randomUUID(),
      title: input.trim(),
      watchedStatus: false,
    };

    setMovies((prevMovies) => [...prevMovies, movie]);
    setInput("");
  }

  // Delete Movie
  function handleDelete(id) {
    setMovies((prevMovies) =>
      prevMovies.filter((movie) => movie.id !== id)
    );
  }

  // Edit Movie
  function handleEdit(id, newTitle) {
    setMovies((prevMovies) =>
      prevMovies.map((movie) =>
        movie.id === id ? { ...movie, title: newTitle } : movie
      )
    );
  }

  // Filter Movies
  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase().trim())
  );

  return (
    <div className="container">
      <h1>🎬 Movie/Series Watchlist</h1>

      {/* Add Movie */}
      <input
        type="text"
        placeholder="Add movie..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      {/* Search */}
      <input
        type="text"
        placeholder="Search movie..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button className="add-btn" onClick={handleAddMovie}>
        ➕ Add Movie
      </button>

      {/* Movie List */}
      <ul>
        {filteredMovies.length === 0 ? (
          <p className="empty">No movies found 🎬</p>
        ) : (
          filteredMovies.map((movie) => (
            <MovieItem
              key={movie.id}
              movie={movie}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          ))
        )}
      </ul>
    </div>
  );
}