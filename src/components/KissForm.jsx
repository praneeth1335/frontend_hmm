import React, { useState } from "react";
import {
  FaHeart,
  FaCamera,
  FaMapMarkerAlt,
  FaSmile,
  FaComment,
  FaPaperPlane,
  FaFire,
} from "react-icons/fa";
import { authService } from "../services/authService";
import { kissService } from "../services/kissService";
import ConfirmationPopup from "./ConfirmationPopup";

const KissForm = ({ onKissAdded }) => {
  const [showMessageInput, setShowMessageInput] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [popupData, setPopupData] = useState({});
  const [popupType, setPopupType] = useState("kiss");

  const couple = authService.getCurrentCouple();
  const currentPartner = authService.getCurrentPartner();

  const [formData, setFormData] = useState({
    reason: "",
    intensity: "medium",
    mood: "missful",
    location: "",
    attachedMessage: "",
    photo: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.reason.trim()) {
      showErrorPopup("Please add a reason for your kiss");
      return;
    }

    setLoading(true);
    try {
      const response = await kissService.addKiss({
        reason: formData.reason,
        intensity: formData.intensity,
        mood: formData.mood,
        location: formData.location,
        attachedMessage: formData.attachedMessage,
        photo: formData.photo,
      });

      // Update local couple data
      const coupleData = authService.getCurrentCouple();
      const updatedCouple = {
        ...coupleData,
        kissCounter: response.couple.kissCounter,
        totalKisses: response.couple.totalKisses,
        streakDays: response.couple.streakDays,
      };
      localStorage.setItem("couple", JSON.stringify(updatedCouple));

      // Show success popup
      setPopupType("kiss");
      setPopupData({
        partnerName: getOtherPartnerName(),
        reason: formData.reason,
        streak: response.couple.streakDays,
        hasMessage: !!formData.attachedMessage,
      });
      setShowPopup(true);

      // Reset form
      setFormData({
        reason: "",
        intensity: "medium",
        mood: "missful",
        location: "",
        attachedMessage: "",
        photo: "",
      });
      setShowMessageInput(false);

      // Check for streak milestone
      const newStreak = response.couple.streakDays;
      if (newStreak % 7 === 0 || newStreak === 30 || newStreak === 100) {
        setTimeout(() => {
          setPopupType("streak");
          setPopupData({
            streak: newStreak,
            milestone: getStreakMilestone(newStreak),
          });
          setShowPopup(true);
        }, 1500);
      }

      // Refresh data
      if (onKissAdded) onKissAdded();
    } catch (error) {
      showErrorPopup("Failed to send kiss. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const showErrorPopup = (message) => {
    setPopupType("error");
    setPopupData({ message });
    setShowPopup(true);
  };

  // Get the other partner's name
  const getOtherPartnerName = () => {
    if (!couple || !currentPartner) return "your partner";

    if (currentPartner.name === couple.partner1.name) {
      return couple.partner2.name;
    } else {
      return couple.partner1.name;
    }
  };

  // Get streak milestone message
  const getStreakMilestone = (streak) => {
    if (streak === 7) return "One Week Streak! 🎉";
    if (streak === 30) return "One Month Streak! 🏆";
    if (streak === 100) return "100 Days! Legendary! 💯";
    return `${streak} Day Streak! 🔥`;
  };

  // Get intensity color
  const getIntensityColor = () => {
    switch (formData.intensity) {
      case "soft":
        return "#f87171";
      case "medium":
        return "#ef4444";
      case "passionate":
        return "#b91c1c";
      default:
        return "#ef4444";
    }
  };

  return (
    <>
      <div className="card">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginBottom: "1.5rem",
          }}
        >
          <div
            style={{
              padding: "0.75rem",
              background: "#fef2f2",
              borderRadius: "50%",
              marginRight: "1rem",
              border: `2px solid ${getIntensityColor()}`,
            }}
          >
            <FaHeart
              style={{ color: getIntensityColor(), fontSize: "1.5rem" }}
            />
          </div>
          <div style={{ flex: 1 }}>
            <h2
              style={{
                fontSize: "1.5rem",
                fontWeight: "bold",
                color: "#1f2937",
                marginBottom: "0.25rem",
              }}
            >
              Send a Kiss to {getOtherPartnerName()}
            </h2>
            <p style={{ color: "#6b7280", fontSize: "0.875rem" }}>
              Sending as{" "}
              <span style={{ fontWeight: "bold", color: "#ef4444" }}>
                {currentPartner?.name}
              </span>
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">
              Why are you sending this kiss?{" "}
              <span style={{ color: "#ef4444" }}>*</span>
            </label>
            <textarea
              value={formData.reason}
              onChange={(e) =>
                setFormData({ ...formData, reason: e.target.value })
              }
              placeholder={`I miss ${getOtherPartnerName()} because...`}
              className="form-control"
              rows="3"
              required
              disabled={loading}
              style={{
                borderColor: formData.reason ? getIntensityColor() : "#ddd",
                transition: "border-color 0.3s",
              }}
            />
            {formData.reason && (
              <div
                style={{
                  fontSize: "0.75rem",
                  color: "#6b7280",
                  marginTop: "0.25rem",
                }}
              >
                {formData.reason.length} characters
              </div>
            )}
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gap: "1rem",
              marginBottom: "1.5rem",
            }}
          >
            <div className="form-group">
              <label
                className="form-label"
                style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
              >
                <FaHeart style={{ color: getIntensityColor() }} />
                Intensity
              </label>
              <select
                value={formData.intensity}
                onChange={(e) =>
                  setFormData({ ...formData, intensity: e.target.value })
                }
                className="select-control"
                disabled={loading}
                style={{ borderColor: getIntensityColor() }}
              >
                <option value="soft">Soft 💋</option>
                <option value="medium">Medium 💋💋</option>
                <option value="passionate">Passionate 💋💋💋</option>
              </select>
            </div>

            <div className="form-group">
              <label
                className="form-label"
                style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
              >
                <FaSmile style={{ color: "#fbbf24" }} />
                Mood
              </label>
              <select
                value={formData.mood}
                onChange={(e) =>
                  setFormData({ ...formData, mood: e.target.value })
                }
                className="select-control"
                disabled={loading}
              >
                <option value="happy">Happy 😊</option>
                <option value="sad">Sad 😢</option>
                <option value="romantic">Romantic 😍</option>
                <option value="lonely">Lonely 🥺</option>
                <option value="excited">Excited 🤩</option>
                <option value="missful">Missful 💭</option>
              </select>
            </div>

            <div className="form-group">
              <label
                className="form-label"
                style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
              >
                <FaMapMarkerAlt style={{ color: "#3b82f6" }} />
                Location
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) =>
                  setFormData({ ...formData, location: e.target.value })
                }
                placeholder="Where are you?"
                className="form-control"
                disabled={loading}
              />
            </div>
          </div>

          {/* Attach Message Section */}
          <div
            className="card"
            style={{
              background: "#f9fafb",
              border: `1px dashed ${
                formData.attachedMessage ? "#8b5cf6" : "#d1d5db"
              }`,
              marginBottom: "1.5rem",
              opacity: loading ? 0.6 : 1,
              transition: "all 0.3s",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                cursor: loading ? "not-allowed" : "pointer",
              }}
              onClick={() => !loading && setShowMessageInput(!showMessageInput)}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                }}
              >
                <FaComment
                  style={{
                    color: formData.attachedMessage ? "#8b5cf6" : "#9ca3af",
                  }}
                />
                <div>
                  <div
                    style={{
                      fontWeight: "500",
                      color: formData.attachedMessage ? "#8b5cf6" : "#374151",
                    }}
                  >
                    {formData.attachedMessage
                      ? "Message Added"
                      : "Attach a personal message"}
                  </div>
                  <div style={{ fontSize: "0.875rem", color: "#6b7280" }}>
                    Add a special note with your kiss
                  </div>
                </div>
              </div>
              <div
                style={{
                  padding: "0.5rem",
                  background:
                    showMessageInput || formData.attachedMessage
                      ? "#8b5cf6"
                      : "#e5e7eb",
                  color: "white",
                  borderRadius: "6px",
                  fontSize: "0.875rem",
                }}
              >
                {showMessageInput || formData.attachedMessage
                  ? "✓ Added"
                  : "+ Add"}
              </div>
            </div>

            {(showMessageInput || formData.attachedMessage) && (
              <div style={{ marginTop: "1rem" }}>
                <div className="form-group">
                  <label className="form-label">
                    Message from{" "}
                    <span style={{ color: "#ef4444" }}>
                      {currentPartner?.name}
                    </span>
                  </label>
                  <textarea
                    value={formData.attachedMessage}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        attachedMessage: e.target.value,
                      })
                    }
                    placeholder={`Write a personal message to ${getOtherPartnerName()}...`}
                    className="form-control"
                    rows="2"
                    disabled={loading}
                    style={{
                      borderColor: formData.attachedMessage
                        ? "#8b5cf6"
                        : "#ddd",
                    }}
                  />
                  {formData.attachedMessage && (
                    <div
                      style={{
                        fontSize: "0.75rem",
                        color: "#6b7280",
                        marginTop: "0.25rem",
                      }}
                    >
                      {formData.attachedMessage.length} characters
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{
              width: "100%",
              padding: "0.75rem",
              marginTop: "1rem",
              fontSize: "1rem",
              fontWeight: "bold",
              background: `linear-gradient(135deg, ${getIntensityColor()}, #ec4899)`,
              opacity: loading ? 0.7 : 1,
            }}
            disabled={loading}
          >
            {loading ? (
              <>
                <div
                  className="small-spinner"
                  style={{ marginRight: "0.5rem" }}
                ></div>
                Sending Kiss...
              </>
            ) : (
              <>
                <FaPaperPlane style={{ marginRight: "0.5rem" }} />
                💋 Send Kiss as {currentPartner?.name}
              </>
            )}
          </button>
        </form>
      </div>

      <ConfirmationPopup
        isOpen={showPopup}
        onClose={() => setShowPopup(false)}
        type={popupType}
        data={popupData}
      />
    </>
  );
};

export default KissForm;
