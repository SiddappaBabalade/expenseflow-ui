import { useState, useRef, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import { askAssistant } from "../../services/aiService";
import "./AIAssistant.css";

export default function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "👋 Welcome to ExpenseFlow AI! I'm here to help you with expenses, receipts, approvals, reimbursements and company policies."
    }
  ]);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  const send = async (customMessage = null) => {
    const text = customMessage || message;

    if (!text.trim()) return;

    setMessages((prev) => [
      ...prev,
      { sender: "user", text }
    ]);

    setMessage("");
    setLoading(true);

    try {
      const reply = await askAssistant(text);

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: reply,
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text:
            err.response?.data?.message ||
            err.message ||
            "Sorry, something went wrong.",
        },
      ]);
    }

    setLoading(false);
  };

  return (
  <div className="ai-assistant">

    {/* Floating Button */}
    {/* <button className="ai-toggle" onClick={() => setOpen(true)}>
      🤖
    </button> */}
    <button className="ai-query-btn" onClick={() => setOpen(true)}>
  <span className="ai-orb">
    <span className="plus-icon">+</span>
  </span>

  <span className="ai-query-text">Ask query</span>
</button>

    {/* Popup Modal */}
    {open && (
      <div className="ai-overlay" onClick={() => setOpen(false)}>

        <div
          className="ai-modal"
          onClick={(e) => e.stopPropagation()}
        >

          {/* Header */}
          <div className="ai-header">

            <div className="ai-avatar">🤖</div>

            <div className="ai-title">
              <h3>ExpenseFlow AI</h3>
              <p>Your Smart Expense Assistant</p>
            </div>

            <button
              className="ai-close"
              onClick={() => setOpen(false)}
            >
              ✕
            </button>

          </div>

          {/* Messages */}
          <div className="ai-messages">

            <div className="quick-actions">
              <button onClick={() => send("How do I create an expense?")}>
                💳 Create Expense
              </button>

              <button onClick={() => send("How do I scan a receipt?")}>
                📄 Scan Receipt
              </button>

              <button onClick={() => send("Explain the approval process.")}>
                ✅ Approvals
              </button>
            </div>

            {messages.map((msg, index) => (
              <div
                key={index}
                className={`ai-message ${msg.sender === "user" ? "user" : "bot"}`}
              >
                <ReactMarkdown>{msg.text}</ReactMarkdown>
              </div>
            ))}

            {loading && (
              <div className="ai-typing">
                <span></span>
                <span></span>
                <span></span>
              </div>
            )}

            <div ref={messagesEndRef}></div>

          </div>

          {/* Input */}
          <div className="ai-input">

            <div className="ai-input-box">

              <input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ask anything about ExpenseFlow..."
                onKeyDown={(e) => e.key === "Enter" && send()}
              />

              <button
                className="ai-send"
                onClick={() => send()}
                disabled={loading}
              >
                ➜
              </button>

            </div>

          </div>

        </div>

      </div>
    )}

  </div>
);
}