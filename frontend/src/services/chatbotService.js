
import api from "./api";

const sendChatMessage = async (conversationId, message) => {
  const response = await api.post("/chatbot/chat", {
    conversationId,
    message,
  });

  return response.data;
};

const chatbotService = {
  sendChatMessage,
};

export default chatbotService;
