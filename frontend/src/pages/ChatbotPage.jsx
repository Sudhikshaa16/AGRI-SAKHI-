// import React, { useState } from "react";
// import ChatMessage from "../components/ChatMessage";
// import VoiceRecorder from "../components/VoiceRecorder";
// import axios from "axios";

// const ChatbotPage = () => {

//   const [messages, setMessages] = useState([]);
//   const [text, setText] = useState("");

//   const sendMessage = async () => {

//     if (!text) return;

//     const newMessages = [...messages, { sender: "user", text }];
//     setMessages(newMessages);

//     const res = await axios.post(
//       "http://localhost:8000/chatbot/chat",
//       { message: text, user_id: "farmer1" }
//     );

//     setMessages([
//       ...newMessages,
//       { sender: "bot", text: res.data.response }
//     ]);

//     setText("");
//   };

//   return (

//     <div className="p-6 flex flex-col h-screen">

//       <h1 className="text-xl font-bold mb-4">
//         Agri Chatbot
//       </h1>

//       <div className="flex-1 overflow-y-auto">

//         {messages.map((msg, i) => (
//           <ChatMessage
//             key={i}
//             sender={msg.sender}
//             text={msg.text}
//           />
//         ))}

//       </div>

//       <div className="flex gap-2 mt-4">

//         <input
//           className="border p-2 flex-1"
//           value={text}
//           onChange={(e) => setText(e.target.value)}
//         />

//         <VoiceRecorder setText={setText} />

//         <button
//           onClick={sendMessage}
//           className="bg-green-600 text-white px-4 py-2 rounded"
//         >
//           Send
//         </button>

//       </div>

//     </div>
//   );
// };

// export default ChatbotPage;



// import React, { useRef, useEffect } from "react";
// import ChatMessage from "../components/ChatMessage";
// import VoiceRecorder from "../components/VoiceRecorder";
// import { useChat } from "../hooks/useChat";

// const ChatbotPage = () => {
//   const { messages, send, loading } = useChat();
//   const [text, setTextState] = React.useState("");
//   const bottomRef = useRef(null);

//   useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

//   const handleSend = () => {
//     if (!text.trim()) return;
//     send(text);
//     setTextState("");
//   };

//   return (
//     <div className="page-wrapper" style={{ display: "flex", flexDirection: "column", height: "calc(100vh - 64px)", padding: 28 }}>
//       <div className="section-header">
//         <div>
//           <h1 className="section-title">AI Chatbot</h1>
//           <p className="section-sub">Ask anything in Tamil, Hindi, or English</p>
//         </div>
//         <span style={{ fontSize: 12, background: "#f4faf0", color: "var(--leaf)", padding: "6px 14px", borderRadius: 20, border: "1px solid rgba(74,124,63,0.2)", fontWeight: 500 }}>
//           🎙 Voice enabled
//         </span>
//       </div>

//       <div style={{
//         background: "white", borderRadius: "var(--card-radius)",
//         border: "1px solid rgba(0,0,0,0.06)", boxShadow: "var(--shadow-sm)",
//         display: "flex", flexDirection: "column", flex: 1, overflow: "hidden",
//       }}>
//         {/* Chat header */}
//         <div style={{
//           background: "linear-gradient(135deg, var(--moss), var(--leaf))",
//           padding: "16px 20px", display: "flex", alignItems: "center", gap: 12,
//         }}>
//           <div style={{ width: 38, height: 38, borderRadius: "50%", background: "var(--lime)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🌿</div>
//           <div style={{ flex: 1 }}>
//             <div style={{ color: "white", fontSize: 15, fontWeight: 600 }}>Agri-Sakhi Assistant</div>
//             <div style={{ color: "rgba(255,255,255,0.65)", fontSize: 12 }}>Powered by AI · Tamil, Hindi, English</div>
//           </div>
//           <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--lime)" }}>
//             <span style={{ width: 8, height: 8, background: "var(--lime)", borderRadius: "50%", display: "inline-block" }} />
//             Online
//           </div>
//         </div>

//         {/* Messages */}
//         <div style={{
//           flex: 1, overflowY: "auto", padding: 20,
//           display: "flex", flexDirection: "column", gap: 14, background: "var(--cream)",
//         }}>
//           {messages.map((msg, i) => <ChatMessage key={i} {...msg} />)}
//           {loading && (
//             <div style={{ alignSelf: "flex-start", display: "flex", gap: 10, alignItems: "flex-end" }}>
//               <div style={{ width: 32, height: 32, borderRadius: "50%", background: "var(--leaf)", display: "flex", alignItems: "center", justifyContent: "center" }}>🌿</div>
//               <div style={{ padding: "12px 16px", borderRadius: 18, borderBottomLeftRadius: 4, background: "white", boxShadow: "0 2px 10px rgba(0,0,0,0.08)" }}>
//                 <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
//                   {[0, 1, 2].map(i => (
//                     <div key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--leaf)", animation: `bounce 1s ${i * 0.2}s infinite` }} />
//                   ))}
//                 </div>
//               </div>
//             </div>
//           )}
//           <div ref={bottomRef} />
//         </div>

//         {/* Input */}
//         <div style={{
//           padding: "16px 20px", background: "white",
//           borderTop: "1px solid var(--parchment)", display: "flex", gap: 10, alignItems: "center",
//         }}>
//           <VoiceRecorder setText={setTextState} />
//           <input
//             value={text}
//             onChange={(e) => setTextState(e.target.value)}
//             onKeyDown={(e) => e.key === "Enter" && handleSend()}
//             placeholder="Type your question or use voice…"
//             style={{
//               flex: 1, background: "var(--cream)", border: "1.5px solid var(--parchment)",
//               borderRadius: 25, padding: "10px 18px", fontSize: 14, outline: "none",
//               color: "var(--soil)", fontFamily: "'DM Sans', sans-serif",
//             }}
//           />
//           <button onClick={handleSend} style={{
//             width: 44, height: 44, borderRadius: "50%", background: "var(--moss)",
//             border: "none", cursor: "pointer", fontSize: 18, color: "white",
//             display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
//           }}>➤</button>
//         </div>
//       </div>

//       <style>{`@keyframes bounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }`}</style>
//     </div>
//   );
// };

// export default ChatbotPage;




// import React, { useState, useRef, useEffect } from "react";
// import ChatMessage from "../components/ChatMessage";
// import VoiceRecorder from "../components/VoiceRecorder";
// import axios from "axios";

// const S = {
//   page: { padding: 28, background: "#faf6ef", minHeight: "calc(100vh - 64px)", display: "flex", flexDirection: "column" },
//   header: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 20 },
//   title: { fontFamily: "'Playfair Display',serif", fontSize: 28, fontWeight: 500, color: "#1a120b" },
//   sub: { fontSize: 13, color: "#c8bfaa", marginTop: 4 },
//   container: {
//     background: "white", borderRadius: 20, border: "1px solid rgba(0,0,0,0.06)",
//     display: "flex", flexDirection: "column", flex: 1, overflow: "hidden",
//     minHeight: 500,
//   },
//   chatHeader: {
//     background: "linear-gradient(135deg, #2d4a1e, #4a7c3f)",
//     padding: "16px 20px", display: "flex", alignItems: "center", gap: 12,
//   },
//   messages: {
//     flex: 1, overflowY: "auto", padding: 20,
//     display: "flex", flexDirection: "column",
//     background: "#faf6ef", minHeight: 360, maxHeight: 480,
//   },
//   inputArea: {
//     padding: "14px 20px", background: "white",
//     borderTop: "1px solid #f0e8d8",
//     display: "flex", gap: 10, alignItems: "center",
//   },
//   input: {
//     flex: 1, background: "#faf6ef",
//     border: "1.5px solid #f0e8d8", borderRadius: 25,
//     padding: "10px 18px", fontSize: 14, fontFamily: "inherit",
//     outline: "none", color: "#1a120b",
//   },
//   sendBtn: {
//     width: 42, height: 42, borderRadius: "50%",
//     background: "linear-gradient(135deg, #2d4a1e, #4a7c3f)",
//     border: "none", cursor: "pointer",
//     color: "white", fontSize: 17,
//     display: "flex", alignItems: "center", justifyContent: "center",
//     flexShrink: 0, transition: "all 0.2s",
//   },
// };

// const INITIAL_MESSAGES = [
//   { sender: "bot", text: "வணக்கம்! நான் உங்கள் விவசாய உதவியாளர். பயிர் பரிந்துரை, நோய் கண்டறிதல், வானிலை தகவல் எல்லாமே கேளுங்கள்! 🙏", time: "Now" },
//   { sender: "bot", text: "Hello! I'm your AI farming assistant. Ask me about crop recommendations, pest control, fertilizers, government schemes, or anything about farming!", time: "Now" },
// ];

// const ChatbotPage = () => {
//   const [messages, setMessages] = useState(INITIAL_MESSAGES);
//   const [text, setText] = useState("");
//   const [loading, setLoading] = useState(false);
//   const messagesEndRef = useRef(null);

//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages]);

//   const getTime = () => new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });

//   const sendMessage = async () => {
//     if (!text.trim()) return;
//     const userMsg = { sender: "user", text, time: getTime() };
//     setMessages(prev => [...prev, userMsg]);
//     setText("");
//     setLoading(true);
//     try {
//       const res = await axios.post("http://localhost:8000/chatbot/chat", {
//         message: text, user_id: "farmer1",
//       });
//       setMessages(prev => [...prev, { sender: "bot", text: res.data.response, time: getTime() }]);
//     } catch {
//       setMessages(prev => [...prev, { sender: "bot", text: "Sorry, I couldn't connect to the server. Please try again. 🌿", time: getTime() }]);
//     }
//     setLoading(false);
//   };

//   return (
//     <div style={S.page}>
//       <div style={S.header}>
//         <div>
//           <div style={S.title}>AI Chatbot</div>
//           <div style={S.sub}>Ask anything about farming in Tamil, Hindi, or English</div>
//         </div>
//         <span style={{ fontSize: 12, background: "#f4faf0", color: "#4a7c3f", padding: "6px 14px", borderRadius: 20, border: "1px solid rgba(74,124,63,0.2)", fontWeight: 500 }}>
//           🎙 Voice Enabled
//         </span>
//       </div>

//       <div style={S.container}>
//         {/* Chat header */}
//         <div style={S.chatHeader}>
//           <div style={{ width: 38, height: 38, borderRadius: "50%", background: "#a8d96e", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🌿</div>
//           <div>
//             <div style={{ color: "white", fontSize: 15, fontWeight: 600 }}>Agri-Sakhi Assistant</div>
//             <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 12 }}>Powered by AI · Tamil, Hindi, English</div>
//           </div>
//           <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#a8d96e" }}>
//             <span style={{ width: 8, height: 8, background: "#a8d96e", borderRadius: "50%", display: "inline-block" }} />
//             Online
//           </div>
//         </div>

//         {/* Messages */}
//         <div style={S.messages}>
//           {messages.map((msg, i) => (
//             <ChatMessage key={i} sender={msg.sender} text={msg.text} time={msg.time} />
//           ))}
//           {loading && (
//             <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 14 }}>
//               <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#4a7c3f", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>🌿</div>
//               <div style={{ background: "white", padding: "11px 16px", borderRadius: 18, borderBottomLeftRadius: 4, boxShadow: "0 2px 8px rgba(0,0,0,0.08)", fontSize: 20, letterSpacing: 4 }}>
//                 ···
//               </div>
//             </div>
//           )}
//           <div ref={messagesEndRef} />
//         </div>

//         {/* Input */}
//         <div style={S.inputArea}>
//           <VoiceRecorder setText={setText} />
//           <input
//             style={S.input}
//             value={text}
//             onChange={e => setText(e.target.value)}
//             onKeyDown={e => e.key === "Enter" && sendMessage()}
//             placeholder="Type your question or use voice..."
//           />
//           <button style={S.sendBtn} onClick={sendMessage}>➤</button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ChatbotPage;


// import React, { useState, useRef, useEffect } from "react";
// import ChatMessage from "../components/ChatMessage";
// import VoiceRecorder from "../components/VoiceRecorder";
// import axios from "axios";

// // ✅ Your backend URL
// const API_BASE = "http://127.0.0.1:8000";

// const INITIAL_MESSAGES = [
//   { sender: "bot", text: "TEST MESSAGE - if you see this it works!", time: "Now" },
// ];
// const ChatbotPage = () => {
//   const [messages, setMessages] = useState(INITIAL_MESSAGES);
//   const [text, setText] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [apiError, setApiError] = useState(null);
//   const messagesEndRef = useRef(null);
//   const inputRef = useRef(null);

//   // Auto scroll to bottom whenever messages change
//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages, loading]);

//   const getTime = () =>
//     new Date().toLocaleTimeString("en-IN", {
//       hour: "2-digit",
//       minute: "2-digit",
//     });

//   const sendMessage = async () => {
//     const trimmed = text.trim();
//     if (!trimmed || loading) return;

//     setApiError(null);

//     // Add user message immediately
//     const userMsg = { sender: "user", text: trimmed, time: getTime() };
//     setMessages((prev) => [...prev, userMsg]);
//     setText("");
//     setLoading(true);

//     try {
//       const res = await axios.post(
//         `${API_BASE}/chatbot/chat`,
//         { message: trimmed, user_id: "farmer1" },
//         {
//           timeout: 15000,
//           headers: { "Content-Type": "application/json" },
//         }
//       );

//       const botReply =
//         res?.data?.response ||
//         res?.data?.reply ||
//         res?.data?.message ||
//         JSON.stringify(res?.data);

//       setMessages((prev) => [
//         ...prev,
//         { sender: "bot", text: botReply, time: getTime() },
//       ]);
//     } catch (err) {
//       const errMsg =
//         err?.response?.data?.detail ||
//         err?.message ||
//         "Unknown error";

//       setApiError(`${errMsg}`);
//       setMessages((prev) => [
//         ...prev,
//         {
//           sender: "bot",
//           text: `⚠️ Error: ${errMsg}`,
//           time: getTime(),
//         },
//       ]);
//     } finally {
//       setLoading(false);
//       inputRef.current?.focus();
//     }
//   };

//   const handleKeyDown = (e) => {
//     if (e.key === "Enter" && !e.shiftKey) {
//       e.preventDefault();
//       sendMessage();
//     }
//   };

//   return (
//     <div style={{
//       padding: 28,
//       background: "#faf6ef",
//       minHeight: "calc(100vh - 64px)",
//       display: "flex",
//       flexDirection: "column",
//       gap: 20,
//     }}>

//       {/* Page Header */}
//       <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
//         <div>
//           <h1 style={{
//             fontFamily: "'Playfair Display', serif",
//             fontSize: 28, fontWeight: 500, color: "#1a120b", marginBottom: 4,
//           }}>
//             AI Chatbot
//           </h1>
//           <p style={{ fontSize: 13, color: "#c8bfaa" }}>
//             Ask anything about farming in Tamil, Hindi, or English
//           </p>
//         </div>
//         <span style={{
//           fontSize: 12, background: "#f4faf0", color: "#4a7c3f",
//           padding: "6px 14px", borderRadius: 20,
//           border: "1px solid rgba(74,124,63,0.2)", fontWeight: 500,
//         }}>
//           🎙 Voice Enabled
//         </span>
//       </div>

//       {/* Chat Box */}
//       <div style={{
//         background: "white",
//         borderRadius: 20,
//         border: "1px solid rgba(0,0,0,0.06)",
//         display: "flex",
//         flexDirection: "column",
//         overflow: "hidden",
//         flex: 1,
//       }}>

//         {/* Green header bar */}
//         <div style={{
//           background: "linear-gradient(135deg, #2d4a1e, #4a7c3f)",
//           padding: "16px 20px",
//           display: "flex",
//           alignItems: "center",
//           gap: 12,
//         }}>
//           <div style={{
//             width: 38, height: 38, borderRadius: "50%",
//             background: "#a8d96e",
//             display: "flex", alignItems: "center", justifyContent: "center",
//             fontSize: 18,
//           }}>
//             🌿
//           </div>
//           <div>
//             <div style={{ color: "white", fontSize: 15, fontWeight: 600 }}>
//               Agri-Sakhi Assistant
//             </div>
//             <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 12 }}>
//               Powered by AI · Tamil, Hindi, English
//             </div>
//           </div>
//           <div style={{
//             marginLeft: "auto",
//             display: "flex", alignItems: "center", gap: 6,
//             fontSize: 12, color: "#a8d96e",
//           }}>
//             <span style={{
//               width: 8, height: 8, background: "#a8d96e",
//               borderRadius: "50%", display: "inline-block",
//             }} />
//             Online
//           </div>
//         </div>

//         {/* Error banner */}
//         {apiError && (
//           <div style={{
//             background: "#fff5f5",
//             border: "1px solid #ffa0a0",
//             margin: "12px 16px 0",
//             borderRadius: 10,
//             padding: "10px 14px",
//             fontSize: 12,
//             color: "#8b0000",
//           }}>
//             ❌ {apiError} — Make sure backend is running at {API_BASE}
//           </div>
//         )}

//         {/* ✅ Messages — this is the scrollable area */}
//         <div style={{
//           flex: 1,
//           overflowY: "auto",
//           padding: "20px 20px 10px",
//           display: "flex",
//           flexDirection: "column",
//           background: "#faf6ef",
//           minHeight: 400,
//           maxHeight: 500,
//         }}>
//           {messages.map((msg, i) => (
//             <ChatMessage
//               key={i}
//               sender={msg.sender}
//               text={msg.text}
//               time={msg.time}
//             />
//           ))}

//           {/* Typing animation */}
//           {loading && (
//             <div style={{
//               display: "flex", gap: 10,
//               alignItems: "center", marginBottom: 14,
//             }}>
//               <div style={{
//                 width: 32, height: 32, borderRadius: "50%",
//                 background: "#4a7c3f",
//                 display: "flex", alignItems: "center", justifyContent: "center",
//                 fontSize: 16,
//               }}>
//                 🌿
//               </div>
//               <div style={{
//                 background: "white",
//                 padding: "14px 18px",
//                 borderRadius: 18,
//                 borderBottomLeftRadius: 4,
//                 boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
//                 display: "flex", gap: 5, alignItems: "center",
//               }}>
//                 {[0, 1, 2].map((dot) => (
//                   <span key={dot} style={{
//                     width: 8, height: 8,
//                     background: "#4a7c3f",
//                     borderRadius: "50%",
//                     display: "inline-block",
//                     animation: `bounce 1.2s infinite ${dot * 0.2}s`,
//                   }} />
//                 ))}
//               </div>
//             </div>
//           )}

//           {/* Scroll anchor */}
//           <div ref={messagesEndRef} />
//         </div>

//         {/* ✅ Input bar — always at bottom of chat box */}
//         <div style={{
//           padding: "14px 20px",
//           background: "white",
//           borderTop: "1px solid #f0e8d8",
//           display: "flex",
//           gap: 10,
//           alignItems: "center",
//         }}>
//           <VoiceRecorder setText={setText} />
//           <input
//             ref={inputRef}
//             style={{
//               flex: 1,
//               background: "#faf6ef",
//               border: "1.5px solid #f0e8d8",
//               borderRadius: 25,
//               padding: "10px 18px",
//               fontSize: 14,
//               fontFamily: "inherit",
//               outline: "none",
//               color: "#1a120b",
//             }}
//             value={text}
//             onChange={(e) => setText(e.target.value)}
//             onKeyDown={handleKeyDown}
//             placeholder="Type your question and press Enter..."
//             disabled={loading}
//           />
//           <button
//             style={{
//               width: 42, height: 42,
//               borderRadius: "50%",
//               background: loading || !text.trim()
//                 ? "#c8bfaa"
//                 : "linear-gradient(135deg, #2d4a1e, #4a7c3f)",
//               border: "none",
//               cursor: loading || !text.trim() ? "not-allowed" : "pointer",
//               color: "white",
//               fontSize: 17,
//               display: "flex", alignItems: "center", justifyContent: "center",
//               flexShrink: 0,
//               transition: "background 0.2s",
//             }}
//             onClick={sendMessage}
//             disabled={loading || !text.trim()}
//           >
//             ➤
//           </button>
//         </div>
//       </div>

//       <style>{`
//         @keyframes bounce {
//           0%, 60%, 100% { transform: translateY(0); }
//           30% { transform: translateY(-6px); }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default ChatbotPage;




import React, { useState, useRef, useEffect } from "react";
import axios from "axios";

const API_BASE = "http://127.0.0.1:8000";

const INITIAL_MESSAGES = [
  {
    sender: "bot",
    text: "வணக்கம்! நான் உங்கள் விவசாய உதவியாளர். பயிர் பரிந்துரை, நோய் கண்டறிதல், வானிலை தகவல் எல்லாமே கேளுங்கள்! 🙏",
    time: "Now",
  },
  {
    sender: "bot",
    text: "Hello! I'm your Agri-Sakhi assistant. Ask me about crop recommendations, pest control, fertilizers, government schemes, or anything about farming!",
    time: "Now",
  },
];

const getTime = () =>
  new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });

const ChatbotPage = () => {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState(null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async () => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    setApiError(null);
    setMessages((prev) => [...prev, { sender: "user", text: trimmed, time: getTime() }]);
    setText("");
    setLoading(true);
    try {
      const res = await axios.post(
        `${API_BASE}/chatbot/chat`,
        { message: trimmed, user_id: "farmer1" },
        { timeout: 15000, headers: { "Content-Type": "application/json" } }
      );
      const botReply = res?.data?.response || res?.data?.reply || JSON.stringify(res?.data);
      setMessages((prev) => [...prev, { sender: "bot", text: botReply, time: getTime() }]);
    } catch (err) {
      const errMsg = err?.response?.data?.detail || err?.message || "Network error";
      setApiError(errMsg);
      setMessages((prev) => [...prev, { sender: "bot", text: `⚠️ ${errMsg}`, time: getTime() }]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  return (
    <div style={{
      height: "calc(100vh - 64px)",
      display: "flex",
      flexDirection: "column",
      background: "#faf6ef",
      overflow: "hidden",
    }}>

      {/* ── Page title ── */}
      <div style={{
        padding: "20px 28px 0",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexShrink: 0,
      }}>
        <div>
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 26, fontWeight: 500, color: "#1a120b",
          }}>
            AI Chatbot
          </h1>
          <p style={{ fontSize: 12, color: "#c8bfaa", marginTop: 2 }}>
            Ask anything about farming in Tamil, Malayalam, or English
          </p>
        </div>
        <span style={{
          fontSize: 12, background: "#f4faf0", color: "#4a7c3f",
          padding: "6px 14px", borderRadius: 20,
          border: "1px solid rgba(74,124,63,0.2)", fontWeight: 500,
        }}>
          🎙 Voice Enabled
        </span>
      </div>

      {/* ── Chat box ── */}
      <div style={{
        margin: "16px 28px 20px",
        flex: 1,
        display: "flex",
        flexDirection: "column",
        background: "white",
        borderRadius: 20,
        border: "1px solid rgba(0,0,0,0.06)",
        overflow: "hidden",
        minHeight: 0,   /* critical — allows flex child to shrink */
      }}>

        {/* Green top bar */}
        <div style={{
          background: "linear-gradient(135deg, #2d4a1e, #4a7c3f)",
          padding: "14px 20px",
          display: "flex",
          alignItems: "center",
          gap: 12,
          flexShrink: 0,
        }}>
          <div style={{
            width: 36, height: 36, borderRadius: "50%",
            background: "#a8d96e",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 17,
          }}>🌿</div>
          <div>
            <div style={{ color: "white", fontSize: 14, fontWeight: 600 }}>Agri-Sakhi Assistant</div>
            <div style={{ color: "rgba(255,255,255,0.65)", fontSize: 11 }}>Tamil · Malayalam · English</div>
          </div>
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#a8d96e" }}>
            <span style={{ width: 7, height: 7, background: "#a8d96e", borderRadius: "50%", display: "inline-block" }} />
            Online
          </div>
        </div>

        {/* Error banner */}
        {apiError && (
          <div style={{
            background: "#fff5f5", borderBottom: "1px solid #ffa0a0",
            padding: "8px 16px", fontSize: 12, color: "#8b0000", flexShrink: 0,
          }}>
            ❌ {apiError} — Check that your backend is running at {API_BASE}
          </div>
        )}

        {/* ── MESSAGES (scrollable, grows to fill) ── */}
        <div style={{
          flex: 1,
          overflowY: "auto",
          padding: "16px 20px",
          display: "flex",
          flexDirection: "column",
          gap: 4,
          background: "#faf6ef",
          minHeight: 0,
        }}>
          {messages.map((msg, i) => {
            const isUser = msg.sender === "user";
            return (
              <div key={i} style={{
                display: "flex",
                justifyContent: isUser ? "flex-end" : "flex-start",
                alignItems: "flex-end",
                gap: 8,
                marginBottom: 10,
              }}>
                {!isUser && (
                  <div style={{
                    width: 30, height: 30, borderRadius: "50%",
                    background: "#4a7c3f", fontSize: 14,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0,
                  }}>🌿</div>
                )}
                <div style={{ maxWidth: "72%" }}>
                  <div style={{
                    padding: "10px 15px",
                    borderRadius: 18,
                    borderBottomRightRadius: isUser ? 4 : 18,
                    borderBottomLeftRadius: isUser ? 18 : 4,
                    fontSize: 14, lineHeight: 1.6,
                    background: isUser ? "#2d4a1e" : "white",
                    color: isUser ? "white" : "#1a120b",
                    boxShadow: isUser ? "none" : "0 1px 6px rgba(0,0,0,0.07)",
                    whiteSpace: "pre-wrap", wordBreak: "break-word",
                  }}>
                    {msg.text}
                  </div>
                  <div style={{
                    fontSize: 10, color: "#c8bfaa", marginTop: 3,
                    textAlign: isUser ? "right" : "left",
                  }}>
                    {msg.time}
                  </div>
                </div>
                {isUser && (
                  <div style={{
                    width: 30, height: 30, borderRadius: "50%",
                    background: "#e8a030", color: "#2d1f14",
                    fontWeight: 700, fontSize: 12,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0,
                  }}>R</div>
                )}
              </div>
            );
          })}

          {/* Typing dots */}
          {loading && (
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
              <div style={{
                width: 30, height: 30, borderRadius: "50%", background: "#4a7c3f",
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14,
              }}>🌿</div>
              <div style={{
                background: "white", padding: "12px 16px", borderRadius: 18,
                borderBottomLeftRadius: 4, boxShadow: "0 1px 6px rgba(0,0,0,0.07)",
                display: "flex", gap: 4, alignItems: "center",
              }}>
                {[0,1,2].map(d => (
                  <span key={d} style={{
                    width: 7, height: 7, background: "#4a7c3f", borderRadius: "50%",
                    display: "inline-block",
                    animation: `bounce 1.2s infinite ${d * 0.2}s`,
                  }}/>
                ))}
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* ── INPUT BAR (always at bottom) ── */}
        <div style={{
          padding: "12px 16px",
          background: "white",
          borderTop: "1px solid #f0e8d8",
          display: "flex",
          gap: 10,
          alignItems: "center",
          flexShrink: 0,
        }}>
          {/* Voice button */}
          <button
            onClick={() => {
              const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
              if (!SR) return alert("Voice not supported");
              const r = new SR(); r.lang = "ta-IN"; r.start();
              r.onresult = (e) => setText(e.results[0][0].transcript);
            }}
            style={{
              width: 40, height: 40, borderRadius: "50%",
              background: "#f0e8d8", border: "none", cursor: "pointer",
              fontSize: 17, display: "flex", alignItems: "center", justifyContent: "center",
              flexShrink: 0,
            }}
            title="Voice input"
          >🎙</button>

          {/* Text input */}
          <input
            ref={inputRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
            placeholder="Type your question and press Enter..."
            disabled={loading}
            style={{
              flex: 1,
              background: "#faf6ef",
              border: "1.5px solid #f0e8d8",
              borderRadius: 25,
              padding: "10px 18px",
              fontSize: 14,
              fontFamily: "inherit",
              outline: "none",
              color: "#1a120b",
            }}
          />

          {/* Send button */}
          <button
            onClick={sendMessage}
            disabled={loading || !text.trim()}
            style={{
              width: 40, height: 40, borderRadius: "50%",
              background: loading || !text.trim() ? "#c8bfaa" : "linear-gradient(135deg, #2d4a1e, #4a7c3f)",
              border: "none",
              cursor: loading || !text.trim() ? "not-allowed" : "pointer",
              color: "white", fontSize: 16,
              display: "flex", alignItems: "center", justifyContent: "center",
              flexShrink: 0,
            }}
          >➤</button>
        </div>
      </div>

      <style>{`
        @keyframes bounce {
          0%,60%,100% { transform: translateY(0); }
          30% { transform: translateY(-5px); }
        }
      `}</style>
    </div>
  );
};

export default ChatbotPage;