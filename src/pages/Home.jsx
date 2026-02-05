import { Button, Stack } from "@mui/material";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "70px", textAlign: "center" }}>
      <h1 style={{ fontSize: "42px", color: "#1e3a8a" }}>
        🎬 MOVIE SEAT BOOKING SYSTEM
      </h1>

      <p style={{ fontSize: "18px", color: "#374151", marginTop: "15px" }}>
        Easy • Fast • Secure Booking
      </p>

      <Stack
        direction="row"
        spacing={4}
        justifyContent="center"
        marginTop={5}
      >
        <Button
          variant="contained"
          size="large"
          onClick={() => navigate("/login?role=user")}
        >
          USER LOGIN
        </Button>

        <Button
          variant="outlined"
          size="large"
          color="secondary"
          onClick={() => navigate("/login?role=admin")}
        >
          ADMIN LOGIN
        </Button>
      </Stack>
    </div>
  );
}

export default Home;
