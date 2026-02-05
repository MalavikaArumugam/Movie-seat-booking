import "./../styles/Navbar.css";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const role = localStorage.getItem("role");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    alert("Logout successfully");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <h2>🎬 MovieBook</h2>

      <div>
        <Link to="/">Home</Link>

        {role === "admin" ? (
          <Link to="/movies">Manage Movies</Link>
        ) : role === "user" ? (
          <Link to="/user">Movies</Link>
        ) : null}

        {role ? (
          <button
            onClick={handleLogout}
            style={{ marginLeft: "20px", cursor: "pointer" }}
          >
            Logout
          </button>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;