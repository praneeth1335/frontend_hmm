import api from "./api";

export const milestoneService = {
  createMilestone: async (milestoneData) => {
    const response = await api.post("/milestones", milestoneData);
    return response.data;
  },

  getMilestones: async () => {
    const response = await api.get("/milestones");
    return response.data;
  },

  checkAchievements: async () => {
    const response = await api.get("/milestones/check");
    return response.data;
  },

  markCelebrated: async (milestoneId) => {
    const response = await api.put(`/milestones/${milestoneId}/celebrate`);
    return response.data;
  },
};
