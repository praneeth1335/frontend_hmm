import { format } from "date-fns";

export const formatDate = (date, formatStr = "PPpp") => {
  try {
    return format(new Date(date), formatStr);
  } catch (error) {
    return "Invalid date";
  }
};

export const getInitials = (name) => {
  if (!name) return "U";
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
};

export const getMoodEmoji = (mood) => {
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

export const getIntensityEmoji = (intensity) => {
  const emojis = {
    soft: "💋",
    medium: "💋💋",
    passionate: "💋💋💋",
  };
  return emojis[intensity] || "💋";
};

export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};
