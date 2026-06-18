import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

function AdminStores() {
  const navigate = useNavigate();

  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [sortOrder, setSortOrder] = useState("asc");

  useEffect(() => {
    fetchStores();
  }, []);

  const fetchStores = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/admin/stores", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setStores(res.data?.stores || []);
    } catch (err) {
      console.error("Error fetching stores:", err);
    } finally {
      setLoading(false);
    }
  };




//delete store api

const handleDelete = async (id) => {

  const confirmDelete =
    window.confirm(
      "Are you sure you want to delete this store?"
    );

  if (!confirmDelete) return;

  try {

    const token =
      localStorage.getItem("token");

    await API.delete(
      `/admin/store/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    alert("Store Deleted Successfully");

    fetchStores();

  } catch (err) {

    console.log(err);
    alert("Delete Failed");

  }

};

const handleEdit = async (store) => {

  const newName = prompt(
    "Enter New Store Name",
    store.name
  );

  if (!newName) return;

  try {

    const token =
      localStorage.getItem("token");

    await API.put(
      `/admin/store/${store.id}`,
      {
        name: newName,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    alert("Store Updated Successfully");

    fetchStores();

  } catch (err) {

    console.log(err);
    alert("Update Failed");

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

      if (sortBy === "id") {
        compareValue = a.id - b.id;
      } else if (sortBy === "name") {
        compareValue = a.name?.localeCompare(b.name) || 0;
      } else if (sortBy === "email") {
        compareValue = a.email?.localeCompare(b.email) || 0;
      } else if (sortBy === "address") {
        compareValue = a.address?.localeCompare(b.address) || 0;
      } else if (sortBy === "rating") {
        compareValue = (a.overallRating || 0) - (b.overallRating || 0);
      }

      return sortOrder === "asc" ? compareValue : -compareValue;
    });

  return (
    <>
      <Navbar />

      <div
        style={{
          padding: "30px",
          maxWidth: "1300px",
          margin: "auto",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "#333",
            marginBottom: "20px",
          }}
        >
          All Stores
        </h1>

        <button
          onClick={() => navigate("/admin")}
          style={{
            backgroundColor: "#2563eb",
            color: "white",
            border: "none",
            padding: "10px 18px",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "15px",
          }}
        >
          ← Back
        </button>

        <br />
        <br />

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
            placeholder="Search by Store Name or Address"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              flex: "1",
              minWidth: "250px",
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              fontSize: "15px",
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
            <option value="id">Sort by ID</option>
            <option value="name">Sort by Name</option>
            <option value="email">Sort by Email</option>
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
            {sortOrder === "asc" ? "↑ Asc" : "↓ Desc"}
          </button>
        </div>

        {loading ? (
          <p
            style={{
              textAlign: "center",
              fontSize: "18px",
            }}
          >
            Loading...
          </p>
        ) : (
          <table
            border="1"
            cellPadding="10"
            style={{
              width: "100%",
              borderCollapse: "collapse",
              backgroundColor: "#fff",
              boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
            }}
          >
            <thead
              style={{
                backgroundColor: "#2563eb",
                color: "white",
              }}
            >
              <tr>
                <th style={{ padding: "12px" }}>ID</th>
                <th style={{ padding: "12px" }}>Store Name</th>
                <th style={{ padding: "12px" }}>Email</th>
                <th style={{ padding: "12px" }}>Address</th>
                <th style={{ padding: "12px" }}>Owner ID</th>
                <th style={{ padding: "12px" }}>Overall Rating</th>

                <th style={{ padding: "12px" }}>
  Actions
</th>
              </tr>
            </thead>

            <tbody>
              {filteredAndSortedStores.length > 0 ? (
                filteredAndSortedStores.map((store) => (
                  <tr key={store.id}>
                    <td
                      style={{
                        padding: "12px",
                        borderBottom: "1px solid #ddd",
                      }}
                    >
                      {store.id}
                    </td>

                    <td
                      style={{
                        padding: "12px",
                        borderBottom: "1px solid #ddd",
                      }}
                    >
                      {store.name}
                    </td>

                    <td
                      style={{
                        padding: "12px",
                        borderBottom: "1px solid #ddd",
                      }}
                    >
                      {store.email}
                    </td>

                    <td
                      style={{
                        padding: "12px",
                        borderBottom: "1px solid #ddd",
                      }}
                    >
                      {store.address}
                    </td>

                    <td
                      style={{
                        padding: "12px",
                        borderBottom: "1px solid #ddd",
                      }}
                    >
                      {store.owner_id || store.ownerId}
                    </td>

                    <td
                      style={{
                        padding: "12px",
                        borderBottom: "1px solid #ddd",
                        color: "#16a34a",
                        fontWeight: "bold",
                      }}
                    >
                      ⭐ {store.overallRating ?? 0}
                    </td>


                    <td
  style={{
    padding: "12px",
    borderBottom: "1px solid #ddd",
  }}
>

  <button
    onClick={() =>
      handleEdit(store)
    }
    style={{
      backgroundColor: "#2563eb",
      color: "white",
      border: "none",
      padding: "8px 12px",
      borderRadius: "6px",
      cursor: "pointer",
      marginRight: "10px",
    }}
  >
    Edit
  </button>

  <button
    onClick={() =>
      handleDelete(store.id)
    }
    style={{
      backgroundColor: "#dc2626",
      color: "white",
      border: "none",
      padding: "8px 12px",
      borderRadius: "6px",
      cursor: "pointer",
    }}
  >
    Delete
  </button>

</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="7"
                    align="center"
                    style={{
                      padding: "20px",
                    }}
                  >
                    No Stores Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}

export default AdminStores;
