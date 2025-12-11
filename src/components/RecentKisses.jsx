import React from "react";
import {
  FaHeart,
  FaCalendar,
  FaMapMarkerAlt,
  FaSmile,
  FaUser,
} from "react-icons/fa";
import { format } from "date-fns";
import { authService } from "../services/authService";

const RecentKisses = ({ kisses }) => {
  const couple = authService.getCurrentCouple();

  const getMoodEmoji = (mood) => {
    const emojis = {
      happy: "😊",
      sad: "😢",
      romantic: "😍",
      lonely: "🥺",
      excited: "🤩",
      missful: "💭",
    };
    return emojis[mood] || "💖";
  };

  const getIntensityEmoji = (intensity) => {
    const emojis = {
      soft: "💋",
      medium: "💋💋",
      passionate: "💋💋💋",
    };
    return emojis[intensity] || "💋";
  };

  return (
    <div className="card">
      <h2
        style={{
          fontSize: "1.5rem",
          fontWeight: "bold",
          color: "#1f2937",
          marginBottom: "1.5rem",
        }}
      >
        Recent Kisses
      </h2>

      {kisses?.length > 0 ? (
        <div className="space-y-4">
          {kisses.slice(0, 10).map((kiss, index) => (
            <div key={index} className="kiss-item">
              <div
                className="kiss-sender"
                style={{
                  background:
                    kiss.sender?.email === couple?.partner1?.email
                      ? "#fef2f2"
                      : "#eff6ff",
                  color:
                    kiss.sender?.email === couple?.partner1?.email
                      ? "#ef4444"
                      : "#3b82f6",
                }}
              >
                <FaUser style={{ fontSize: "0.75rem" }} />
                <span>{kiss.sender?.name || "Unknown"}</span>
              </div>

              <div className="kiss-reason">
                {getIntensityEmoji(kiss.intensity)} {kiss.reason}
              </div>

              <div className="kiss-meta">
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                  }}
                >
                  <FaSmile style={{ color: "#fbbf24" }} />
                  <span>
                    {getMoodEmoji(kiss.mood)} {kiss.mood}
                  </span>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                  }}
                >
                  <FaCalendar style={{ color: "#6b7280" }} />
                  <span>{format(new Date(kiss.createdAt), "MMM d, yyyy")}</span>
                </div>

                {kiss.location && (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                    }}
                  >
                    <FaMapMarkerAlt style={{ color: "#3b82f6" }} />
                    <span>{kiss.location}</span>
                  </div>
                )}
              </div>

              {kiss.attachedMessage && (
                <div
                  style={{
                    marginTop: "0.75rem",
                    padding: "0.75rem",
                    background: "#f9fafb",
                    borderLeft: "3px solid #8b5cf6",
                    borderRadius: "0 8px 8px 0",
                    fontSize: "0.875rem",
                    color: "#4b5563",
                  }}
                >
                  <div
                    style={{
                      fontWeight: "500",
                      color: "#6b7280",
                      marginBottom: "0.25rem",
                    }}
                  >
                    Attached Message:
                  </div>
                  {kiss.attachedMessage}
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center" style={{ padding: "2rem" }}>
          <FaHeart
            style={{ fontSize: "4rem", color: "#e5e7eb", marginBottom: "1rem" }}
          />
          <p style={{ color: "#6b7280" }}>No kisses sent yet</p>
          <p style={{ color: "#9ca3af" }}>
            Send your first kiss to start your love journey!
          </p>
        </div>
      )}
    </div>
  );
};

export default RecentKisses;
