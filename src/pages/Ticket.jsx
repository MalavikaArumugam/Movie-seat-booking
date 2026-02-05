import { Button, Typography } from "@mui/material";
import { useLocation } from "react-router-dom";
import jsPDF from "jspdf";

function Ticket() {
  const { state } = useLocation();

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.text("🎬 Movie Ticket", 20, 20);
    doc.text(`Movie: ${state.movie}`, 20, 40);
    doc.text(`Seats: ${state.seats.join(", ")}`, 20, 50);
    doc.text(`Amount: ₹${state.amount}`, 20, 60);
    doc.save("movie-ticket.pdf");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "60px" }}>
      <Typography variant="h5">🎉 Booking Confirmed!</Typography>
      <Button
        variant="contained"
        sx={{ mt: 3 }}
        onClick={downloadPDF}
      >
        Download Ticket PDF
      </Button>
    </div>
  );
}

export default Ticket;

