import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/axios";
import Navbar from "../components/Navbar";

function UserDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchUserDetails();
  }, [id]);

  const fetchUserDetails = async () => {
    setError("");
    try {
      const token = localStorage.getItem("token");

      const res = await API.get(`/admin/user/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setUser(res.data.user);

      // If user is an owner, fetch store details
      if (res.data.user.role === "OWNER") {
        const storeRes = await API.get("/admin/stores", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const userStore = storeRes.data.stores.find(
          (store) => store.owner_id === res.data.user.id,
        );
        if (userStore) {
          setUser((prev) => ({
            ...prev,
            store: userStore,
          }));
        }
      }
    } catch (err) {
      console.error("Error fetching user details:", err);
      setError("Failed to load user details");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div
          style={{
            padding: "30px",
            textAlign: "center",
            fontSize: "18px",
          }}
        >
          Loading user details...
        </div>
      </>
    );
  }

  if (error || !user) {
    return (
      <>
        <Navbar />
        <div
          style={{
            padding: "30px",
            textAlign: "center",
            color: "#c33",
            fontSize: "16px",
          }}
        >
          {error || "User not found"}
          <br />
          <button
            onClick={() => navigate("/admin/users")}
            style={{
              marginTop: "20px",
              backgroundColor: "#2563eb",
              color: "white",
              border: "none",
              padding: "10px 20px",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Back to Users
          </button>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div
        style={{
          padding: "30px",
          maxWidth: "600px",
          margin: "auto",
        }}
      >
        <button
          onClick={() => navigate("/admin/users")}
          style={{
            backgroundColor: "#2563eb",
            color: "white",
            border: "none",
            padding: "10px 18px",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "15px",
            marginBottom: "20px",
          }}
        >
          ← Back to Users
        </button>

        <div
          style={{
            backgroundColor: "#f8fafc",
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "30px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          }}
        >
          <h1 style={{ color: "#333", marginBottom: "20px" }}>User Details</h1>

          <div style={{ marginBottom: "20px" }}>
            <label
              style={{
                display: "block",
                fontWeight: "bold",
                color: "#666",
                marginBottom: "5px",
              }}
            >
              User ID:
            </label>
            <p style={{ fontSize: "16px", color: "#333" }}>{user.id}</p>
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label
              style={{
                display: "block",
                fontWeight: "bold",
                color: "#666",
                marginBottom: "5px",
              }}
            >
              Name:
            </label>
            <p style={{ fontSize: "16px", color: "#333" }}>{user.name}</p>
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label
              style={{
                display: "block",
                fontWeight: "bold",
                color: "#666",
                marginBottom: "5px",
              }}
            >
              Email:
            </label>
            <p style={{ fontSize: "16px", color: "#333" }}>{user.email}</p>
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label
              style={{
                display: "block",
                fontWeight: "bold",
                color: "#666",
                marginBottom: "5px",
              }}
            >
              Address:
            </label>
            <p style={{ fontSize: "16px", color: "#333" }}>{user.address}</p>
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label
              style={{
                display: "block",
                fontWeight: "bold",
                color: "#666",
                marginBottom: "5px",
              }}
            >
              Role:
            </label>
            <p
              style={{
                fontSize: "16px",
                fontWeight: "bold",
                color:
                  user.role === "ADMIN"
                    ? "#dc2626"
                    : user.role === "OWNER"
                      ? "#16a34a"
                      : "#2563eb",
              }}
            >
              {user.role}
            </p>
          </div>

          {user.role === "OWNER" && user.store && (
            <>
              <hr style={{ margin: "30px 0", borderColor: "#ddd" }} />
              <h2 style={{ color: "#333", marginBottom: "20px" }}>
                Store Information
              </h2>

              <div style={{ marginBottom: "20px" }}>
                <label
                  style={{
                    display: "block",
                    fontWeight: "bold",
                    color: "#666",
                    marginBottom: "5px",
                  }}
                >
                  Store Name:
                </label>
                <p style={{ fontSize: "16px", color: "#333" }}>
                  {user.store.name}
                </p>
              </div>

              <div style={{ marginBottom: "20px" }}>
                <label
                  style={{
                    display: "block",
                    fontWeight: "bold",
                    color: "#666",
                    marginBottom: "5px",
                  }}
                >
                  Store Email:
                </label>
                <p style={{ fontSize: "16px", color: "#333" }}>
                  {user.store.email}
                </p>
              </div>

              <div style={{ marginBottom: "20px" }}>
                <label
                  style={{
                    display: "block",
                    fontWeight: "bold",
                    color: "#666",
                    marginBottom: "5px",
                  }}
                >
                  Store Address:
                </label>
                <p style={{ fontSize: "16px", color: "#333" }}>
                  {user.store.address}
                </p>
              </div>

              <div style={{ marginBottom: "20px" }}>
                <label
                  style={{
                    display: "block",
                    fontWeight: "bold",
                    color: "#666",
                    marginBottom: "5px",
                  }}
                >
                  Average Store Rating:
                </label>
                <p
                  style={{
                    fontSize: "18px",
                    fontWeight: "bold",
                    color: "#16a34a",
                  }}
                >
                  ⭐ {Number(user.store.overallRating || 0).toFixed(1)}
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}

export default UserDetails;
