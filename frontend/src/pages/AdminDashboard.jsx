import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import Navbar from "../components/Navbar";

function AdminDashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    totalUsers: 0,
    totalStores: 0,
    totalRatings: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/admin/dashboard", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setStats({
        totalUsers: res.data.totalUsers || 0,

        totalStores: res.data.totalStores || 0,

        totalRatings: res.data.totalRatings || 0,
      });
    } catch (err) {
      console.error("Dashboard Error:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />

        <div className="dashboard-container">
          <h2>Loading...</h2>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="dashboard-container">
        <h1 className="dashboard-title">Admin Dashboard</h1>

        <div className="stats-container">
          <div className="stat-card">
            <h2>Total Users</h2>

            <p>{stats.totalUsers}</p>
          </div>

          <div className="stat-card">
            <h2>Total Stores</h2>

            <p>{stats.totalStores}</p>
          </div>

          <div className="stat-card">
            <h2>Total Ratings</h2>

            <p>{stats.totalRatings}</p>
          </div>
        </div>

        <br />
        <br />

        <div
          style={{
            display: "flex",
            gap: "15px",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          <button className="auth-btn" onClick={() => navigate("/admin/users")}>
            View Users
          </button>

          <button
            className="auth-btn"
            style={{ backgroundColor: "#16a34a" }}
            onClick={() => navigate("/admin/add-user")}
          >
            ➕ Add User
          </button>
        </div>

        <br />
        <br />

        <div
          style={{
            display: "flex",
            gap: "15px",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          <button
            className="auth-btn"
            onClick={() => navigate("/admin/stores")}
          >
            View Stores
          </button>

          <button
            className="auth-btn"
            style={{ backgroundColor: "#16a34a" }}
            onClick={() => navigate("/admin/add-store")}
          >
            ➕ Add Store
          </button>
        </div>
      </div>
    </>
  );
}

export default AdminDashboard;
