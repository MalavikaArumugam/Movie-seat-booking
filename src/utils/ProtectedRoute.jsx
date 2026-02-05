import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const role = localStorage.getItem("role");
  return role ? children : <Navigate to="/" />;
};

export default ProtectedRoute;

