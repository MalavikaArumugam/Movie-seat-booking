import { useState } from "react";
import "../styles/SeatGrid.css";

function SeatGrid({ onSeatChange, bookedSeats = [] }) {
  const [selectedSeats, setSelectedSeats] = useState([]);

  const seats = Array.from({ length: 30 }, (_, i) => i + 1);

  const toggleSeat = (seat) => {
    if (bookedSeats.includes(seat)) return;

    let updatedSeats;
    if (selectedSeats.includes(seat)) {
      updatedSeats = selectedSeats.filter((s) => s !== seat);
    } else {
      updatedSeats = [...selectedSeats, seat];
    }

    setSelectedSeats(updatedSeats);
    onSeatChange(updatedSeats);
  };

  return (
    <div>
      <div className="screen">🎬 SCREEN THIS WAY</div>

      <div className="seat-grid">
        {seats.map((seat) => {
          const isBooked = bookedSeats.includes(seat);
          const isSelected = selectedSeats.includes(seat);

          return (
            <div
              key={seat}
              className={`seat ${isBooked ? "booked" : ""} ${
                isSelected ? "selected" : ""
              }`}
              onClick={() => toggleSeat(seat)}
            >
              {seat}
            </div>
          );
        })}
      </div>

      {/* LEGEND */}
      <div className="legend">
        <span>
          <div className="box available"></div> Available
        </span>
        <span>
          <div className="box selected"></div> Selected
        </span>
        <span>
          <div className="box booked"></div> Booked
        </span>
      </div>
    </div>
  );
}

export default SeatGrid;
