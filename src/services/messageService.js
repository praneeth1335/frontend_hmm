import api from "./api";

export const messageService = {
  sendMessage: async (messageData) => {
    const response = await api.post("/messages", messageData);
    return response.data;
  },

  getMessages: async () => {
    const response = await api.get("/messages");
    return response.data;
  },

  getUnreadCount: async () => {
    const response = await api.get("/messages/unread");
    return response.data;
  },
};
