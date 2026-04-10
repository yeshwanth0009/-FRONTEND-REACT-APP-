import { useState } from "react";
import { askAI } from "../services/aiService";

function AIChatPage() {
  const [message, setMessage] = useState("");
  const [history, setHistory] = useState([
    { type: "bot", text: "Ask me about the Indian Constitution." },
  ]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const text = message;
    setHistory((prev) => [...prev, { type: "user", text }]);
    setMessage("");
    setLoading(true);

    try {
      const res = await askAI(text);
      setHistory((prev) => [...prev, { type: "bot", text: res.data.reply }]);
    } catch {
      setHistory((prev) => [
        ...prev,
        { type: "bot", text: "AI service is unavailable right now." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "920px" }}>
      <div className="official-card">
        <h2 className="section-heading">AI Constitution Chat</h2>
        <p className="section-text">
          Ask real questions about Articles, Rights, Duties, governance, and constitutional meaning.
        </p>

        <div className="chat-box mt-4">
          {history.map((item, index) => (
            <div
              key={index}
              className={`chat-message ${item.type === "user" ? "user-message" : "bot-message"}`}
            >
              <strong>{item.type === "user" ? "You" : "AI"}:</strong> {item.text}
            </div>
          ))}
          {loading && <div className="chat-message bot-message"><strong>AI:</strong> Thinking...</div>}
        </div>

        <div className="chat-input-row mt-4">
          <input
            className="form-control chat-input"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Ask about the Constitution..."
          />
          <button className="btn chat-send-btn" onClick={sendMessage}>
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

export default AIChatPage;