import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoute() {
  const user = localStorage.getItem("loggedInUser");

  return user ? <Outlet /> : <Navigate to="/login" replace />;
}

export default ProtectedRoute;