import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import Navbar from "../components/Navbar";

function ChangePassword() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError("");
  };

  const validatePassword = (password) => {
    if (password.length < 8 || password.length > 16) {
      return "Password must be 8-16 characters long";
    }
    if (!/[A-Z]/.test(password)) {
      return "Password must contain at least one uppercase letter";
    }
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
      return "Password must contain at least one special character";
    }
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!formData.currentPassword) {
      setError("Current password is required");
      return;
    }

    if (!formData.newPassword) {
      setError("New password is required");
      return;
    }

    const passwordError = validatePassword(formData.newPassword);
    if (passwordError) {
      setError(passwordError);
      return;
    }

    if (formData.newPassword !== formData.confirmPassword) {
      setError("New passwords do not match");
      return;
    }

    if (formData.currentPassword === formData.newPassword) {
      setError("New password must be different from current password");
      return;
    }

    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      await API.post(
        "/auth/change-password",
        {
          currentPassword: formData.currentPassword,
          newPassword: formData.newPassword,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setSuccess("Password changed successfully!");
      setFormData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

      setTimeout(() => {
        const role = localStorage.getItem("role");
        if (role === "ADMIN") {
          navigate("/admin");
        } else if (role === "OWNER") {
          navigate("/owner");
        } else {
          navigate("/user");
        }
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to change password");
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    const role = localStorage.getItem("role");
    if (role === "ADMIN") {
      navigate("/admin");
    } else if (role === "OWNER") {
      navigate("/owner");
    } else {
      navigate("/user");
    }
  };

  return (
    <>
      <Navbar />

      <div className="auth-container">
        <div className="auth-card">
          <h1>Change Password</h1>

          {error && (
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
              ❌ {error}
            </div>
          )}

          {success && (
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
              ✅ {success}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <input
              type="password"
              name="currentPassword"
              placeholder="Enter Current Password"
              value={formData.currentPassword}
              onChange={handleChange}
              className="auth-input"
              disabled={loading}
            />

            <input
              type="password"
              name="newPassword"
              placeholder="Enter New Password"
              value={formData.newPassword}
              onChange={handleChange}
              className="auth-input"
              disabled={loading}
            />

            <small
              style={{
                color: "#666",
                marginTop: "-10px",
                marginBottom: "10px",
                display: "block",
              }}
            >
              Password must be 8-16 characters with uppercase and special
              character
            </small>

            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm New Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="auth-input"
              disabled={loading}
            />

            <button
              type="submit"
              className="auth-btn"
              disabled={loading}
              style={{
                opacity: loading ? 0.6 : 1,
                cursor: loading ? "not-allowed" : "pointer",
              }}
            >
              {loading ? "Changing Password..." : "Change Password"}
            </button>
          </form>

          <br />

          <button
            onClick={handleBack}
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
            ← Back
          </button>
        </div>
      </div>
    </>
  );
}

export default ChangePassword;
