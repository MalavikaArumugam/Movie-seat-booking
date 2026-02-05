import {
  TextField,
  Button,
  Box,
  Typography,
  InputAdornment,
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import LockIcon from "@mui/icons-material/Lock";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { loginUser } from "../utils/auth";


function Login() {
  const [params] = useSearchParams();
  const role = params.get("role") || "user";
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    const success = loginUser(role, username, password);
    if (success) {
      if (role === "admin") {
        navigate("/admin");
      } else {
        navigate("/user");
      }
    } else {
      setError("Invalid credentials");
    }
  };

  return (
    <Box sx={{ width: 400, mx: "auto", mt: 10, p: 4 }}>
      <Typography variant="h5" textAlign="center" mb={3}>
        {role === "admin" ? "🔐 Admin Login" : "👤 User Login"}
      </Typography>
      {error && (
        <Typography color="error" textAlign="center" mb={2}>{error}</Typography>
      )}
      <TextField
        fullWidth
        label={role === "admin" ? "Admin ID" : "User ID"}
        margin="normal"
        value={username}
        onChange={e => setUsername(e.target.value)}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <PersonIcon />
            </InputAdornment>
          ),
        }}
      />
      <TextField
        fullWidth
        label="Password"
        type="password"
        margin="normal"
        value={password}
        onChange={e => setPassword(e.target.value)}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <LockIcon />
            </InputAdornment>
          ),
        }}
      />
      <Button fullWidth variant="contained" sx={{ mt: 3 }} onClick={handleLogin}>
        LOGIN
      </Button>
    </Box>
  );
}

export default Login;