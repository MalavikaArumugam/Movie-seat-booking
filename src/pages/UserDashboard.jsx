import { useEffect, useState } from "react";
import { TextField, Typography } from "@mui/material";
import MovieCard from "../components/MovieCard";
import moviesData from "../data/movies";

function UserDashboard() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    let stored = JSON.parse(localStorage.getItem("movies"));
    if (stored && stored.length > 0) {
      setMovies(stored);
    } else {
      setMovies(moviesData);
    }
  }, []);

  const filtered = movies.filter((m) =>
    m.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: 30 }}>
      <Typography variant="h4" textAlign="center">🎬 Movies</Typography>

      <div style={{ textAlign: "center", margin: 20 }}>
        <TextField
          label="Search Movies"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 20, justifyContent: "center" }}>
        {filtered.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default UserDashboard;