import React, { useState } from "react";
import "../styles/Chatbot.css";

export default function Chatbot({ therapistName, onClose }) {
  const [messages, setMessages] = useState([
    { sender: "bot", text: `Hi! I'm ${therapistName}. How can I help you today?` },
  ]);
  const [input, setInput] = useState("");

  const handleSend = async () => {
    if (!input.trim()) return;

    const newMessages = [...messages, { sender: "user", text: input }];
    setMessages(newMessages);
    setInput("");

    // Call OpenAI API
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      });

      const data = await response.json();
      setMessages((prev) => [...prev, { sender: "bot", text: data.reply }]);
    } catch (err) {
      setMessages((prev) => [...prev, { sender: "bot", text: "Sorry, something went wrong." }]);
    }
  };

  return (
    <div className="chatbot-overlay">
      <div className="chatbot-container">
        <button className="close-btn" onClick={onClose}>✖</button>
        <h2>{therapistName}</h2>
        <div className="chat-messages">
          {messages.map((msg, idx) => (
            <div key={idx} className={msg.sender === "bot" ? "bot-msg" : "user-msg"}>
              {msg.text}
            </div>
          ))}
        </div>
        <div className="chat-input">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
          />
          <button onClick={handleSend}>Send</button>
        </div>
      </div>
    </div>
  );
}
