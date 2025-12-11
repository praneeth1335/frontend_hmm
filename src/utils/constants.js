export const API_URL =
  process.env.REACT_APP_API_URL || "http://localhost:5000/api";
export const APP_NAME = process.env.REACT_APP_APP_NAME || "Kiss Counter";

export const MOOD_OPTIONS = [
  { value: "happy", label: "Happy 😊", emoji: "😊" },
  { value: "sad", label: "Sad 😢", emoji: "😢" },
  { value: "romantic", label: "Romantic 😍", emoji: "😍" },
  { value: "lonely", label: "Lonely 🥺", emoji: "🥺" },
  { value: "excited", label: "Excited 🤩", emoji: "🤩" },
  { value: "missful", label: "Missful 💭", emoji: "💭" },
];

export const INTENSITY_OPTIONS = [
  { value: "soft", label: "Soft 💋", emoji: "💋" },
  { value: "medium", label: "Medium 💋💋", emoji: "💋💋" },
  { value: "passionate", label: "Passionate 💋💋💋", emoji: "💋💋💋" },
];

export const MESSAGE_TYPES = {
  TEXT: "text",
  LOVE: "love",
  MISS: "miss",
  KISS: "kiss",
};
