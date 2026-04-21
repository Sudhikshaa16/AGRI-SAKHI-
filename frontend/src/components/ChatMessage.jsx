// import React from "react";

// const ChatMessage = ({ sender, text }) => {

//   const isUser = sender === "user";

//   return (
//     <div className={`flex ${isUser ? "justify-end" : "justify-start"} mb-3`}>

//       <div
//         className={`px-4 py-2 rounded-lg max-w-md ${
//           isUser
//             ? "bg-green-500 text-white"
//             : "bg-gray-200 text-black"
//         }`}
//       >
//         {text}
//       </div>

//     </div>
//   );
// };

// export default ChatMessage;



// import React from "react";

// const ChatMessage = ({ sender, text, time }) => {
//   const isUser = sender === "user";

//   return (
//     <div style={{
//       display: "flex", alignItems: "flex-end", gap: 10,
//       maxWidth: "78%", alignSelf: isUser ? "flex-end" : "flex-start",
//       flexDirection: isUser ? "row-reverse" : "row",
//     }}>
//       {/* Avatar */}
//       <div style={{
//         width: 32, height: 32, borderRadius: "50%", flexShrink: 0,
//         display: "flex", alignItems: "center", justifyContent: "center",
//         fontSize: isUser ? 13 : 16, fontWeight: isUser ? 700 : 400,
//         background: isUser ? "var(--gold)" : "var(--leaf)",
//         color: isUser ? "var(--bark)" : "white",
//       }}>{isUser ? "R" : "🌿"}</div>

//       {/* Bubble */}
//       <div>
//         <div style={{
//           padding: "12px 16px", borderRadius: 18, fontSize: 14, lineHeight: 1.55,
//           borderBottomLeftRadius: isUser ? 18 : 4,
//           borderBottomRightRadius: isUser ? 4 : 18,
//           background: isUser ? "var(--moss)" : "white",
//           color: isUser ? "white" : "var(--soil)",
//           boxShadow: isUser ? "none" : "0 2px 10px rgba(0,0,0,0.08)",
//         }}>{text}</div>
//         {time && (
//           <div style={{
//             fontSize: 10, color: "var(--fog)", marginTop: 5,
//             paddingLeft: 4, textAlign: isUser ? "right" : "left",
//           }}>{time}</div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ChatMessage;




// import React from "react";

// const ChatMessage = ({ sender, text, time }) => {
//   const isUser = sender === "user";
//   return (
//     <div style={{
//       display: "flex",
//       justifyContent: isUser ? "flex-end" : "flex-start",
//       alignItems: "flex-end",
//       gap: 10,
//       marginBottom: 14,
//     }}>
//       {!isUser && (
//         <div style={{
//           width: 32, height: 32, borderRadius: "50%",
//           background: "#4a7c3f", color: "white",
//           display: "flex", alignItems: "center", justifyContent: "center",
//           fontSize: 16, flexShrink: 0,
//         }}>
//           🌿
//         </div>
//       )}
//       <div>
//         <div style={{
//           padding: "11px 16px",
//           borderRadius: 18,
//           borderBottomRightRadius: isUser ? 4 : 18,
//           borderBottomLeftRadius: isUser ? 18 : 4,
//           maxWidth: 380,
//           fontSize: 14, lineHeight: 1.55,
//           background: isUser ? "#2d4a1e" : "white",
//           color: isUser ? "white" : "#1a120b",
//           boxShadow: isUser ? "none" : "0 2px 8px rgba(0,0,0,0.08)",
//           whiteSpace: "pre-wrap",
//         }}>
//           {text}
//         </div>
//         {time && (
//           <div style={{
//             fontSize: 10, color: "#c8bfaa",
//             marginTop: 4,
//             textAlign: isUser ? "right" : "left",
//           }}>
//             {time}
//           </div>
//         )}
//       </div>
//       {isUser && (
//         <div style={{
//           width: 32, height: 32, borderRadius: "50%",
//           background: "#e8a030", color: "#2d1f14",
//           display: "flex", alignItems: "center", justifyContent: "center",
//           fontWeight: 700, fontSize: 13, flexShrink: 0,
//         }}>
//           R
//         </div>
//       )}
//     </div>
//   );
// };

// export default ChatMessage;


// import React from "react";

// const CropCard = ({ crop, confidence, duration, yield: yieldInfo, tags = [] }) => {
//   if (!crop) return null;
//   return (
//     <div style={{
//       background: "linear-gradient(135deg, #f4faf0, #eaf5e0)",
//       borderRadius: 20,
//       padding: 24,
//       border: "1.5px solid rgba(74,124,63,0.2)",
//       marginTop: 20,
//       display: "flex",
//       alignItems: "center",
//       gap: 20,
//     }}>
//       <div style={{ fontSize: 56, lineHeight: 1 }}>🌻</div>
//       <div>
//         <div style={{
//           fontSize: 11, fontWeight: 700, color: "#4a7c3f",
//           letterSpacing: "1px", textTransform: "uppercase", marginBottom: 6,
//         }}>
//           AI Recommended Crop
//         </div>
//         <div style={{
//           fontFamily: "'Playfair Display', serif",
//           fontSize: 32, fontWeight: 600, color: "#2d4a1e",
//         }}>
//           {crop}
//         </div>
//         {(confidence || duration || yieldInfo) && (
//           <div style={{ fontSize: 13, color: "#666", marginTop: 6 }}>
//             {confidence && `Confidence: ${confidence} · `}
//             {duration && `Duration: ${duration} · `}
//             {yieldInfo && `Yield: ${yieldInfo}`}
//           </div>
//         )}
//         {tags.length > 0 && (
//           <div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}>
//             {tags.map((t, i) => (
//               <span key={i} style={{
//                 background: "#d4f5c0", color: "#2d4a1e",
//                 fontSize: 11, fontWeight: 600,
//                 padding: "4px 12px", borderRadius: 20,
//               }}>
//                 {t}
//               </span>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default CropCard;


import React from "react";

const ChatMessage = ({ sender, text, time }) => {
  const isUser = sender === "user";

  return (
    <div style={{
      display: "flex",
      justifyContent: isUser ? "flex-end" : "flex-start",
      alignItems: "flex-end",
      gap: 10,
      marginBottom: 14,
    }}>

      {/* Bot avatar - left side */}
      {!isUser && (
        <div style={{
          width: 32, height: 32, borderRadius: "50%",
          background: "#4a7c3f", color: "white",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 16, flexShrink: 0,
        }}>
          🌿
        </div>
      )}

      <div style={{ maxWidth: "75%" }}>
        {/* Message bubble */}
        <div style={{
          padding: "11px 16px",
          borderRadius: 18,
          borderBottomRightRadius: isUser ? 4 : 18,
          borderBottomLeftRadius: isUser ? 18 : 4,
          fontSize: 14,
          lineHeight: 1.6,
          background: isUser ? "#2d4a1e" : "white",
          color: isUser ? "white" : "#1a120b",
          boxShadow: isUser ? "none" : "0 2px 8px rgba(0,0,0,0.08)",
          whiteSpace: "pre-wrap",
          wordBreak: "break-word",
        }}>
          {text}
        </div>

        {/* Timestamp */}
        {time && (
          <div style={{
            fontSize: 10,
            color: "#c8bfaa",
            marginTop: 4,
            textAlign: isUser ? "right" : "left",
          }}>
            {time}
          </div>
        )}
      </div>

      {/* User avatar - right side */}
      {isUser && (
        <div style={{
          width: 32, height: 32, borderRadius: "50%",
          background: "#e8a030", color: "#2d1f14",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontWeight: 700, fontSize: 13, flexShrink: 0,
        }}>
          R
        </div>
      )}

    </div>
  );
};

export default ChatMessage;