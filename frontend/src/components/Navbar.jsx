import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const role = localStorage.getItem("role");

  const logout = () => {
    localStorage.removeItem("token");

    localStorage.removeItem("role");

    navigate("/");
  };

  const goToChangePassword = () => {
    navigate("/change-password");
  };

  return (
    <div className="navbar">
      <h2>Store Rating System</h2>

      <div className="nav-right">
        <span>Role : {role}</span>

        <button
          onClick={goToChangePassword}
          style={{
            backgroundColor: "#2563eb",
            color: "white",
            border: "none",
            padding: "8px 12px",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "14px",
            marginRight: "10px",
          }}
        >
          Change Password
        </button>

        <button onClick={logout} className="logout-btn">
          Logout
        </button>
      </div>
    </div>
  );
}

export default Navbar;
