import React, { useState, useEffect } from "react";
import {
  FaHeart,
  FaFire,
  FaCalendar,
  FaHistory,
  FaUserFriends,
  FaSmile,
  FaSync,
  FaClock,
} from "react-icons/fa";
import KissForm from "../components/KissForm";
import RecentKisses from "../components/RecentKisses";
import { kissService } from "../services/kissService";
import { authService } from "../services/authService";

const Dashboard = () => {
  const couple = authService.getCurrentCouple();
  const currentPartner = authService.getCurrentPartner();
  const [kisses, setKisses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [stats, setStats] = useState({
    today: 0,
    thisWeek: 0,
    thisMonth: 0,
    total: 0,
    streak: 0,
  });

  useEffect(() => {
    loadData();
    // Auto-refresh every 30 seconds
    const interval = setInterval(loadData, 30000);
    return () => clearInterval(interval);
  }, []);

  const loadData = async () => {
    try {
      const [kissesData, statsData] = await Promise.all([
        kissService.getKisses(),
        kissService.getKissStats(),
      ]);

      setKisses(kissesData.kisses || []);

      // Calculate stats from kisses
      const today = new Date().toDateString();
      const todayKisses = (kissesData.kisses || []).filter(
        (kiss) => new Date(kiss.createdAt).toDateString() === today
      ).length;

      // Get this week's kisses
      const now = new Date();
      const startOfWeek = new Date(now.setDate(now.getDate() - now.getDay()));
      const weekKisses = (kissesData.kisses || []).filter(
        (kiss) => new Date(kiss.createdAt) >= startOfWeek
      ).length;

      // Get this month's kisses
      const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
      const monthKisses = (kissesData.kisses || []).filter(
        (kiss) => new Date(kiss.createdAt) >= startOfMonth
      ).length;

      // Calculate current streak based on consecutive days with kisses
      const streakDays = calculateCurrentStreak(kissesData.kisses || []);

      setStats({
        today: todayKisses,
        thisWeek: weekKisses,
        thisMonth: monthKisses,
        total: couple?.totalKisses || 0,
        streak: streakDays,
      });

      // Update couple with latest stats
      if (couple && statsData?.stats) {
        const updatedCouple = {
          ...couple,
          kissCounter: statsData.stats.total || couple.kissCounter,
          totalKisses: statsData.stats.total || couple.totalKisses,
          streakDays: streakDays,
        };

        localStorage.setItem("couple", JSON.stringify(updatedCouple));
      }
    } catch (error) {
      console.error("Failed to load data");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Calculate current streak based on consecutive days with kisses
  const calculateCurrentStreak = (kissesList) => {
    if (!kissesList || kissesList.length === 0) return 0;

    // Get unique days with kisses
    const daysWithKisses = new Set();
    kissesList.forEach((kiss) => {
      const date = new Date(kiss.createdAt);
      const dayKey = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
      daysWithKisses.add(dayKey);
    });

    // Sort days in descending order
    const sortedDays = Array.from(daysWithKisses).sort().reverse();

    // Calculate consecutive days
    let streak = 0;
    const today = new Date();
    const todayKey = `${today.getFullYear()}-${today.getMonth()}-${today.getDate()}`;
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayKey = `${yesterday.getFullYear()}-${yesterday.getMonth()}-${yesterday.getDate()}`;

    // Check if today has a kiss
    if (sortedDays[0] === todayKey) {
      streak = 1;

      // Check consecutive days backwards
      let currentDate = new Date(today);
      for (let i = 1; i < sortedDays.length; i++) {
        currentDate.setDate(currentDate.getDate() - 1);
        const expectedDayKey = `${currentDate.getFullYear()}-${currentDate.getMonth()}-${currentDate.getDate()}`;

        if (sortedDays[i] === expectedDayKey) {
          streak++;
        } else {
          break;
        }
      }
    } else if (sortedDays[0] === yesterdayKey) {
      // Yesterday has kiss but not today - streak is 1 (for yesterday)
      streak = 1;
    }

    return streak;
  };

  const handleKissAdded = () => {
    setRefreshing(true);
    loadData();
  };

  const handleRefresh = () => {
    setRefreshing(true);
    loadData();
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

  // Get kisses by current partner
  const getKissesByCurrentPartner = () => {
    if (!couple || !currentPartner || !kisses.length) return 0;
    return kisses.filter((kiss) => kiss.sender?.email === currentPartner.email)
      .length;
  };

  // Get kisses by other partner
  const getKissesByOtherPartner = () => {
    if (!couple || !currentPartner || !kisses.length) return 0;
    const otherEmail =
      currentPartner.email === couple.partner1.email
        ? couple.partner2.email
        : couple.partner1.email;
    return kisses.filter((kiss) => kiss.sender?.email === otherEmail).length;
  };

  // Calculate days since account creation
  const getDaysTogether = () => {
    if (!couple?.createdAt) return 0;
    const created = new Date(couple.createdAt);
    const now = new Date();
    const diffTime = Math.abs(now - created);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  // Format streak message
  const getStreakMessage = (streak) => {
    if (streak === 0) return "Start your streak today!";
    if (streak === 1) return "🔥 1 day streak! Send a kiss tomorrow!";
    if (streak === 7) return "🎉 One week streak! Amazing!";
    if (streak === 30) return "🏆 One month streak! Incredible!";
    return `🔥 ${streak} consecutive days! Keep going!`;
  };

  if (loading) {
    return (
      <div className="text-center" style={{ padding: "3rem" }}>
        <div className="spinner"></div>
        <p style={{ marginTop: "1rem", color: "#6b7280" }}>
          Loading your love journey...
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Header with Refresh Button */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: "2rem",
        }}
      >
        <div style={{ flex: 1 }}>
          <div className="active-partner">
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "1rem",
                marginBottom: "0.5rem",
              }}
            >
              <div
                style={{
                  width: "50px",
                  height: "50px",
                  background: "linear-gradient(135deg, #ef4444, #ec4899)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "white",
                  fontSize: "1.5rem",
                  fontWeight: "bold",
                }}
              >
                {currentPartner?.name?.charAt(0) || "Y"}
              </div>
              <div style={{ flex: 1 }}>
                <h1 className="page-title" style={{ marginBottom: "0.25rem" }}>
                  Hello, {currentPartner?.name}! 💖
                </h1>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                  }}
                >
                  <FaUserFriends
                    style={{ color: "#6b7280", fontSize: "0.875rem" }}
                  />
                  <span style={{ color: "#6b7280", fontSize: "1rem" }}>
                    {couple?.partner1?.name} ❤️ {couple?.partner2?.name}
                  </span>
                </div>
              </div>
            </div>
            <p className="page-subtitle" style={{ marginTop: "0.5rem" }}>
              Missing {getOtherPartnerName()}? Send them a kiss and keep your
              love story growing!
            </p>
          </div>
        </div>

        <button
          onClick={handleRefresh}
          className="btn"
          style={{
            background: "#f3f4f6",
            color: "#6b7280",
            padding: "0.5rem 1rem",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            alignSelf: "flex-start",
          }}
          disabled={refreshing}
        >
          <FaSync className={refreshing ? "spin" : ""} />
          {refreshing ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card stat-card-red">
          <div className="stat-card-header">
            <div>
              <div className="stat-card-label">Today's Kisses</div>
              <div className="stat-card-value">{stats.today}</div>
            </div>
            <FaHeart style={{ fontSize: "3rem", opacity: 0.5 }} />
          </div>
          <div className="stat-card-description">
            Love shared today between you both 💕
          </div>
        </div>

        <div className="stat-card stat-card-orange">
          <div className="stat-card-header">
            <div>
              <div className="stat-card-label">Current Streak</div>
              <div className="stat-card-value">{stats.streak}</div>
            </div>
            <FaFire style={{ fontSize: "3rem", opacity: 0.5 }} />
          </div>
          <div className="stat-card-description">
            {getStreakMessage(stats.streak)}
          </div>
        </div>

        <div className="stat-card stat-card-purple">
          <div className="stat-card-header">
            <div>
              <div className="stat-card-label">Total Kisses</div>
              <div className="stat-card-value">{stats.total}</div>
            </div>
            <FaHistory style={{ fontSize: "3rem", opacity: 0.5 }} />
          </div>
          <div className="stat-card-description">
            {stats.total} moments of love in your journey! 💖
          </div>
        </div>

        <div className="stat-card stat-card-green">
          <div className="stat-card-header">
            <div>
              <div className="stat-card-label">Your Kisses</div>
              <div className="stat-card-value">
                {getKissesByCurrentPartner()}
              </div>
            </div>
            <FaSmile style={{ fontSize: "3rem", opacity: 0.5 }} />
          </div>
          <div className="stat-card-description">
            Kisses sent by {currentPartner?.name || "you"}
          </div>
        </div>
      </div>

      {/* Streak Information */}
      {stats.streak > 0 && (
        <div
          className="card mb-8"
          style={{
            background: "linear-gradient(135deg, #fff7ed, #fefce8)",
            borderLeft: "4px solid #f97316",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "1rem",
              marginBottom: "1rem",
            }}
          >
            <FaFire style={{ color: "#f97316", fontSize: "1.5rem" }} />
            <h3
              style={{
                fontSize: "1.25rem",
                fontWeight: "bold",
                color: "#1f2937",
              }}
            >
              Streak Progress
            </h3>
          </div>

          <div style={{ marginBottom: "1rem" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "0.5rem",
              }}
            >
              <span style={{ fontSize: "0.875rem", color: "#6b7280" }}>
                {stats.streak} consecutive days
              </span>
              <span
                style={{
                  fontSize: "0.875rem",
                  fontWeight: "bold",
                  color: "#f97316",
                }}
              >
                {Math.min(stats.streak, 7)}/7 days this week
              </span>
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
                  background: "linear-gradient(90deg, #f97316, #fbbf24)",
                  width: `${Math.min((stats.streak / 7) * 100, 100)}%`,
                  borderRadius: "4px",
                  transition: "width 0.5s ease",
                }}
              />
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              fontSize: "0.875rem",
              color: "#6b7280",
            }}
          >
            <FaClock style={{ fontSize: "0.75rem" }} />
            <span>
              {stats.streak >= 7
                ? "🎉 Perfect week! Maintain your streak!"
                : `Send a kiss today to reach ${stats.streak + 1} days!`}
            </span>
          </div>
        </div>
      )}

      {/* Couple Stats */}
      <div className="card mb-8">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "1.5rem",
          }}
        >
          <h3
            style={{
              fontSize: "1.25rem",
              fontWeight: "bold",
              color: "#1f2937",
            }}
          >
            Your Love Balance
          </h3>
          <div
            style={{
              fontSize: "0.875rem",
              color: "#6b7280",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            <FaHeart style={{ color: "#ef4444" }} />
            <span>
              Last updated:{" "}
              {new Date().toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: "1.5rem",
          }}
        >
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                fontSize: "2rem",
                fontWeight: "bold",
                color: "#ef4444",
                marginBottom: "0.5rem",
              }}
            >
              {getKissesByCurrentPartner()}
            </div>
            <div style={{ fontSize: "0.875rem", color: "#6b7280" }}>
              Sent by {currentPartner?.name}
            </div>
          </div>

          <div style={{ textAlign: "center" }}>
            <div
              style={{
                fontSize: "2rem",
                fontWeight: "bold",
                color: "#3b82f6",
                marginBottom: "0.5rem",
              }}
            >
              {getKissesByOtherPartner()}
            </div>
            <div style={{ fontSize: "0.875rem", color: "#6b7280" }}>
              Sent by {getOtherPartnerName()}
            </div>
          </div>

          <div style={{ textAlign: "center" }}>
            <div
              style={{
                fontSize: "2rem",
                fontWeight: "bold",
                color: "#10b981",
                marginBottom: "0.5rem",
              }}
            >
              {getDaysTogether()}
            </div>
            <div style={{ fontSize: "0.875rem", color: "#6b7280" }}>
              Days together
            </div>
          </div>
        </div>

        {/* Progress bar for couple balance */}
        <div style={{ marginTop: "1.5rem" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "0.5rem",
            }}
          >
            <span
              style={{
                fontSize: "0.875rem",
                fontWeight: "500",
                color: "#ef4444",
              }}
            >
              {currentPartner?.name}: {getKissesByCurrentPartner()}
            </span>
            <span
              style={{
                fontSize: "0.875rem",
                fontWeight: "500",
                color: "#3b82f6",
              }}
            >
              {getOtherPartnerName()}: {getKissesByOtherPartner()}
            </span>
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
                background: "linear-gradient(90deg, #ef4444 50%, #3b82f6 50%)",
                width: "100%",
                display: "flex",
              }}
            >
              <div
                style={{
                  flex: getKissesByCurrentPartner() || 1,
                  background: "#ef4444",
                }}
              ></div>
              <div
                style={{
                  flex: getKissesByOtherPartner() || 1,
                  background: "#3b82f6",
                }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Kiss Form */}
      <div style={{ position: "relative", marginBottom: "2rem" }}>
        {/* <div
          style={{
            position: "absolute",
            top: "-15px",
            left: "50%",
            transform: "translateX(-50%)",
            background: "white",
            padding: "0.5rem 1.5rem",
            borderRadius: "999px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            fontWeight: "bold",
            color: "#ef4444",
            zIndex: 10,
          }}
        >
          <FaHeart />
          Send a Kiss to {getOtherPartnerName()}
        </div> */}
        <KissForm onKissAdded={handleKissAdded} />
      </div>

      {/* Recent Kisses */}
      <RecentKisses kisses={kisses} />

      {/* Auto-refresh indicator */}
      {refreshing && (
        <div
          style={{
            position: "fixed",
            bottom: "20px",
            right: "20px",
            background: "white",
            padding: "0.75rem 1rem",
            borderRadius: "8px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            fontSize: "0.875rem",
            color: "#6b7280",
            zIndex: 100,
            animation: "slideInUp 0.3s ease-out",
          }}
        >
          <FaSync className="spin" />
          Updating your love data...
        </div>
      )}
    </div>
  );
};

export default Dashboard;
