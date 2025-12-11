import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaHeart,
  FaEnvelope,
  FaLock,
  FaUser,
  FaUserFriends,
} from "react-icons/fa";
import { authService } from "../services/authService";

const Login = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    // For register
    partner1Name: "",
    partner1Email: "",
    partner2Name: "",
    partner2Email: "",
    password: "",
    confirmPassword: "",

    // For login
    email: "",
    loginPassword: "",
  });
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    if (formData.partner1Email === formData.partner2Email) {
      alert("Partners cannot have the same email!");
      return;
    }

    setLoading(true);
    try {
      await authService.register({
        partner1Name: formData.partner1Name,
        partner1Email: formData.partner1Email,
        partner2Name: formData.partner2Name,
        partner2Email: formData.partner2Email,
        password: formData.password,
      });
      navigate("/");
    } catch (error) {
      alert(error.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await authService.login({
        email: formData.email,
        password: formData.loginPassword,
      });
      navigate("/");
    } catch (error) {
      alert(error.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="text-center mb-6">
          <FaHeart
            className="logo-icon"
            style={{ margin: "0 auto 1rem", fontSize: "3rem" }}
          />
          <h1 className="page-title" style={{ fontSize: "2rem" }}>
            Long Distance
          </h1>
          <p className="page-subtitle" style={{ fontSize: "1rem" }}>
            One account for both partners - Share your love journey together
          </p>
        </div>

        <div className="login-tabs">
          <button
            type="button"
            onClick={() => setIsLogin(true)}
            className={`login-tab ${isLogin ? "active" : ""}`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => setIsLogin(false)}
            className={`login-tab ${!isLogin ? "active" : ""}`}
          >
            Create Couple Account
          </button>
        </div>

        {isLogin ? (
          <form className="space-y-4" onSubmit={handleLogin}>
            <div className="form-group">
              <label className="form-label">Your Email</label>
              <div style={{ position: "relative" }}>
                <FaEnvelope
                  style={{
                    position: "absolute",
                    left: "12px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "#9ca3af",
                  }}
                />
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="form-control"
                  style={{ paddingLeft: "40px" }}
                  placeholder="your@email.com"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div style={{ position: "relative" }}>
                <FaLock
                  style={{
                    position: "absolute",
                    left: "12px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "#9ca3af",
                  }}
                />
                <input
                  type="password"
                  required
                  value={formData.loginPassword}
                  onChange={(e) =>
                    setFormData({ ...formData, loginPassword: e.target.value })
                  }
                  className="form-control"
                  style={{ paddingLeft: "40px" }}
                  placeholder="••••••••"
                />
              </div>
              <p
                style={{
                  fontSize: "0.875rem",
                  color: "#6b7280",
                  marginTop: "0.5rem",
                }}
              >
                Both partners use the same password
              </p>
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: "100%", padding: "0.75rem" }}
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login to Our Account"}
            </button>
          </form>
        ) : (
          <form className="space-y-4" onSubmit={handleRegister}>
            <div
              style={{
                background: "#fef2f2",
                padding: "1rem",
                borderRadius: "8px",
                marginBottom: "1rem",
              }}
            >
              <p
                style={{
                  color: "#ef4444",
                  fontSize: "0.875rem",
                  textAlign: "center",
                }}
              >
                💑 Create one shared account for both of you
              </p>
            </div>

            {/* Partner 1 */}
            <div
              className="card"
              style={{ background: "#f9fafb", border: "none" }}
            >
              <h3
                style={{
                  fontSize: "1rem",
                  fontWeight: "bold",
                  marginBottom: "1rem",
                  color: "#ef4444",
                }}
              >
                👤 First Partner
              </h3>
              <div className="form-group">
                <label className="form-label">Name</label>
                <div style={{ position: "relative" }}>
                  <FaUser
                    style={{
                      position: "absolute",
                      left: "12px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      color: "#9ca3af",
                    }}
                  />
                  <input
                    type="text"
                    required
                    value={formData.partner1Name}
                    onChange={(e) =>
                      setFormData({ ...formData, partner1Name: e.target.value })
                    }
                    className="form-control"
                    style={{ paddingLeft: "40px" }}
                    placeholder="Your name"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Email</label>
                <div style={{ position: "relative" }}>
                  <FaEnvelope
                    style={{
                      position: "absolute",
                      left: "12px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      color: "#9ca3af",
                    }}
                  />
                  <input
                    type="email"
                    required
                    value={formData.partner1Email}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        partner1Email: e.target.value,
                      })
                    }
                    className="form-control"
                    style={{ paddingLeft: "40px" }}
                    placeholder="your@email.com"
                  />
                </div>
              </div>
            </div>

            {/* Partner 2 */}
            <div
              className="card"
              style={{ background: "#f9fafb", border: "none" }}
            >
              <h3
                style={{
                  fontSize: "1rem",
                  fontWeight: "bold",
                  marginBottom: "1rem",
                  color: "#ef4444",
                }}
              >
                👤 Second Partner
              </h3>
              <div className="form-group">
                <label className="form-label">Name</label>
                <div style={{ position: "relative" }}>
                  <FaUserFriends
                    style={{
                      position: "absolute",
                      left: "12px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      color: "#9ca3af",
                    }}
                  />
                  <input
                    type="text"
                    required
                    value={formData.partner2Name}
                    onChange={(e) =>
                      setFormData({ ...formData, partner2Name: e.target.value })
                    }
                    className="form-control"
                    style={{ paddingLeft: "40px" }}
                    placeholder="Partner's name"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Email</label>
                <div style={{ position: "relative" }}>
                  <FaEnvelope
                    style={{
                      position: "absolute",
                      left: "12px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      color: "#9ca3af",
                    }}
                  />
                  <input
                    type="email"
                    required
                    value={formData.partner2Email}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        partner2Email: e.target.value,
                      })
                    }
                    className="form-control"
                    style={{ paddingLeft: "40px" }}
                    placeholder="partner@email.com"
                  />
                </div>
              </div>
            </div>

            {/* Password */}
            <div className="form-group">
              <label className="form-label">Shared Password</label>
              <div style={{ position: "relative" }}>
                <FaLock
                  style={{
                    position: "absolute",
                    left: "12px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "#9ca3af",
                  }}
                />
                <input
                  type="password"
                  required
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  className="form-control"
                  style={{ paddingLeft: "40px" }}
                  placeholder="Create a shared password"
                  minLength="6"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Confirm Password</label>
              <div style={{ position: "relative" }}>
                <FaLock
                  style={{
                    position: "absolute",
                    left: "12px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "#9ca3af",
                  }}
                />
                <input
                  type="password"
                  required
                  value={formData.confirmPassword}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      confirmPassword: e.target.value,
                    })
                  }
                  className="form-control"
                  style={{ paddingLeft: "40px" }}
                  placeholder="Confirm shared password"
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: "100%", padding: "0.75rem" }}
              disabled={loading}
            >
              {loading ? "Creating Account..." : "💑 Create Our Couple Account"}
            </button>

            <p
              style={{
                fontSize: "0.875rem",
                color: "#6b7280",
                textAlign: "center",
                marginTop: "1rem",
              }}
            >
              Both partners will use the same password to access your shared
              account
            </p>
          </form>
        )}
      </div>
    </div>
  );
};

export default Login;
