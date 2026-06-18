import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";

function OwnerDashboard() {
  const [data, setData] = useState({
    averageRating: 0,
    totalRatings: 0,
    users: [],
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sortBy, setSortBy] = useState("name");
  const [sortOrder, setSortOrder] = useState("asc");

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    setError(null);
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/owner/dashboard", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setData(res.data);
    } catch (err) {
      console.error("Error fetching dashboard:", err);
      setError("Failed to load dashboard. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const sortedUsers = [...(data.users || [])].sort((a, b) => {
    let compareValue = 0;

    if (sortBy === "name") {
      compareValue = a.name?.localeCompare(b.name) || 0;
    } else if (sortBy === "email") {
      compareValue = a.email?.localeCompare(b.email) || 0;
    } else if (sortBy === "rating") {
      compareValue = (a.rating || 0) - (b.rating || 0);
    }

    return sortOrder === "asc" ? compareValue : -compareValue;
  });

  return (
    <>
      <Navbar />

      <div className="dashboard-container">
        <h1 style={{ textAlign: "center" }}>Owner Dashboard</h1>

        {error && (
          <div
            style={{
              backgroundColor: "#fee",
              color: "#c33",
              padding: "12px",
              borderRadius: "8px",
              marginBottom: "20px",
              border: "1px solid #fcc",
            }}
          >
            {error}
            <button
              onClick={fetchDashboard}
              style={{
                marginLeft: "10px",
                padding: "5px 10px",
                backgroundColor: "#c33",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Retry
            </button>
          </div>
        )}

        {loading ? (
          <p style={{ textAlign: "center", fontSize: "16px" }}>
            Loading dashboard...
          </p>
        ) : (
          <>
            <div className="stats-container">
              <div className="stat-card">
                <h2>Average Rating</h2>
                <p style={{ fontSize: "24px", fontWeight: "bold" }}>
                  ⭐ {Number(data.averageRating || 0).toFixed(1)}
                </p>
              </div>

              <div className="stat-card">
                <h2>Total Ratings</h2>
                <p style={{ fontSize: "24px", fontWeight: "bold" }}>
                  {data.totalRatings || 0}
                </p>
              </div>
            </div>

            <br />

            <h2>Users Who Rated Your Store</h2>

            <div
              style={{
                marginBottom: "20px",
                display: "flex",
                gap: "15px",
                flexWrap: "wrap",
                alignItems: "center",
              }}
            >
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                style={{
                  padding: "10px",
                  borderRadius: "8px",
                  border: "1px solid #ccc",
                  fontSize: "15px",
                  cursor: "pointer",
                }}
              >
                <option value="name">Sort by Name</option>
                <option value="email">Sort by Email</option>
                <option value="rating">Sort by Rating</option>
              </select>

              <button
                onClick={() =>
                  setSortOrder(sortOrder === "asc" ? "desc" : "asc")
                }
                style={{
                  padding: "10px 15px",
                  backgroundColor: "#2563eb",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontSize: "14px",
                }}
              >
                {sortOrder === "asc" ? "↑ Ascending" : "↓ Descending"}
              </button>
            </div>

            <div className="table-container">
              {sortedUsers.length > 0 ? (
                <table className="custom-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Rating</th>
                    </tr>
                  </thead>

                  <tbody>
                    {sortedUsers.map((user, index) => (
                      <tr key={index}>
                        <td>{user.name}</td>
                        <td>{user.email}</td>
                        <td style={{ fontWeight: "bold", color: "#16a34a" }}>
                          ⭐ {user.rating}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p
                  style={{
                    textAlign: "center",
                    padding: "20px",
                    color: "#666",
                  }}
                >
                  No ratings received yet. Users will appear here when they rate
                  your store.
                </p>
              )}
            </div>
          </>
        )}
      </div>
    </>
  );
}

export default OwnerDashboard;
