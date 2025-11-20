// import React, { useState } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import "../styles/ChatPage.css";

// export default function ChatPage() {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const therapistName = location.state?.therapistName || "AI Therapist";

//   const [messages, setMessages] = useState([
//     { sender: "bot", text: `Hi! I'm ${therapistName}. How can I help you today?` },
//   ]);
//   const [input, setInput] = useState("");

//   const handleSend = async () => {
//     if (!input.trim()) return;

//     const newMessages = [...messages, { sender: "user", text: input }];
//     setMessages(newMessages);
//     setInput("");

//     try {
//       const response = await fetch("http://localhost:8000/api/chat/", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ message: input }),
//       });

//       const data = await response.json();
//       setMessages((prev) => [...prev, { sender: "bot", text: data.reply }]);
//     } catch (err) {
//       setMessages((prev) => [...prev, { sender: "bot", text: "Something went wrong." }]);
//     }
//   };

//   return (
//     <div className="chat-page">
//       <header>
//         <button onClick={() => navigate(-1)}>← Back</button>
//         <h2>{therapistName}</h2>
//       </header>

//       <div className="chat-messages">
//         {messages.map((msg, idx) => (
//           <div key={idx} className={msg.sender === "bot" ? "bot-msg" : "user-msg"}>
//             {msg.text}
//           </div>
//         ))}
//       </div>

//       <div className="chat-input">
//         <input
//           type="text"
//           value={input}
//           onChange={(e) => setInput(e.target.value)}
//           onKeyDown={(e) => e.key === "Enter" && handleSend()}
//           placeholder="Type your message..."
//         />
//         <button onClick={handleSend}>Send</button>
//       </div>
//     </div>
//   );
// }
// import React, { useState } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import "../styles/ChatPage.css";

// export default function ChatPage() {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const therapistName = location.state?.therapistName || "AI Therapist";

//   const [messages, setMessages] = useState([
//     { sender: "bot", text: `Hi! I'm ${therapistName}. How can I help you today?` },
//   ]);
//   const [input, setInput] = useState("");

//   // Map therapist name to backend avatar key
//   const mapTherapistToAvatar = (name) => {
//     switch (name) {
//       case "Dr. Luxe":
//         return "dr_baddie";
//       case "Coach Zen":
//         return "coach_zen";
//       case "Empath Ella":
//         return "empath_ella";
//       default:
//         return "dr_baddie";
//     }
//   };

//   const handleSend = async () => {
//     if (!input.trim()) return;

//     const newMessages = [...messages, { sender: "user", text: input }];
//     setMessages(newMessages);
//     setInput("");

//     try {
//       const response = await fetch("http://localhost:8000/api/chat/", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           message: input,
//           avatar: mapTherapistToAvatar(therapistName), // Pass avatar to backend
//         }),
//       });

//       const data = await response.json();
//       setMessages((prev) => [...prev, { sender: "bot", text: data.response }]);
//     } catch (err) {
//       setMessages((prev) => [...prev, { sender: "bot", text: "Something went wrong." }]);
//     }
//   };

//   return (
//     <div className="chat-page">
//       <header>
//         <button onClick={() => navigate(-1)}>← Back</button>
//         <h2>{therapistName}</h2>
//       </header>

//       <div className="chat-messages">
//         {messages.map((msg, idx) => (
//           <div key={idx} className={msg.sender === "bot" ? "bot-msg" : "user-msg"}>
//             {msg.text}
//           </div>
//         ))}
//       </div>

//       <div className="chat-input">
//         <input
//           type="text"
//           value={input}
//           onChange={(e) => setInput(e.target.value)}
//           onKeyDown={(e) => e.key === "Enter" && handleSend()}
//           placeholder="Type your message..."
//         />
//         <button onClick={handleSend}>Send</button>
//       </div>
//     </div>
//   );
// }
import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient"; // ✅ make sure this is set up
import "../styles/ChatPage.css";

export default function ChatPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const therapistName = location.state?.therapistName || "AI Therapist";

  const [user, setUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  // Map therapist name to backend avatar key
  const mapTherapistToAvatar = (name) => {
    switch (name) {
      case "Dr. Luxe":
        return "dr_baddie";
      case "Coach Zen":
        return "coach_zen";
      case "Empath Ella":
        return "empath_ella";
      default:
        return "dr_baddie";
    }
  };

  // ✅ Load user and chat history
  useEffect(() => {
    const getSessionAndChats = async () => {
      const { data } = await supabase.auth.getSession();
      setUser(data.session?.user || null);

      if (data.session?.user) {
        const { data: chats } = await supabase
          .from("chat_messages")
          .select("*")
          .eq("user_id", data.session.user.id)
          .eq("therapist", therapistName)
          .order("created_at", { ascending: true });

        if (chats) setMessages(chats.map((c) => ({ sender: c.sender, text: c.message })));
      }
    };

    getSessionAndChats();
  }, [therapistName]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const newMsg = { sender: "user", text: input };
    setMessages((prev) => [...prev, newMsg]);
    setInput("");

    // Save user message in Supabase
    if (user) {
      await supabase.from("chat_messages").insert({
        user_id: user.id,
        therapist: therapistName,
        sender: "user",
        message: input,
      });
    }

    try {
      const token = (await supabase.auth.getSession()).data.session?.access_token;

      const response = await fetch("http://localhost:8000/api/chat/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          message: input,
          avatar: mapTherapistToAvatar(therapistName),
        }),
      });

      const data = await response.json();

      const botReply = { sender: "bot", text: data.response };
      setMessages((prev) => [...prev, botReply]);

      // Save bot reply in Supabase
      if (user) {
        await supabase.from("chat_messages").insert({
          user_id: user.id,
          therapist: therapistName,
          sender: "bot",
          message: data.response,
        });
      }
    } catch (err) {
      setMessages((prev) => [...prev, { sender: "bot", text: "Something went wrong." }]);
    }
  };

  return (
    <div className="chat-page">
      <header>
        <button onClick={() => navigate(-1)}>← Back</button>
        <h2>{therapistName}</h2>
      </header>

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
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Type your message..."
        />
        <button onClick={handleSend}>Send</button>
      </div>
    </div>
  );
}
