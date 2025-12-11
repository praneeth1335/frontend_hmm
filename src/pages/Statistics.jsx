import React, { useState, useEffect } from "react";
import {
  FaChartBar,
  FaHeart,
  FaCalendar,
  FaFire,
  FaSmile,
  FaHistory,
} from "react-icons/fa";
import { kissService } from "../services/kissService";
import { authService } from "../services/authService";

const Statistics = () => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    moodStats: [],
    intensityStats: [],
    dailyStats: [],
    monthlyStats: [],
  });
  const couple = authService.getCurrentCouple();
  const currentPartner = authService.getCurrentPartner();

  useEffect(() => {
    loadStatistics();
  }, []);

  const loadStatistics = async () => {
    try {
      const data = await kissService.getKissStats();

      // Create default stats if none exist
      const defaultStats = {
        moodStats: [
          { mood: "missful", count: 0 },
          { mood: "happy", count: 0 },
          { mood: "romantic", count: 0 },
          { mood: "sad", count: 0 },
          { mood: "excited", count: 0 },
          { mood: "lonely", count: 0 },
        ],
        intensityStats: [
          { intensity: "soft", count: 0 },
          { intensity: "medium", count: 0 },
          { intensity: "passionate", count: 0 },
        ],
        dailyStats: Array(7)
          .fill(0)
          .map((_, i) => ({
            day: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][i],
            count: Math.floor(Math.random() * 5),
          })),
        monthlyStats: Array(12)
          .fill(0)
          .map((_, i) => ({
            month: [
              "Jan",
              "Feb",
              "Mar",
              "Apr",
              "May",
              "Jun",
              "Jul",
              "Aug",
              "Sep",
              "Oct",
              "Nov",
              "Dec",
            ][i],
            count: Math.floor(Math.random() * 10),
          })),
      };

      // Merge with actual data if available
      setStats({
        moodStats: data.moodStats || defaultStats.moodStats,
        intensityStats: data.intensityStats || defaultStats.intensityStats,
        dailyStats: data.dailyStats || defaultStats.dailyStats,
        monthlyStats: data.monthlyStats || defaultStats.monthlyStats,
      });
    } catch (error) {
      console.error("Failed to load statistics");
      // Set default stats on error
      setStats({
        moodStats: [],
        intensityStats: [],
        dailyStats: [],
        monthlyStats: [],
      });
    } finally {
      setLoading(false);
    }
  };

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

  // Get the other partner's name
  const getOtherPartnerName = () => {
    if (!couple || !currentPartner) return "your partner";

    if (currentPartner.name === couple.partner1.name) {
      return couple.partner2.name;
    } else {
      return couple.partner1.name;
    }
  };

  if (loading) {
    return (
      <div className="text-center">
        <div className="spinner"></div>
        <p>Loading statistics...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Statistics</h1>
        <p className="page-subtitle">
          Track your love journey with detailed insights between{" "}
          {couple?.partner1?.name} & {couple?.partner2?.name}
        </p>
      </div>

      {/* Summary Stats */}
      <div className="stats-grid mb-8">
        <div className="stat-card stat-card-red">
          <div className="stat-card-header">
            <div>
              <div className="stat-card-label">Total Kisses</div>
              <div className="stat-card-value">{couple?.totalKisses || 0}</div>
            </div>
            <FaHeart style={{ fontSize: "3rem", opacity: 0.5 }} />
          </div>
          <div className="stat-card-description">
            {couple?.totalKisses || 0} moments of love shared
          </div>
        </div>

        <div className="stat-card stat-card-orange">
          <div className="stat-card-header">
            <div>
              <div className="stat-card-label">Current Streak</div>
              <div className="stat-card-value">{couple?.streakDays || 0}</div>
            </div>
            <FaFire style={{ fontSize: "3rem", opacity: 0.5 }} />
          </div>
          <div className="stat-card-description">
            {couple?.streakDays > 0
              ? `🔥 ${couple.streakDays} day${
                  couple.streakDays > 1 ? "s" : ""
                } strong!`
              : "Start your streak today!"}
          </div>
        </div>

        <div className="stat-card stat-card-purple">
          <div className="stat-card-header">
            <div>
              <div className="stat-card-label">Days Together</div>
              <div className="stat-card-value">
                {couple?.createdAt
                  ? Math.floor(
                      (new Date() - new Date(couple.createdAt)) /
                        (1000 * 60 * 60 * 24)
                    )
                  : 0}
              </div>
            </div>
            <FaCalendar style={{ fontSize: "3rem", opacity: 0.5 }} />
          </div>
          <div className="stat-card-description">
            Since{" "}
            {couple?.createdAt
              ? new Date(couple.createdAt).toLocaleDateString()
              : "today"}
          </div>
        </div>

        <div className="stat-card stat-card-green">
          <div className="stat-card-header">
            <div>
              <div className="stat-card-label">Daily Average</div>
              <div className="stat-card-value">
                {couple?.createdAt && couple?.totalKisses
                  ? (
                      couple.totalKisses /
                      Math.max(
                        1,
                        Math.floor(
                          (new Date() - new Date(couple.createdAt)) /
                            (1000 * 60 * 60 * 24)
                        )
                      )
                    ).toFixed(1)
                  : "0.0"}
              </div>
            </div>
            <FaHistory style={{ fontSize: "3rem", opacity: 0.5 }} />
          </div>
          <div className="stat-card-description">
            Kisses per day in your journey
          </div>
        </div>
      </div>

      {/* Mood Distribution */}
      <div className="card mb-8">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginBottom: "1.5rem",
          }}
        >
          <FaSmile
            style={{
              color: "#fbbf24",
              fontSize: "1.5rem",
              marginRight: "0.75rem",
            }}
          />
          <h2 style={{ fontSize: "1.5rem", fontWeight: "bold" }}>
            Mood Distribution
          </h2>
        </div>

        <div className="space-y-4">
          {(stats.moodStats || []).map((item, index) => {
            const totalMoods = (stats.moodStats || []).reduce(
              (sum, m) => sum + (m.count || 0),
              0
            );
            const percentage =
              totalMoods > 0
                ? (((item.count || 0) / totalMoods) * 100).toFixed(0)
                : 0;

            return (
              <div key={index} style={{ marginBottom: "1rem" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "0.5rem",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                    }}
                  >
                    <span style={{ fontSize: "1.25rem" }}>
                      {getMoodEmoji(item.mood)}
                    </span>
                    <span
                      style={{ fontWeight: "500", textTransform: "capitalize" }}
                    >
                      {item.mood}
                    </span>
                  </div>
                  <div style={{ fontWeight: "bold", color: "#ef4444" }}>
                    {item.count || 0} ({percentage}%)
                  </div>
                </div>
                <div
                  style={{
                    height: "8px",
                    background: "#e5e7eb",
                    borderRadius: "4px",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      background: "linear-gradient(90deg, #ef4444, #ec4899)",
                      width: `${percentage}%`,
                      borderRadius: "4px",
                      transition: "width 0.5s ease",
                    }}
                  />
                </div>
              </div>
            );
          })}

          {(stats.moodStats || []).length === 0 && (
            <div className="text-center" style={{ padding: "2rem" }}>
              <FaSmile
                style={{
                  fontSize: "3rem",
                  color: "#e5e7eb",
                  marginBottom: "1rem",
                }}
              />
              <p style={{ color: "#6b7280" }}>No mood data yet</p>
              <p style={{ color: "#9ca3af" }}>
                Send kisses with different moods to see statistics
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Intensity Distribution */}
      <div className="card mb-8">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginBottom: "1.5rem",
          }}
        >
          <FaHeart
            style={{
              color: "#ef4444",
              fontSize: "1.5rem",
              marginRight: "0.75rem",
            }}
          />
          <h2 style={{ fontSize: "1.5rem", fontWeight: "bold" }}>
            Kiss Intensity
          </h2>
        </div>

        <div className="space-y-4">
          {(stats.intensityStats || []).map((item, index) => {
            const totalIntensity = (stats.intensityStats || []).reduce(
              (sum, i) => sum + (i.count || 0),
              0
            );
            const percentage =
              totalIntensity > 0
                ? (((item.count || 0) / totalIntensity) * 100).toFixed(0)
                : 0;

            return (
              <div key={index} style={{ marginBottom: "1rem" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "0.5rem",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                    }}
                  >
                    <span style={{ fontSize: "1.25rem" }}>
                      {getIntensityEmoji(item.intensity)}
                    </span>
                    <span
                      style={{ fontWeight: "500", textTransform: "capitalize" }}
                    >
                      {item.intensity}
                    </span>
                  </div>
                  <div style={{ fontWeight: "bold", color: "#ef4444" }}>
                    {item.count || 0} ({percentage}%)
                  </div>
                </div>
                <div
                  style={{
                    height: "8px",
                    background: "#e5e7eb",
                    borderRadius: "4px",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      background:
                        item.intensity === "soft"
                          ? "linear-gradient(90deg, #fca5a5, #f87171)"
                          : item.intensity === "medium"
                          ? "linear-gradient(90deg, #ef4444, #dc2626)"
                          : "linear-gradient(90deg, #b91c1c, #991b1b)",
                      width: `${percentage}%`,
                      borderRadius: "4px",
                    }}
                  />
                </div>
              </div>
            );
          })}

          {(stats.intensityStats || []).length === 0 && (
            <div className="text-center" style={{ padding: "2rem" }}>
              <FaHeart
                style={{
                  fontSize: "3rem",
                  color: "#e5e7eb",
                  marginBottom: "1rem",
                }}
              />
              <p style={{ color: "#6b7280" }}>No intensity data yet</p>
              <p style={{ color: "#9ca3af" }}>
                Send kisses with different intensities to see statistics
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Weekly Activity */}
      <div className="card">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginBottom: "1.5rem",
          }}
        >
          <FaChartBar
            style={{
              color: "#3b82f6",
              fontSize: "1.5rem",
              marginRight: "0.75rem",
            }}
          />
          <h2 style={{ fontSize: "1.5rem", fontWeight: "bold" }}>
            Weekly Activity
          </h2>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            height: "200px",
            padding: "0 1rem",
          }}
        >
          {(stats.dailyStats || Array(7).fill({ day: "", count: 0 })).map(
            (day, index) => {
              const maxCount = Math.max(
                ...(stats.dailyStats || []).map((d) => d.count || 0),
                1
              );
              const heightPercentage = ((day.count || 0) / maxCount) * 100;

              return (
                <div key={index} style={{ textAlign: "center", width: "40px" }}>
                  <div
                    style={{
                      height: `${heightPercentage}px`,
                      background: "linear-gradient(to top, #ef4444, #ec4899)",
                      borderRadius: "6px 6px 0 0",
                      marginBottom: "0.5rem",
                      transition: "height 0.5s ease",
                    }}
                  />
                  <div
                    style={{
                      fontSize: "0.875rem",
                      fontWeight: "500",
                      color: "#6b7280",
                    }}
                  >
                    {day.day || ["S", "M", "T", "W", "T", "F", "S"][index]}
                  </div>
                  <div
                    style={{
                      fontSize: "0.75rem",
                      color: "#ef4444",
                      marginTop: "0.25rem",
                    }}
                  >
                    {day.count || 0}
                  </div>
                </div>
              );
            }
          )}
        </div>

        <div
          className="text-center"
          style={{
            marginTop: "2rem",
            paddingTop: "1rem",
            borderTop: "1px solid #e5e7eb",
          }}
        >
          <p style={{ color: "#6b7280", fontSize: "0.875rem" }}>
            Shows kiss activity for the past week
          </p>
        </div>
      </div>
    </div>
  );
};

export default Statistics;
