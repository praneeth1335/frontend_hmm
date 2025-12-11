import React, { useState } from "react";
import {
  FaTrophy,
  FaStar,
  FaHeart,
  FaFire,
  FaCalendar,
  FaCheck,
  FaPlus,
} from "react-icons/fa";
import { authService } from "../services/authService";

const Milestones = () => {
  const [showCreate, setShowCreate] = useState(false);
  const user = authService.getCurrentUser();

  const milestones = [
    {
      id: 1,
      title: "First Kiss 💋",
      description: "Send your first virtual kiss",
      target: 1,
      current: user?.totalKisses || 0,
      type: "kiss_count",
      achieved: (user?.totalKisses || 0) >= 1,
      icon: <FaHeart />,
    },
    {
      id: 2,
      title: "50 Kisses Milestone ✨",
      description: "Reach 50 total kisses",
      target: 50,
      current: user?.totalKisses || 0,
      type: "kiss_count",
      achieved: (user?.totalKisses || 0) >= 50,
      icon: <FaStar />,
    },
    {
      id: 3,
      title: "7-Day Streak 🔥",
      description: "Send kisses for 7 consecutive days",
      target: 7,
      current: user?.streakDays || 0,
      type: "streak",
      achieved: (user?.streakDays || 0) >= 7,
      icon: <FaFire />,
    },
    {
      id: 4,
      title: "One Month Together 📆",
      description: "Celebrate your first month on Kiss Counter",
      target: 30,
      current: 5,
      type: "anniversary",
      achieved: false,
      icon: <FaCalendar />,
    },
  ];

  const getProgressPercentage = (current, target) => {
    return Math.min(Math.round((current / target) * 100), 100);
  };

  const getIconColor = (type) => {
    switch (type) {
      case "kiss_count":
        return "#ef4444";
      case "streak":
        return "#f97316";
      case "anniversary":
        return "#3b82f6";
      default:
        return "#8b5cf6";
    }
  };

  return (
    <div>
      <div
        className="page-header"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <h1 className="page-title">Milestones</h1>
          <p className="page-subtitle">
            Celebrate your love journey with achievements and goals
          </p>
        </div>
        <button onClick={() => setShowCreate(true)} className="btn btn-primary">
          <FaPlus /> Create Milestone
        </button>
      </div>

      {/* Achieved Milestones */}
      <div className="card mb-8">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginBottom: "1.5rem",
          }}
        >
          <FaTrophy
            style={{
              color: "#fbbf24",
              fontSize: "1.5rem",
              marginRight: "0.75rem",
            }}
          />
          <h2 style={{ fontSize: "1.5rem", fontWeight: "bold" }}>
            Achieved Milestones
          </h2>
        </div>

        <div className="milestones-grid">
          {milestones
            .filter((m) => m.achieved)
            .map((milestone) => (
              <div key={milestone.id} className="milestone-card achieved">
                <div className="milestone-header">
                  <div
                    style={{
                      color: getIconColor(milestone.type),
                      fontSize: "2rem",
                    }}
                  >
                    {milestone.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div className="milestone-title">{milestone.title}</div>
                    <div className="milestone-description">
                      {milestone.description}
                    </div>
                  </div>
                  <FaCheck style={{ color: "#10b981", fontSize: "1.5rem" }} />
                </div>
                <div style={{ color: "#10b981", fontSize: "0.875rem" }}>
                  🎉 Achievement unlocked!
                </div>
              </div>
            ))}
        </div>

        {milestones.filter((m) => m.achieved).length === 0 && (
          <div className="text-center" style={{ padding: "2rem" }}>
            <FaTrophy
              style={{
                fontSize: "4rem",
                color: "#e5e7eb",
                marginBottom: "1rem",
              }}
            />
            <p style={{ color: "#6b7280" }}>No milestones achieved yet</p>
            <p style={{ color: "#9ca3af" }}>
              Keep sending kisses to unlock achievements!
            </p>
          </div>
        )}
      </div>

      {/* In Progress */}
      <div className="card">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginBottom: "1.5rem",
          }}
        >
          <FaFire
            style={{
              color: "#f97316",
              fontSize: "1.5rem",
              marginRight: "0.75rem",
            }}
          />
          <h2 style={{ fontSize: "1.5rem", fontWeight: "bold" }}>
            In Progress
          </h2>
        </div>

        <div className="milestones-grid">
          {milestones
            .filter((m) => !m.achieved)
            .map((milestone) => {
              const progress = getProgressPercentage(
                milestone.current,
                milestone.target
              );

              return (
                <div key={milestone.id} className="milestone-card">
                  <div className="milestone-header">
                    <div
                      style={{
                        color: getIconColor(milestone.type),
                        fontSize: "2rem",
                      }}
                    >
                      {milestone.icon}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div className="milestone-title">{milestone.title}</div>
                      <div className="milestone-description">
                        {milestone.description}
                      </div>
                    </div>
                  </div>

                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>

                  <div className="progress-text">
                    <span>
                      {milestone.current}/{milestone.target}
                    </span>
                    <span>{progress}% complete</span>
                  </div>
                </div>
              );
            })}
        </div>
      </div>

      {/* Create Milestone Modal */}
      {showCreate && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 50,
            padding: "1rem",
          }}
        >
          <div className="card" style={{ maxWidth: "500px", width: "100%" }}>
            <h2
              style={{
                fontSize: "1.5rem",
                fontWeight: "bold",
                marginBottom: "1rem",
              }}
            >
              Create New Milestone
            </h2>
            <form>
              <div className="form-group">
                <label className="form-label">Title</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="E.g., 100 Kisses Celebration"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea
                  className="form-control"
                  rows="3"
                  placeholder="What does this milestone represent?"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Target Value</label>
                <input
                  type="number"
                  className="form-control"
                  min="1"
                  defaultValue="10"
                />
              </div>
              <div
                style={{ display: "flex", gap: "1rem", marginTop: "1.5rem" }}
              >
                <button
                  type="button"
                  className="btn"
                  style={{ flex: 1 }}
                  onClick={() => setShowCreate(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ flex: 1 }}
                >
                  Create Milestone
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Milestones;
