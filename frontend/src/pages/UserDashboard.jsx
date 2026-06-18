import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";

function UserDashboard() {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [sortOrder, setSortOrder] = useState("asc");

  useEffect(() => {
    fetchStores();
  }, []);

  const fetchStores = async () => {
    setError(null);
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/user/stores", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setStores(res.data?.stores || []);
    } catch (err) {
      console.error(err);
      setError("Failed to load stores. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const filteredAndSortedStores = stores
    .filter(
      (store) =>
        store.name?.toLowerCase().includes(search.toLowerCase()) ||
        store.address?.toLowerCase().includes(search.toLowerCase()),
    )
    .sort((a, b) => {
      let compareValue = 0;

      if (sortBy === "name") {
        compareValue = a.name?.localeCompare(b.name) || 0;
      } else if (sortBy === "address") {
        compareValue = a.address?.localeCompare(b.address) || 0;
      } else if (sortBy === "rating") {
        compareValue = (a.overallRating || 0) - (b.overallRating || 0);
      }

      return sortOrder === "asc" ? compareValue : -compareValue;
    });

  const submitRating = async (storeId, rating) => {
    try {
      const token = localStorage.getItem("token");

      await API.post(
        "/user/rating",
        {
          storeId,
          rating,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      alert("Rating Submitted Successfully");

      fetchStores();
    } catch (err) {
      console.error(err);

      alert(err.response?.data?.message || "Failed to submit rating");
    }
  };

  return (
    <>
      <Navbar />

      <div className="dashboard-container">
        <h1>User Dashboard - Store Ratings</h1>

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
          </div>
        )}

        <div
          style={{
            marginBottom: "20px",
            display: "flex",
            gap: "15px",
            flexWrap: "wrap",
            alignItems: "center",
          }}
        >
          <input
            type="text"
            placeholder="Search by store name or address..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              fontSize: "15px",
              flex: "1",
              minWidth: "250px",
            }}
          />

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
            <option value="address">Sort by Address</option>
            <option value="rating">Sort by Rating</option>
          </select>

          <button
            onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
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

        {loading ? (
          <p style={{ textAlign: "center", fontSize: "16px" }}>
            Loading stores...
          </p>
        ) : (
          <div className="store-grid">
            {filteredAndSortedStores.length > 0 ? (
              filteredAndSortedStores.map((store) => (
                <div key={store.id} className="store-card">
                  <h3>{store.name}</h3>

                  <p>
                    <strong>Address:</strong> {store.address}
                  </p>

                  <br />

                  <p>
                    <strong>Overall Rating:</strong> ⭐{" "}
                    {store.overallRating ?? 0}
                  </p>

                  <br />

                  <p>
                    <strong>Your Rating:</strong>{" "}
                    {store.userRating
                      ? `⭐ ${store.userRating}`
                      : "Not Rated Yet"}
                  </p>

                  <div className="rating-buttons">
                    {[1, 2, 3, 4, 5].map((rating) => (
                      <button
                        key={rating}
                        onClick={() => submitRating(store.id, rating)}
                        style={{
                          padding: "8px 12px",
                          margin: "5px",
                          backgroundColor:
                            store.userRating === rating ? "#16a34a" : "#2563eb",
                          color: "white",
                          border: "none",
                          borderRadius: "6px",
                          cursor: "pointer",
                          fontWeight:
                            store.userRating === rating ? "bold" : "normal",
                        }}
                      >
                        {rating}
                      </button>
                    ))}
                  </div>
                </div>
              ))
            ) : (
              <p
                style={{
                  textAlign: "center",
                  gridColumn: "1/-1",
                  padding: "20px",
                }}
              >
                {search
                  ? "No stores match your search. Try different keywords."
                  : "No stores available."}
              </p>
            )}
          </div>
        )}
      </div>
    </>
  );
}

export default UserDashboard;
