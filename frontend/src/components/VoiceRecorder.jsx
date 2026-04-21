// import React, { useState } from "react";
// import { FaMicrophone } from "react-icons/fa";

// const VoiceRecorder = ({ setText }) => {

//   const [listening, setListening] = useState(false);

//   const startRecording = () => {

//     const recognition = new window.webkitSpeechRecognition();

//     recognition.lang = "ta-IN"; 
//     recognition.start();

//     setListening(true);

//     recognition.onresult = (event) => {
//       const transcript = event.results[0][0].transcript;
//       setText(transcript);
//       setListening(false);
//     };
//   };

//   return (
//     <button
//       onClick={startRecording}
//       className="bg-green-600 text-white p-2 rounded-full"
//     >
//       <FaMicrophone />
//     </button>
//   );
// };

// export default VoiceRecorder;


// import React, { useState } from "react";

// const VoiceRecorder = ({ setText, lang = "ta-IN" }) => {
//   const [listening, setListening] = useState(false);
//   const [error, setError] = useState(null);

//   const startRecording = () => {
//     const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
//     if (!SR) { setError("Not supported"); return; }

//     const recognition = new SR();
//     recognition.lang = lang;
//     recognition.interimResults = false;
//     recognition.start();
//     setListening(true);
//     setError(null);

//     recognition.onresult = (e) => { setText(e.results[0][0].transcript); setListening(false); };
//     recognition.onerror  = ()  => { setError("Try again"); setListening(false); };
//     recognition.onend    = ()  => setListening(false);
//   };

//   return (
//     <div style={{ position: "relative" }}>
//       <button
//         onClick={startRecording}
//         disabled={listening}
//         title={listening ? "Listening…" : "Speak in Tamil / English"}
//         style={{
//           width: 44, height: 44, borderRadius: "50%", border: "1.5px solid rgba(0,0,0,0.08)",
//           cursor: listening ? "not-allowed" : "pointer", fontSize: 18,
//           display: "flex", alignItems: "center", justifyContent: "center",
//           transition: "var(--transition)", flexShrink: 0,
//           background: listening ? "#ffd5d5" : "var(--parchment)",
//           boxShadow: listening ? "0 0 0 4px rgba(231,76,60,0.2)" : "none",
//           animation: listening ? "none" : "none",
//         }}
//       >
//         🎙
//       </button>
//       {error && (
//         <div style={{
//           position: "absolute", bottom: "calc(100% + 8px)", left: "50%",
//           transform: "translateX(-50%)", background: "#c0392b", color: "white",
//           fontSize: 12, padding: "6px 12px", borderRadius: 8, whiteSpace: "nowrap", zIndex: 10
//         }}>{error}</div>
//       )}
//     </div>
//   );
// };



// import React, { useState } from "react";
// import { FaMicrophone, FaStop } from "react-icons/fa";

// const VoiceRecorder = ({ setText }) => {
//   const [listening, setListening] = useState(false);

//   const startRecording = () => {
//     const SpeechRecognition =
//       window.SpeechRecognition || window.webkitSpeechRecognition;
//     if (!SpeechRecognition) {
//       alert("Voice input not supported in this browser.");
//       return;
//     }
//     const recognition = new SpeechRecognition();
//     recognition.lang = "ta-IN";
//     recognition.interimResults = false;
//     recognition.start();
//     setListening(true);

//     recognition.onresult = (event) => {
//       const transcript = event.results[0][0].transcript;
//       setText(transcript);
//       setListening(false);
//     };
//     recognition.onerror = () => setListening(false);
//     recognition.onend = () => setListening(false);
//   };

//   return (
//     <button
//       onClick={startRecording}
//       title={listening ? "Listening..." : "Voice input (Tamil/English)"}
//       style={{
//         width: 42, height: 42,
//         borderRadius: "50%",
//         border: "none",
//         cursor: "pointer",
//         display: "flex", alignItems: "center", justifyContent: "center",
//         fontSize: 16,
//         background: listening
//           ? "linear-gradient(135deg, #e8a030, #f5c842)"
//           : "#f0e8d8",
//         color: listening ? "#2d1f14" : "#4a7c3f",
//         transition: "all 0.2s",
//         animation: listening ? "pulse 1.2s infinite" : "none",
//         flexShrink: 0,
//       }}
//     >
//       {listening ? <FaStop /> : <FaMicrophone />}
//       <style>{`
//         @keyframes pulse {
//           0%, 100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(232,160,48,0.4); }
//           50% { transform: scale(1.08); box-shadow: 0 0 0 8px rgba(232,160,48,0); }
//         }
//       `}</style>
//     </button>
//   );
// };

// export default VoiceRecorder;// export default VoiceRecorder;



import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import WeatherCard from "../components/WeatherCard";
import AlertCard from "../components/AlertCard";
import axios from "axios";

const S = {
  page: { padding: 28, background: "#faf6ef", minHeight: "calc(100vh - 64px)" },
  header: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 24 },
  title: { fontFamily: "'Playfair Display',serif", fontSize: 28, fontWeight: 500, color: "#1a120b" },
  sub: { fontSize: 13, color: "#c8bfaa", marginTop: 4 },
  statsGrid: { display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, marginBottom: 24 },
  statCard: (accent) => ({
    background: "white", borderRadius: 20, padding: 20,
    border: "1px solid rgba(0,0,0,0.06)", position: "relative", overflow: "hidden",
  }),
  qaGrid: { display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 24 },
  qaCard: {
    background: "white", borderRadius: 20, padding: "18px 14px", textAlign: "center",
    cursor: "pointer", border: "1px solid rgba(0,0,0,0.06)", transition: "all 0.2s",
  },
  tipsCard: {
    background: "linear-gradient(135deg, #2d1f14 0%, #2d4a1e 100%)",
    borderRadius: 20, padding: 24, color: "white", marginBottom: 20,
  },
  sectionRow: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 },
  viewAll: { fontSize: 13, color: "#4a7c3f", fontWeight: 500, cursor: "pointer", textDecoration: "underline", textUnderlineOffset: 3 },
  btnSecondary: {
    background: "#f0e8d8", color: "#2d1f14", border: "none",
    padding: "10px 20px", borderRadius: 12, fontSize: 13,
    fontWeight: 500, cursor: "pointer", fontFamily: "inherit",
  },
};

const StatCard = ({ icon, label, value, sub }) => (
  <div style={S.statCard()}>
    <div style={{ fontSize: 26, marginBottom: 10 }}>{icon}</div>
    <div style={{ fontSize: 12, color: "#c8bfaa", fontWeight: 500, marginBottom: 4 }}>{label}</div>
    <div style={{ fontSize: 28, fontWeight: 700, color: "#1a120b", lineHeight: 1 }}>{value}</div>
    <div style={{ fontSize: 12, color: "#6db56b", marginTop: 6, fontWeight: 500 }}>{sub}</div>
  </div>
);

const Dashboard = () => {
  const [weather, setWeather] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:8000/weather/current")
      .then(res => setWeather(res.data))
      .catch(() => setWeather({ temp: 32, humidity: 72, description: "Partly Cloudy" }));
  }, []);

  return (
    <div style={S.page}>
      <div style={S.header}>
        <div>
          <div style={S.title}>Farmer Dashboard</div>
          <div style={S.sub}>Good morning, Ravi 🙏 · Monday, March 23, 2026</div>
        </div>
        <button style={S.btnSecondary}>+ Add Field</button>
      </div>

      {/* Stats */}
      <div style={S.statsGrid}>
        <StatCard icon="🌾" label="Active Crops" value="4" sub="↑ 1 new this season" />
        <StatCard icon="💧" label="Soil Moisture" value="68%" sub="Optimal range ✓" />
        <StatCard icon="☁️" label="Rain Forecast" value="12mm" sub="Expected tomorrow" />
      </div>

      {/* Quick Actions */}
      <div style={S.qaGrid}>
        {[
          { icon: "💬", label: "Ask AI", sub: "Get advice", to: "/chatbot" },
          { icon: "🌱", label: "Crop Guide", sub: "Best crops", to: "/crop" },
          { icon: "🔍", label: "Scan Plant", sub: "Detect disease", to: "/disease" },
          { icon: "📋", label: "Schemes", sub: "3 new alerts", to: "/alerts" },
        ].map(({ icon, label, sub, to }) => (
          <div
            key={label}
            style={S.qaCard}
            onClick={() => navigate(to)}
            onMouseEnter={e => {
              e.currentTarget.style.transform = "translateY(-3px)";
              e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.1)";
              e.currentTarget.style.borderColor = "#4a7c3f";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = "";
              e.currentTarget.style.boxShadow = "";
              e.currentTarget.style.borderColor = "rgba(0,0,0,0.06)";
            }}
          >
            <div style={{ fontSize: 28, marginBottom: 8 }}>{icon}</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#1a120b" }}>{label}</div>
            <div style={{ fontSize: 11, color: "#c8bfaa", marginTop: 2 }}>{sub}</div>
          </div>
        ))}
      </div>

      {/* Weather */}
      <WeatherCard weather={weather} />

      {/* Tips */}
      <div style={S.tipsCard}>
        <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "1.5px", opacity: 0.7, textTransform: "uppercase", marginBottom: 12 }}>
          💡 Agri-Sakhi Tip of the Day
        </div>
        <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 18, fontWeight: 500, lineHeight: 1.55, opacity: 0.95 }}>
          "Irrigate paddy fields in early morning to reduce evaporation losses by up to 30% during peak Tamil Nadu summer."
        </div>
        <div style={{ fontSize: 12, opacity: 0.6, marginTop: 10 }}>— TNAU Agricultural Advisory</div>
      </div>

      {/* Alerts */}
      <div style={S.sectionRow}>
        <span style={{ fontSize: 17, fontWeight: 700, color: "#1a120b" }}>Recent Alerts</span>
        <span style={S.viewAll} onClick={() => navigate("/alerts")}>View all →</span>
      </div>
      <AlertCard
        type="warning"
        icon="⚠️"
        title="Heavy Rain Alert"
        message="Heavy rainfall of 40–60mm expected in Coimbatore district tomorrow. Secure loose equipment and check drainage."
        tag="Weather"
        time="2 hours ago"
      />
      <AlertCard
        type="success"
        icon="✅"
        title="PM-KISAN: Next Installment Due"
        message="₹2,000 installment will be credited to your registered bank account within 5 working days."
        tag="Scheme"
        time="Yesterday"
      />
    </div>
  );
};

export default Dashboard;