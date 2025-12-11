import React, { useState, useEffect } from "react";
import { FaHeart, FaUser, FaClock, FaKiss } from "react-icons/fa";
import { format } from "date-fns";
import { authService } from "../services/authService";

const Messages = () => {
  const [attachedMessages, setAttachedMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const couple = authService.getCurrentCouple();

  useEffect(() => {
    loadMessages();
  }, []);

  const loadMessages = () => {
    // Mock data - in real app, fetch from backend
    const mockMessages = [
      {
        id: 1,
        sender: {
          name: couple?.partner1?.name,
          email: couple?.partner1?.email,
        },
        message:
          "I was thinking about our last vacation together. Can't wait for our next adventure! 🌴",
        kiss: { reason: "Missing our beach days", intensity: "passionate" },
        createdAt: new Date(Date.now() - 86400000),
      },
      {
        id: 2,
        sender: {
          name: couple?.partner2?.name,
          email: couple?.partner2?.email,
        },
        message:
          "This song on the radio reminded me of you. Love you always! ❤️",
        kiss: { reason: "Heard our song", intensity: "medium" },
        createdAt: new Date(Date.now() - 172800000),
      },
      {
        id: 3,
        sender: {
          name: couple?.partner1?.name,
          email: couple?.partner1?.email,
        },
        message:
          "Counting down the days until I see you again. Every moment apart feels like forever.",
        kiss: { reason: "Counting down the days", intensity: "soft" },
        createdAt: new Date(Date.now() - 259200000),
      },
    ];

    setAttachedMessages(mockMessages);
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="text-center">
        <div className="spinner"></div>
        <p>Loading messages...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Attached Messages</h1>
        <p className="page-subtitle">
          Personal messages attached with your kisses
        </p>
      </div>

      {attachedMessages.length > 0 ? (
        <div className="space-y-4">
          {attachedMessages.map((msg) => (
            <div key={msg.id} className="card">
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  marginBottom: "1rem",
                }}
              >
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    background:
                      msg.sender?.name === couple?.partner1?.name
                        ? "#fef2f2"
                        : "#eff6ff",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginRight: "1rem",
                  }}
                >
                  {msg.sender?.name === couple?.partner1?.name ? (
                    <FaHeart style={{ color: "#ef4444" }} />
                  ) : (
                    <FaHeart style={{ color: "#3b82f6" }} />
                  )}
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: "bold", color: "#1f2937" }}>
                        {msg.sender?.name}
                        <span
                          style={{
                            marginLeft: "0.5rem",
                            fontSize: "0.875rem",
                            fontWeight: "normal",
                            color: "#6b7280",
                          }}
                        >
                          attached a message with a kiss
                        </span>
                      </div>
                      <div
                        style={{
                          fontSize: "0.875rem",
                          color: "#6b7280",
                          display: "flex",
                          alignItems: "center",
                          gap: "0.5rem",
                        }}
                      >
                        <FaClock style={{ fontSize: "0.75rem" }} />
                        {format(new Date(msg.createdAt), "MMM d, yyyy h:mm a")}
                      </div>
                    </div>
                    <div
                      style={{
                        padding: "0.25rem 0.75rem",
                        background: "#fef2f2",
                        color: "#ef4444",
                        borderRadius: "999px",
                        fontSize: "0.875rem",
                        fontWeight: "500",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.25rem",
                      }}
                    >
                      <FaKiss />
                      {msg.kiss?.intensity === "soft"
                        ? "💋"
                        : msg.kiss?.intensity === "medium"
                        ? "💋💋"
                        : "💋💋💋"}
                    </div>
                  </div>
                </div>
              </div>

              <div
                style={{
                  background: "#f9fafb",
                  borderRadius: "12px",
                  padding: "1rem",
                  marginBottom: "1rem",
                  borderLeft: "4px solid #ef4444",
                }}
              >
                <div
                  style={{
                    fontWeight: "500",
                    color: "#374151",
                    marginBottom: "0.5rem",
                  }}
                >
                  Kiss Reason: "{msg.kiss?.reason}"
                </div>
                <div style={{ color: "#4b5563" }}>{msg.message}</div>
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    fontSize: "0.875rem",
                    color: "#6b7280",
                  }}
                >
                  <FaHeart style={{ color: "#ef4444" }} />
                  <span>Message attached with kiss</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="card text-center" style={{ padding: "3rem" }}>
          <FaHeart
            style={{ fontSize: "4rem", color: "#e5e7eb", marginBottom: "1rem" }}
          />
          <h3 style={{ color: "#6b7280", marginBottom: "0.5rem" }}>
            No attached messages yet
          </h3>
          <p style={{ color: "#9ca3af" }}>
            When you send kisses, you can attach personal messages. Those will
            appear here!
          </p>
          <button className="btn btn-primary" style={{ marginTop: "1rem" }}>
            Send Your First Kiss with Message
          </button>
        </div>
      )}
    </div>
  );
};

export default Messages;
