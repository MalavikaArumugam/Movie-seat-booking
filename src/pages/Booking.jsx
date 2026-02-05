import { useState } from "react";
import { useParams, useNavigate, Navigate } from "react-router-dom";
import SeatGrid from "../components/SeatGrid";
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  RadioGroup,
  FormControlLabel,
  Radio,
  Typography,
  Card,
  CardContent,
} from "@mui/material";
import PaymentIcon from "@mui/icons-material/Payment";
import { isLoggedIn } from "../utils/auth";
import movies from "../data/movies";
import { seatAvailability } from "../data/seatData";

function Booking() {
  // 🔐 PROTECT ROUTE
  if (!isLoggedIn()) {
    return <Navigate to="/login?role=user" replace />;
  }

  const { id } = useParams();
  const navigate = useNavigate();

  const movie = movies.find((m) => m.id === Number(id));
  const bookedSeats = seatAvailability[id] || [];

  const [selectedSeats, setSelectedSeats] = useState([]);
  const [openPayment, setOpenPayment] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("");

  const seatPrice = 150;
  const totalAmount = selectedSeats.length * seatPrice;

  const handleConfirmPayment = () => {
    setOpenPayment(false);

    navigate("/summary", {
      state: {
        movie: movie.title,
        seats: selectedSeats,
        amount: totalAmount,
        payment: paymentMethod,
      },
    });
  };

  return (
    <div style={{ padding: "40px" }}>
      <Typography variant="h4" textAlign="center" mb={3}>
        🎟 Book Seats – {movie.title}
      </Typography>

      <Card
        sx={{
          maxWidth: 700,
          mx: "auto",
          p: 3,
          borderRadius: 4,
          boxShadow: "0 12px 30px rgba(0,0,0,0.2)",
        }}
      >
        <CardContent>
          <SeatGrid
            onSeatChange={setSelectedSeats}
            bookedSeats={bookedSeats}
          />

          {selectedSeats.length > 0 && (
            <>
              <Typography mt={2}>
                Selected Seats: {selectedSeats.join(", ")}
              </Typography>

              <Typography mt={1}>
                💰 Total Amount: ₹{totalAmount}
              </Typography>

              <Button
                fullWidth
                variant="contained"
                color="success"
                size="large"
                sx={{ mt: 3 }}
                onClick={() => setOpenPayment(true)}
              >
                Proceed to Payment
              </Button>
            </>
          )}
        </CardContent>
      </Card>

      {/* 💳 PAYMENT DIALOG */}
      <Dialog open={openPayment} onClose={() => setOpenPayment(false)}>
        <DialogTitle>
          <PaymentIcon sx={{ mr: 1 }} />
          Choose Payment Method
        </DialogTitle>

        <DialogContent>
          <RadioGroup
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
          >
            <FormControlLabel value="GPay" control={<Radio />} label="GPay" />
            <FormControlLabel
              value="PhonePe"
              control={<Radio />}
              label="PhonePe"
            />
          </RadioGroup>
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpenPayment(false)}>Cancel</Button>
          <Button
            variant="contained"
            disabled={!paymentMethod}
            onClick={handleConfirmPayment}
          >
            Pay Now
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}

export default Booking;
