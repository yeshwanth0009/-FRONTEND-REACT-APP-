import API from "./api";

export const askAI = (message) =>
  API.post("/ai/chat", { message });