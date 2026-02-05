import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";
import moviesData from "../data/movies";
import { TextField, Button, Typography, Card } from "@mui/material";

function MovieList() {
  const [movies, setMovies] = useState([]);

  const [newMovie, setNewMovie] = useState({
    title: "",
    genre: "",
    duration: "",
    image: "",
  });

  // 🔥 LOAD MOVIES
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("movies"));
    if (stored && stored.length > 0) {
      setMovies(stored);
    } else {
      localStorage.setItem("movies", JSON.stringify(moviesData));
      setMovies(moviesData);
    }
  }, []);

  // 🔥 SAVE MOVIES
  const saveMovies = (updated) => {
    setMovies(updated);
    localStorage.setItem("movies", JSON.stringify(updated));
  };

  // ADD
  const addMovie = () => {
    const movie = { id: Date.now(), ...newMovie };
    saveMovies([...movies, movie]);
    setNewMovie({ title: "", genre: "", duration: "", image: "" });
  };

  // DELETE
  const deleteMovie = (id) => {
    saveMovies(movies.filter((m) => m.id !== id));
  };

  return (
    <div style={{ padding: 30 }}>
      <Typography variant="h4" textAlign="center">🎬 Admin Movie Control</Typography>

      <Card sx={{ p: 3, maxWidth: 500, mx: "auto", my: 3 }}>
        <TextField label="Title" fullWidth margin="dense"
          value={newMovie.title}
          onChange={(e) => setNewMovie({ ...newMovie, title: e.target.value })}
        />
        <TextField label="Genre" fullWidth margin="dense"
          value={newMovie.genre}
          onChange={(e) => setNewMovie({ ...newMovie, genre: e.target.value })}
        />
        <TextField label="Duration" fullWidth margin="dense"
          value={newMovie.duration}
          onChange={(e) => setNewMovie({ ...newMovie, duration: e.target.value })}
        />
        <TextField label="Image URL" fullWidth margin="dense"
          value={newMovie.image}
          onChange={(e) => setNewMovie({ ...newMovie, image: e.target.value })}
        />
        <Button fullWidth variant="contained" sx={{ mt: 2 }} onClick={addMovie}>
          Add Movie
        </Button>
      </Card>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 20, justifyContent: "center" }}>
        {movies.map((movie) => (
          <div key={movie.id} style={{ position: "relative" }}>
            <MovieCard movie={movie} />
            <Button
              color="error"
              variant="contained"
              size="small"
              sx={{ position: "absolute", top: 10, right: 10 }}
              onClick={() => deleteMovie(movie.id)}
            >
              Delete
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MovieList;