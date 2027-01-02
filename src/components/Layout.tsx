
import { Link, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../store/AuthProvider";

export default function Layout() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  return (
    <>
      <nav
        className="app-container"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          paddingTop: "16px",
          paddingBottom: "16px",
        }}
      >
        <Link
          to={token ? "/tasks" : "/login"}
          style={{
            fontWeight: 800,
            textDecoration: "none",
            color: "#6258e8",
          }}
        >
          TaskFlow
        </Link>

        {token && (
          <button type="button" onClick={handleLogout}>
            Logout
          </button>
        )}
      </nav>

      <Outlet />
    </>
  );
}
