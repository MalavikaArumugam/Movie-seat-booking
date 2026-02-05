import "../styles/Dashboard.css";
import {
  Card,
  CardContent,
  Typography,
  Grid,
  Button,
  Divider,
  TextField,
} from "@mui/material";
import { useEffect, useState } from "react";
import moviesData from "../data/movies";

function AdminDashboard() {
  const [movies, setMovies] = useState([]);
  const [newMovie, setNewMovie] = useState({
    title: "",
    genre: "",
    duration: "",
    image: "",
  });

  const bookedSeats =
    JSON.parse(localStorage.getItem("bookedSeats")) || [];

  const lastTicket =
    JSON.parse(localStorage.getItem("ticket")) || null;

  const seatPrice = 150;
  const totalRevenue = bookedSeats.length * seatPrice;

  useEffect(() => {
    let stored = JSON.parse(localStorage.getItem("movies"));
    if (stored && stored.length > 0) {
      setMovies(stored);
    } else {
      localStorage.setItem("movies", JSON.stringify(moviesData));
      setMovies(moviesData);
    }
  }, []);

  const saveMovies = (updated) => {
    setMovies(updated);
    localStorage.setItem("movies", JSON.stringify(updated));
  };

  const addMovie = () => {
    if (!newMovie.title || !newMovie.genre || !newMovie.duration || !newMovie.image) {
      alert("Please fill all fields");
      return;
    }
    const movie = { id: Date.now(), ...newMovie };
    saveMovies([...movies, movie]);
    setNewMovie({ title: "", genre: "", duration: "", image: "" });
  };

  const deleteMovie = (id) => {
    saveMovies(movies.filter((m) => m.id !== id));
  };

  const clearBookings = () => {
    localStorage.removeItem("bookedSeats");
    localStorage.removeItem("ticket");
    alert("All bookings cleared successfully");
    window.location.reload();
  };

  return (
    <div className="dashboard-container">
      <Typography className="dashboard-title">
        📊 Admin Analytics Dashboard
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography className="dashboard-card-title">
                🎟 Total Seats Booked
              </Typography>
              <Typography className="dashboard-card-value">
                {bookedSeats.length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography className="dashboard-card-title">
                💰 Total Revenue
              </Typography>
              <Typography className="dashboard-card-value">
                ₹{totalRevenue}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography className="dashboard-card-title">
                🎬 Last Booked Movie
              </Typography>
              <Typography className="dashboard-card-value">
                {lastTicket?.movie || "No bookings"}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Card sx={{ mt: 4 }}>
        <CardContent>
          <Typography variant="h6">🪑 Booked Seats</Typography>
          <Divider sx={{ my: 1 }} />
          <Typography>
            {bookedSeats.length > 0
              ? bookedSeats.join(", ")
              : "No seats booked"}
          </Typography>
        </CardContent>
      </Card>

      {lastTicket && (
        <Card sx={{ mt: 4 }}>
          <CardContent>
            <Typography variant="h6">
              🧾 Last Booking Details
            </Typography>
            <Divider sx={{ my: 1 }} />
            <Typography>🎬 Movie: {lastTicket.movie}</Typography>
            <Typography>
              🪑 Seats: {lastTicket.seats.join(", ")}
            </Typography>
            <Typography>
              💳 Payment: {lastTicket.payment}
            </Typography>
            <Typography>
              💰 Amount: ₹{lastTicket.amount}
            </Typography>
          </CardContent>
        </Card>
      )}

      <Card sx={{ mt: 4 }}>
        <CardContent>
          <Typography variant="h6">🎬 Manage Movies</Typography>
          <Divider sx={{ my: 1 }} />
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={3}>
              <TextField
                label="Title"
                fullWidth
                value={newMovie.title}
                onChange={(e) => setNewMovie({ ...newMovie, title: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <TextField
                label="Genre"
                fullWidth
                value={newMovie.genre}
                onChange={(e) => setNewMovie({ ...newMovie, genre: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <TextField
                label="Duration"
                fullWidth
                value={newMovie.duration}
                onChange={(e) => setNewMovie({ ...newMovie, duration: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <TextField
                label="Image URL"
                fullWidth
                value={newMovie.image}
                onChange={(e) => setNewMovie({ ...newMovie, image: e.target.value })}
              />
            </Grid>
          </Grid>
          <Button
            variant="contained"
            sx={{ mt: 2 }}
            onClick={addMovie}
          >
            Add Movie
          </Button>
        </CardContent>
      </Card>

      <Card sx={{ mt: 4 }}>
        <CardContent>
          <Typography variant="h6">Movie List</Typography>
          <Divider sx={{ my: 1 }} />
          {movies.map((movie) => (
            <div key={movie.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
              <Typography>{movie.title} - {movie.genre} - {movie.duration}</Typography>
              <Button
                variant="outlined"
                color="error"
                onClick={() => deleteMovie(movie.id)}
              >
                Delete
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>

      <Button
        variant="contained"
        color="error"
        className="clear-btn"
        onClick={clearBookings}
      >
        Clear All Bookings
      </Button>
    </div>
  );
}

export default AdminDashboard;
