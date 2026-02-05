import { Button, Card, Typography } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";

function BookingSummary() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) return navigate("/");

  return (
    <Card sx={{ maxWidth: 500, mx: "auto", mt: 5, p: 4 }}>
      <Typography variant="h5" mb={2}>
        🎟 Booking Summary
      </Typography>

      <Typography>Movie: {state.movie}</Typography>
      <Typography>Seats: {state.seats.join(", ")}</Typography>
      <Typography>Total: ₹{state.amount}</Typography>
      <Typography>Payment: {state.payment}</Typography>

      <Button
        variant="contained"
        fullWidth
        sx={{ mt: 3 }}
        onClick={() => navigate("/ticket", { state })}
      >
        Download Ticket
      </Button>
    </Card>
  );
}

export default BookingSummary;
