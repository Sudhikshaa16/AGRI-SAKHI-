// import React from "react";

// const AlertCard = ({ title, message }) => {

//   return (
//     <div className="bg-yellow-100 border-l-4 border-yellow-500 p-4 rounded">

//       <h3 className="font-bold">{title}</h3>

//       <p className="text-sm">{message}</p>

//     </div>
//   );
// };

// export default AlertCard;




// import React from "react";

// const configs = {
//   warning: { bg: "#fffbf0", border: "var(--gold)",  iconBg: "#fff0c0", badgeBg: "var(--amber)",  badgeColor: "var(--bark)",  defaultIcon: "⚠️",  defaultLabel: "Warning"    },
//   danger:  { bg: "#fff5f5", border: "#e74c3c",       iconBg: "#ffd5d5", badgeBg: "#ffa0a0",       badgeColor: "#7a0000",      defaultIcon: "🌧️", defaultLabel: "Urgent"     },
//   success: { bg: "#f4faf0", border: "var(--leaf)",  iconBg: "#d4f5c0", badgeBg: "var(--lime)",   badgeColor: "var(--moss)",  defaultIcon: "✅",  defaultLabel: "Scheme"     },
//   info:    { bg: "#f0f6ff", border: "var(--sky)",   iconBg: "#c8e0ff", badgeBg: "var(--mist)",   badgeColor: "var(--sky)",   defaultIcon: "🏛️", defaultLabel: "Info"       },
//   pest:    { bg: "#fffbf0", border: "var(--gold)",  iconBg: "#fff0c0", badgeBg: "var(--amber)",  badgeColor: "var(--bark)",  defaultIcon: "🐛",  defaultLabel: "Pest Alert" },
// };

// const AlertCard = ({ title, message, type = "warning", time, icon, badgeLabel }) => {
//   const c = configs[type] ?? configs.warning;

//   return (
//     <div style={{
//       borderRadius: "var(--card-radius)", padding: "18px 20px",
//       display: "flex", alignItems: "flex-start", gap: 14,
//       borderLeft: `4px solid ${c.border}`, background: c.bg,
//       boxShadow: "var(--shadow-sm)", marginBottom: 12,
//       transition: "var(--transition)",
//     }}>
//       {/* Icon */}
//       <div style={{
//         width: 42, height: 42, borderRadius: 10,
//         display: "flex", alignItems: "center", justifyContent: "center",
//         fontSize: 20, flexShrink: 0, background: c.iconBg
//       }}>{icon ?? c.defaultIcon}</div>

//       {/* Body */}
//       <div style={{ flex: 1, minWidth: 0 }}>
//         <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, marginBottom: 6 }}>
//           <h3 style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 600, color: "var(--soil)" }}>
//             {title}
//           </h3>
//           <span style={{
//             fontSize: 10, fontWeight: 700, padding: "3px 10px", borderRadius: 10,
//             letterSpacing: "0.5px", textTransform: "uppercase", whiteSpace: "nowrap", flexShrink: 0,
//             background: c.badgeBg, color: c.badgeColor
//           }}>{badgeLabel ?? c.defaultLabel}</span>
//         </div>
//         <p style={{ fontSize: 13, color: "#555", lineHeight: 1.55 }}>{message}</p>
//         {time && <div style={{ fontSize: 11, color: "var(--fog)", marginTop: 8 }}>⏰ {time}</div>}
//       </div>
//     </div>
//   );
// };

// export default AlertCard;


// import React from "react";

// const typeStyles = {
//   warning: {
//     bg: "#fffbf0", border: "#e8a030",
//     iconBg: "#fff0c0", tagBg: "#f5c842", tagColor: "#2d1f14",
//   },
//   danger: {
//     bg: "#fff5f5", border: "#e74c3c",
//     iconBg: "#ffd5d5", tagBg: "#ffa0a0", tagColor: "#8b0000",
//   },
//   success: {
//     bg: "#f4faf0", border: "#4a7c3f",
//     iconBg: "#d4f5c0", tagBg: "#a8d96e", tagColor: "#2d4a1e",
//   },
//   info: {
//     bg: "#f0f6ff", border: "#3a6186",
//     iconBg: "#c8e0ff", tagBg: "#d4e8f5", tagColor: "#3a6186",
//   },
// };

// const AlertCard = ({ title, message, type = "warning", icon, tag, time }) => {
//   const s = typeStyles[type] || typeStyles.warning;
//   return (
//     <div style={{
//       background: s.bg,
//       borderRadius: 16,
//       padding: "18px 22px",
//       display: "flex",
//       alignItems: "flex-start",
//       gap: 14,
//       borderLeft: `4px solid ${s.border}`,
//       marginBottom: 12,
//     }}>
//       <div style={{
//         width: 40, height: 40, borderRadius: 10,
//         background: s.iconBg,
//         display: "flex", alignItems: "center", justifyContent: "center",
//         fontSize: 20, flexShrink: 0,
//       }}>
//         {icon || (type === "warning" ? "⚠️" : type === "danger" ? "🚨" : type === "success" ? "✅" : "ℹ️")}
//       </div>
//       <div style={{ flex: 1 }}>
//         <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
//           <span style={{ fontWeight: 700, fontSize: 14, color: "#1a120b" }}>{title}</span>
//           {tag && (
//             <span style={{
//               fontSize: 10, fontWeight: 700,
//               padding: "3px 10px", borderRadius: 10,
//               letterSpacing: "0.5px", textTransform: "uppercase",
//               background: s.tagBg, color: s.tagColor,
//             }}>
//               {tag}
//             </span>
//           )}
//         </div>
//         <p style={{ fontSize: 13, color: "#555", lineHeight: 1.6, margin: 0 }}>{message}</p>
//         {time && (
//           <div style={{ fontSize: 11, color: "#c8bfaa", marginTop: 8 }}>⏰ {time}</div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default AlertCard;
import React, { useEffect, useState } from "react";

const typeStyles = {
  warning: {
    bg: "#fffbf0", border: "#e8a030",
    iconBg: "#fff0c0", tagBg: "#f5c842", tagColor: "#2d1f14",
  },
  danger: {
    bg: "#fff5f5", border: "#e74c3c",
    iconBg: "#ffd5d5", tagBg: "#ffa0a0", tagColor: "#8b0000",
  },
  success: {
    bg: "#f4faf0", border: "#4a7c3f",
    iconBg: "#d4f5c0", tagBg: "#a8d96e", tagColor: "#2d4a1e",
  },
  info: {
    bg: "#f0f6ff", border: "#3a6186",
    iconBg: "#c8e0ff", tagBg: "#d4e8f5", tagColor: "#3a6186",
  },
};

const AlertCard = ({ title, message, type = "warning", icon, tag, time }) => {
  const s = typeStyles[type] || typeStyles.warning;

  // 🔊 Load script safely
  const [voiceReady, setVoiceReady] = useState(false);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://code.responsivevoice.org/responsivevoice.js";
    script.async = true;

    script.onload = () => {
      setVoiceReady(true);
    };

    document.body.appendChild(script);
  }, []);

  // 🔍 Detect language
  const detectLanguage = (text) => {
    if (/[\u0B80-\u0BFF]/.test(text)) return "ta";
    if (/[\u0D00-\u0D7F]/.test(text)) return "ml";
    return "en";
  };

  // 🔊 Speak
  const speakText = (text) => {
    if (!voiceReady || !window.responsiveVoice) {
      alert("Voice still loading...");
      return;
    }

    const lang = detectLanguage(text);

    if (lang === "ta") {
      window.responsiveVoice.speak(text, "Tamil Female");
    } else if (lang === "ml") {
      window.responsiveVoice.speak(text, "Malayalam Female");
    } else {
      window.responsiveVoice.speak(text, "UK English Female");
    }
  };

  // ⏹ Stop
  const stopVoice = () => {
    window.responsiveVoice?.cancel();
  };

  return (
    <div style={{
      background: s.bg,
      borderRadius: 16,
      padding: "18px 22px",
      display: "flex",
      alignItems: "flex-start",
      gap: 14,
      borderLeft: `4px solid ${s.border}`,
      marginBottom: 12,
    }}>
      {/* Icon */}
      <div style={{
        width: 40, height: 40, borderRadius: 10,
        background: s.iconBg,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 20, flexShrink: 0,
      }}>
        {icon || (type === "warning" ? "⚠️" : type === "danger" ? "🚨" : type === "success" ? "✅" : "ℹ️")}
      </div>

      <div style={{ flex: 1 }}>
        {/* Title + Controls */}
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 6
        }}>
          <span style={{ fontWeight: 700, fontSize: 14, color: "#1a120b" }}>
            {title}
          </span>

          {/* 🔊 Buttons */}
          <div style={{ display: "flex", gap: 6 }}>
            <button
              onClick={() => speakText(message)}
              disabled={!voiceReady}
              style={{
                border: "none",
                background: "#eee",
                borderRadius: 8,
                padding: "4px 8px",
                cursor: "pointer"
              }}
            >
              🔊
            </button>

            <button
              onClick={stopVoice}
              style={{
                border: "none",
                background: "#eee",
                borderRadius: 8,
                padding: "4px 8px",
                cursor: "pointer"
              }}
            >
              ⏹
            </button>
          </div>
        </div>

        {/* Message */}
        <p style={{ fontSize: 13, color: "#555", lineHeight: 1.6, margin: 0 }}>
          {message}
        </p>

        {/* Tag */}
        {tag && (
          <div style={{
            marginTop: 6,
            display: "inline-block",
            fontSize: 10,
            fontWeight: 700,
            padding: "3px 10px",
            borderRadius: 10,
            background: s.tagBg,
            color: s.tagColor,
            textTransform: "uppercase",
          }}>
            {tag}
          </div>
        )}

        {/* Time */}
        {time && (
          <div style={{ fontSize: 11, color: "#c8bfaa", marginTop: 8 }}>
            ⏰ {time}
          </div>
        )}
      </div>
    </div>
  );
};

export default AlertCard;