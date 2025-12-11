import api from "./api";

export const authService = {
  register: async (coupleData) => {
    const response = await api.post("/auth/register", coupleData);
    if (response.data.token) {
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("couple", JSON.stringify(response.data.couple));
    }
    return response.data;
  },

  login: async (credentials) => {
    const response = await api.post("/auth/login", credentials);
    if (response.data.token) {
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("couple", JSON.stringify(response.data.couple));
    }
    return response.data;
  },

  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("couple");
  },

  getCurrentCouple: () => {
    const couple = localStorage.getItem("couple");
    return couple ? JSON.parse(couple) : null;
  },

  getCurrentPartner: () => {
    const couple = localStorage.getItem("couple");
    if (!couple) return null;
    const parsed = JSON.parse(couple);
    return parsed.currentPartner;
  },

  // Keep this for backward compatibility (but updated)
  getCurrentUser: () => {
    const couple = localStorage.getItem("couple");
    if (!couple) return null;
    const parsed = JSON.parse(couple);
    // Return the current partner as "user" for backward compatibility
    return {
      ...parsed.currentPartner,
      kissCounter: parsed.kissCounter,
      totalKisses: parsed.totalKisses,
      streakDays: parsed.streakDays,
    };
  },

  getToken: () => {
    return localStorage.getItem("token");
  },
};
