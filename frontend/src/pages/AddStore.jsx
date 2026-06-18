import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import Navbar from "../components/Navbar";

function AddStore() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    owner_id: "",
  });

  const [owners, setOwners] = useState([]);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [fetchingOwners, setFetchingOwners] = useState(true);
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    fetchOwners();
  }, []);

  const fetchOwners = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/admin/users", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const ownerUsers = res.data.users.filter((user) => user.role === "OWNER");
      setOwners(ownerUsers);
    } catch (err) {
      console.error("Error fetching owners:", err);
    } finally {
      setFetchingOwners(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: "",
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Store name is required";
    } else if (formData.name.length < 3) {
      newErrors.name = "Store name must be at least 3 characters";
    } else if (formData.name.length > 100) {
      newErrors.name = "Store name must not exceed 100 characters";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Store email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Email must be valid";
    }

    if (!formData.address.trim()) {
      newErrors.address = "Store address is required";
    } else if (formData.address.length > 400) {
      newErrors.address = "Address must not exceed 400 characters";
    }

    if (!formData.owner_id) {
      newErrors.owner_id = "Store owner is required";
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      await API.post("/admin/add-store", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setSuccessMessage("Store added successfully! Redirecting...");
      setFormData({
        name: "",
        email: "",
        address: "",
        owner_id: "",
      });
      setErrors({});

      setTimeout(() => {
        navigate("/admin/stores");
      }, 1500);
    } catch (err) {
      if (err.response?.data?.message) {
        setErrors({ submit: err.response.data.message });
      } else {
        setErrors({ submit: "Failed to add store. Please try again." });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="auth-container">
        <div className="auth-card" style={{ maxWidth: "500px" }}>
          <h1>Add New Store</h1>

          {successMessage && (
            <div
              style={{
                backgroundColor: "#efe",
                color: "#3a3",
                padding: "12px",
                borderRadius: "8px",
                marginBottom: "15px",
                border: "1px solid #cfc",
                fontSize: "14px",
              }}
            >
              ✅ {successMessage}
            </div>
          )}

          {errors.submit && (
            <div
              style={{
                backgroundColor: "#fee",
                color: "#c33",
                padding: "12px",
                borderRadius: "8px",
                marginBottom: "15px",
                border: "1px solid #fcc",
                fontSize: "14px",
              }}
            >
              ❌ {errors.submit}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div>
              <input
                type="text"
                name="name"
                placeholder="Store Name (3-100 characters)"
                value={formData.name}
                onChange={handleChange}
                className="auth-input"
                disabled={loading}
              />
              {errors.name && (
                <small
                  style={{
                    color: "#dc2626",
                    fontSize: "12px",
                    display: "block",
                    marginTop: "5px",
                  }}
                >
                  {errors.name}
                </small>
              )}
              {!errors.name && formData.name && (
                <small
                  style={{
                    color: "#16a34a",
                    fontSize: "12px",
                    display: "block",
                    marginTop: "5px",
                  }}
                >
                  ✓ {formData.name.length}/100
                </small>
              )}
            </div>

            <div>
              <input
                type="email"
                name="email"
                placeholder="Store Email Address"
                value={formData.email}
                onChange={handleChange}
                className="auth-input"
                disabled={loading}
              />
              {errors.email && (
                <small
                  style={{
                    color: "#dc2626",
                    fontSize: "12px",
                    display: "block",
                    marginTop: "5px",
                  }}
                >
                  {errors.email}
                </small>
              )}
            </div>

            <div>
              <input
                type="text"
                name="address"
                placeholder="Store Address (max 400 characters)"
                value={formData.address}
                onChange={handleChange}
                className="auth-input"
                disabled={loading}
              />
              {errors.address && (
                <small
                  style={{
                    color: "#dc2626",
                    fontSize: "12px",
                    display: "block",
                    marginTop: "5px",
                  }}
                >
                  {errors.address}
                </small>
              )}
              {!errors.address && formData.address && (
                <small
                  style={{
                    color: "#666",
                    fontSize: "12px",
                    display: "block",
                    marginTop: "5px",
                  }}
                >
                  {formData.address.length}/400
                </small>
              )}
            </div>

            <div>
              <select
                name="owner_id"
                value={formData.owner_id}
                onChange={handleChange}
                className="auth-input"
                disabled={loading || fetchingOwners}
              >
                <option value="">
                  {fetchingOwners ? "Loading owners..." : "Select Store Owner"}
                </option>
                {owners.map((owner) => (
                  <option key={owner.id} value={owner.id}>
                    {owner.name} ({owner.email})
                  </option>
                ))}
              </select>
              {errors.owner_id && (
                <small
                  style={{
                    color: "#dc2626",
                    fontSize: "12px",
                    display: "block",
                    marginTop: "5px",
                  }}
                >
                  {errors.owner_id}
                </small>
              )}
              {owners.length === 0 && !fetchingOwners && (
                <small
                  style={{
                    color: "#dc2626",
                    fontSize: "12px",
                    display: "block",
                    marginTop: "5px",
                  }}
                >
                  No store owners available. Please create an owner user first.
                </small>
              )}
            </div>

            <button
              type="submit"
              className="auth-btn"
              disabled={loading || fetchingOwners}
              style={{
                opacity: loading || fetchingOwners ? 0.6 : 1,
                cursor: loading || fetchingOwners ? "not-allowed" : "pointer",
              }}
            >
              {loading ? "Adding Store..." : "Add Store"}
            </button>
          </form>

          <br />

          <button
            onClick={() => navigate("/admin/stores")}
            style={{
              backgroundColor: "#6c757d",
              color: "white",
              border: "none",
              padding: "10px 20px",
              borderRadius: "8px",
              cursor: "pointer",
              width: "100%",
              fontSize: "15px",
            }}
          >
            ← Back to Stores
          </button>
        </div>
      </div>
    </>
  );
}

export default AddStore;
