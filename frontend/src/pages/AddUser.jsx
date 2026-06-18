import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import Navbar from "../components/Navbar";

function AddUser() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    address: "",
    role: "USER",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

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
      newErrors.name = "Name is required";
    } else if (formData.name.length < 20) {
      newErrors.name = "Name must be at least 20 characters";
    } else if (formData.name.length > 60) {
      newErrors.name = "Name must not exceed 60 characters";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Email must be valid";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8 || formData.password.length > 16) {
      newErrors.password = "Password must be 8-16 characters";
    } else if (!/[A-Z]/.test(formData.password)) {
      newErrors.password =
        "Password must contain at least one uppercase letter";
    } else if (!/[!@#$%^&*(),.?":{}|<>]/.test(formData.password)) {
      newErrors.password =
        "Password must contain at least one special character";
    }

    if (!formData.address.trim()) {
      newErrors.address = "Address is required";
    } else if (formData.address.length > 400) {
      newErrors.address = "Address must not exceed 400 characters";
    }

    if (!formData.role) {
      newErrors.role = "Role is required";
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

      await API.post("/admin/add-user", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setSuccessMessage("User added successfully! Redirecting...");
      setFormData({
        name: "",
        email: "",
        password: "",
        address: "",
        role: "USER",
      });
      setErrors({});

      setTimeout(() => {
        navigate("/admin/users");
      }, 1500);
    } catch (err) {
      if (err.response?.data?.message) {
        setErrors({ submit: err.response.data.message });
      } else {
        setErrors({ submit: "Failed to add user. Please try again." });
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
          <h1>Add New User</h1>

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
                placeholder="Full Name (20-60 characters)"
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
                  ✓ {formData.name.length}/60
                </small>
              )}
            </div>

            <div>
              <input
                type="email"
                name="email"
                placeholder="Email Address"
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
                type="password"
                name="password"
                placeholder="Password (8-16 chars, uppercase, special char)"
                value={formData.password}
                onChange={handleChange}
                className="auth-input"
                disabled={loading}
              />
              {errors.password && (
                <small
                  style={{
                    color: "#dc2626",
                    fontSize: "12px",
                    display: "block",
                    marginTop: "5px",
                  }}
                >
                  {errors.password}
                </small>
              )}
              {!errors.password && formData.password && (
                <small
                  style={{
                    color: "#16a34a",
                    fontSize: "12px",
                    display: "block",
                    marginTop: "5px",
                  }}
                >
                  ✓ Password is valid
                </small>
              )}
            </div>

            <div>
              <input
                type="text"
                name="address"
                placeholder="Address (max 400 characters)"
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
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="auth-input"
                disabled={loading}
              >
                <option value="USER">User</option>
                <option value="ADMIN">Admin</option>
                <option value="OWNER">Store Owner</option>
              </select>
              {errors.role && (
                <small
                  style={{
                    color: "#dc2626",
                    fontSize: "12px",
                    display: "block",
                    marginTop: "5px",
                  }}
                >
                  {errors.role}
                </small>
              )}
            </div>

            <button
              type="submit"
              className="auth-btn"
              disabled={loading}
              style={{
                opacity: loading ? 0.6 : 1,
                cursor: loading ? "not-allowed" : "pointer",
              }}
            >
              {loading ? "Adding User..." : "Add User"}
            </button>
          </form>

          <br />

          <button
            onClick={() => navigate("/admin/users")}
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
            ← Back to Users
          </button>
        </div>
      </div>
    </>
  );
}

export default AddUser;
