import api from "./api";

export const kissService = {
  addKiss: async (kissData) => {
    const response = await api.post("/kisses", kissData);
    return response.data;
  },

  getKisses: async () => {
    const response = await api.get("/kisses");
    return response.data;
  },

  getKissStats: async () => {
    try {
      const response = await api.get("/kisses/stats");
      return response.data;
    } catch (error) {
      // Return default stats if endpoint doesn't exist yet
      return {
        stats: {
          today: 0,
          total: 0,
          streak: 0,
        },
      };
    }
  },
};
