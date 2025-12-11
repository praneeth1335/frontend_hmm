import React, { useState, useEffect } from "react";
import { Outlet, Link, useNavigate, useLocation } from "react-router-dom";
import {
  FaHeart,
  FaSignOutAlt,
  FaHome,
  FaChartBar,
  FaComments,
  FaTrophy,
  FaDownload,
  FaUserFriends,
} from "react-icons/fa";
import { authService } from "../services/authService";
import { messageService } from "../services/messageService";

const Layout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [unreadCount, setUnreadCount] = useState(0);
  const couple = authService.getCurrentCouple();
  const currentPartner = authService.getCurrentPartner();

  useEffect(() => {
    if (couple) {
      fetchUnreadCount();
      const interval = setInterval(fetchUnreadCount, 30000);
      return () => clearInterval(interval);
    }
  }, [couple]);

  const fetchUnreadCount = async () => {
    try {
      const data = await messageService.getUnreadCount();
      setUnreadCount(data.count);
    } catch (error) {
      console.error("Failed to fetch unread count");
    }
  };

  const handleLogout = () => {
    authService.logout();
    navigate("/login");
  };

  const navItems = [
    { path: "/", icon: <FaHome />, label: "Dashboard" },
    { path: "/stats", icon: <FaChartBar />, label: "Statistics" },
    {
      path: "/messages",
      icon: <FaComments />,
      label: "Messages",
      badge: unreadCount > 0 ? unreadCount : null,
    },
    { path: "/milestones", icon: <FaTrophy />, label: "Milestones" },
    { path: "/export", icon: <FaDownload />, label: "Export" },
  ];

  // Get the other partner's name
  const getOtherPartnerName = () => {
    if (!couple || !currentPartner) return "Partner";

    if (currentPartner.name === couple.partner1.name) {
      return couple.partner2.name;
    } else {
      return couple.partner1.name;
    }
  };

  return (
    <div className="app-container">
      {/* Navigation */}
      <nav className="navbar">
        <div className="container nav-content">
          {/* Logo */}
          <Link to="/" className="logo">
            <FaHeart className="logo-icon" />
            Kiss Counter 💑
          </Link>

          {couple && (
            <>
              {/* Desktop Navigation */}
              <div className="nav-links">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`nav-link ${
                      location.pathname === item.path ? "active" : ""
                    }`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                    {item.badge && <span className="badge">{item.badge}</span>}
                  </Link>
                ))}
              </div>

              {/* User Profile & Logout */}
              <div className="user-section">
                <div className="user-info">
                  <div className="user-name">
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                      }}
                    >
                      <span style={{ fontWeight: "bold" }}>
                        {currentPartner?.name}
                      </span>
                      <span
                        style={{
                          fontSize: "0.75rem",
                          color: "#ef4444",
                          background: "#fef2f2",
                          padding: "0.1rem 0.5rem",
                          borderRadius: "4px",
                        }}
                      >
                        Currently Active
                      </span>
                    </div>
                    <div
                      style={{
                        fontSize: "0.75rem",
                        color: "#6b7280",
                        marginTop: "0.25rem",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                      }}
                    >
                      <FaUserFriends style={{ fontSize: "0.75rem" }} />
                      <span>
                        {couple?.partner1?.name} ❤️ {couple?.partner2?.name}
                      </span>
                    </div>
                  </div>

                  <div className="user-stats">
                    <FaHeart
                      style={{ color: "#ef4444", fontSize: "0.75rem" }}
                    />
                    <span>{couple?.kissCounter || 0} kisses</span>
                    {couple?.streakDays > 0 && (
                      <>
                        <FaHeart
                          style={{ color: "#f97316", fontSize: "0.75rem" }}
                        />
                        <span>{couple?.streakDays}d streak</span>
                      </>
                    )}
                  </div>
                </div>

                <button
                  onClick={handleLogout}
                  className="btn btn-logout"
                  title="Logout"
                >
                  <FaSignOutAlt />
                  <span>Logout</span>
                </button>
              </div>
            </>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main className="main-content">
        <div className="container">
          {/* Welcome message for the active partner */}
          {couple && (
            <div
              style={{
                background: "linear-gradient(135deg, #fef2f2, #fff7ed)",
                borderLeft: "4px solid #ef4444",
                padding: "1rem",
                borderRadius: "8px",
                marginBottom: "1.5rem",
                display: "flex",
                alignItems: "center",
                gap: "1rem",
              }}
            >
              <FaHeart style={{ color: "#ef4444", fontSize: "1.5rem" }} />
              <div>
                <div style={{ fontWeight: "500", color: "#1f2937" }}>
                  Hello, {currentPartner?.name}! 💕
                </div>
                <div style={{ fontSize: "0.875rem", color: "#6b7280" }}>
                  You're logged in as part of {couple?.partner1?.name} &{" "}
                  {couple?.partner2?.name}'s couple account
                </div>
              </div>
            </div>
          )}

          <Outlet />
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-content">
          <div className="footer-heart">
            <FaHeart style={{ color: "#ef4444" }} />
            <span>Made with ❤️ for long-distance couples</span>
          </div>
          <div>
            © {new Date().getFullYear()} Kiss Counter. All love preserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
