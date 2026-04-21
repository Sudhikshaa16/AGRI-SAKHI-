// import React, { useEffect, useState } from "react";
// import WeatherCard from "../components/WeatherCard";
// import AlertCard from "../components/AlertCard";
// import axios from "axios";

// const Dashboard = () => {

//   const [weather, setWeather] = useState(null);

//   useEffect(() => {

//     axios.get("http://localhost:8000/weather/current")
//       .then(res => {
//         setWeather(res.data);
//       });

//   }, []);

//   return (

//     <div className="p-6 space-y-6">

//       <h1 className="text-2xl font-bold">
//         Farmer Dashboard
//       </h1>

//       <WeatherCard weather={weather} />

//       <AlertCard
//         title="Government Scheme"
//         message="PM-KISAN subsidy available for eligible farmers."
//       />

//     </div>
//   );
// };

// export default Dashboard;

// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import WeatherCard from "../components/WeatherCard";
// import AlertCard from "../components/AlertCard";
// import axios from "axios";

// const StatCard = ({ icon, label, value, sub, accent }) => (
//   <div style={{
//     background: "white", borderRadius: "var(--card-radius)", padding: 20,
//     border: "1px solid rgba(0,0,0,0.06)", boxShadow: "var(--shadow-sm)",
//     position: "relative", overflow: "hidden",
//   }}>
//     <div style={{
//       position: "absolute", right: -20, top: -20, width: 80, height: 80,
//       borderRadius: "50%", background: accent, opacity: 0.12
//     }} />
//     <div style={{ fontSize: 26, marginBottom: 10 }}>{icon}</div>
//     <div style={{ fontSize: 12, color: "var(--fog)", fontWeight: 500, letterSpacing: "0.3px", marginBottom: 4 }}>{label}</div>
//     <div style={{ fontSize: 26, fontWeight: 600, color: "var(--soil)", lineHeight: 1 }}>{value}</div>
//     {sub && <div style={{ fontSize: 12, color: "var(--sprout)", marginTop: 6, fontWeight: 500 }}>{sub}</div>}
//   </div>
// );

// const QuickAction = ({ icon, label, sub, to }) => {
//   const nav = useNavigate();
//   const [hover, setHover] = useState(false);
//   return (
//     <div
//       onClick={() => nav(to)}
//       onMouseEnter={() => setHover(true)}
//       onMouseLeave={() => setHover(false)}
//       style={{
//         background: "white", borderRadius: "var(--card-radius)", padding: "18px 14px",
//         textAlign: "center", cursor: "pointer",
//         border: `1px solid ${hover ? "var(--leaf)" : "rgba(0,0,0,0.06)"}`,
//         boxShadow: hover ? "0 6px 20px rgba(0,0,0,0.1)" : "var(--shadow-sm)",
//         transform: hover ? "translateY(-2px)" : "none", transition: "var(--transition)",
//       }}
//     >
//       <div style={{ fontSize: 28, marginBottom: 8 }}>{icon}</div>
//       <div style={{ fontSize: 13, fontWeight: 600, color: "var(--soil)" }}>{label}</div>
//       <div style={{ fontSize: 11, color: "var(--fog)", marginTop: 2 }}>{sub}</div>
//     </div>
//   );
// };

// const Dashboard = () => {
//   const [weather, setWeather] = useState(null);

//   useEffect(() => {
//     axios.get("http://127.0.0.1:8000/weather/current")
//       .then((r) => setWeather(r.data))
//       .catch(() => setWeather({ temp: 32, humidity: 72, description: "Partly Cloudy", wind: 18, pressure: 1012 }));
//   }, []);

//   return (
//     <div className="page-wrapper">
//       <div className="section-header">
//         <div>
//           <h1 className="section-title">Farmer Dashboard</h1>
//           <p className="section-sub">Good morning, SuDhikshu 🙏 · Thursday, March 26, 2026</p>
//         </div>
//         <button className="btn-secondary">+ Add Field</button>
//       </div>

//       {/* Stats */}
//       <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, marginBottom: 20 }}>
//         <StatCard icon="🌾" label="Active Crops"  value="4"    sub="↑ 1 new this season" accent="var(--leaf)" />
//         <StatCard icon="💧" label="Soil Moisture" value="68%"  sub="Optimal range ✓"     accent="var(--gold)" />
//         <StatCard icon="☁️" label="Rain Forecast" value="12mm" sub="Expected tomorrow"   accent="var(--sky)"  />
//       </div>

//       {/* Quick actions */}
//       <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 24 }}>
//         <QuickAction icon="💬" label="Ask AI"     sub="Get advice"     to="/chatbot" />
//         <QuickAction icon="🌱" label="Crop Guide" sub="Best crops"     to="/crop" />
//         <QuickAction icon="🔍" label="Scan Plant" sub="Detect disease" to="/disease" />
//         <QuickAction icon="📋" label="Schemes"    sub="3 new alerts"   to="/alerts" />
//       </div>

//       <WeatherCard weather={weather} />

//       {/* Tip */}
//       <div style={{
//         background: "linear-gradient(135deg, var(--bark), var(--moss))",
//         borderRadius: "var(--card-radius)", padding: 24, color: "white", marginBottom: 24,
//       }}>
//         <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "1.5px", opacity: 0.7, textTransform: "uppercase", marginBottom: 12 }}>
//           💡 Agri-Sakhi Tip of the Day
//         </div>
//         <p style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 500, lineHeight: 1.55, opacity: 0.95 }}>
//           "In Tamil Nadu's climate, irrigate paddy fields in early morning to reduce evaporation losses by up to 30% during peak summer."
//         </p>
//         <div style={{ fontSize: 12, opacity: 0.55, marginTop: 10 }}>— TNAU Agricultural Advisory</div>
//       </div>

//       {/* Recent alerts */}
//       <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 17, fontWeight: 600, color: "var(--soil)", marginBottom: 14 }}>Recent Alerts</div>
//       <AlertCard type="danger"  icon="🌧️" title="Heavy Rain Alert — Red Warning"   message="Heavy rainfall of 60–80mm expected in Coimbatore district. Drain standing water from fields and check drainage channels." time="1 hour ago · IMD" badgeLabel="Urgent" />
//       <AlertCard type="success" icon="💰" title="PM-KISAN: 19th Installment Released" message="₹2,000 has been credited to 9.2 crore farmer families. Check your registered bank account." time="Yesterday · PM-KISAN Portal" badgeLabel="New" />
//     </div>
//   );
// };

// export default Dashboard;



import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const API_BASE = "http://127.0.0.1:8000";

const Dashboard = () => {
  const [weather, setWeather] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`${API_BASE}/weather/current`)
      .then(res => setWeather(res.data))
      .catch(() => setWeather({ temp: 32, humidity: 72, description: "Partly Cloudy", feelsLike: 36 }));
  }, []);

  const statCards = [
    { icon: "🌾", label: "Active Crops",    value: "4",    sub: "↑ 1 new this season",  color: "#4a7c3f" },
    { icon: "💧", label: "Soil Moisture",   value: "68%",  sub: "Optimal range ✓",      color: "#3a6186" },
    { icon: "☁️", label: "Rain Forecast",   value: "12mm", sub: "Expected tomorrow",     color: "#3a6186" },
  ];

  const quickActions = [
    { icon: "💬", label: "Ask AI",      sub: "Get advice",      to: "/chatbot" },
    { icon: "🌱", label: "Crop Guide",  sub: "Best crops",      to: "/crop"    },
    { icon: "🔍", label: "Scan Plant",  sub: "Detect disease",  to: "/disease" },
    { icon: "📋", label: "Schemes",     sub: "3 new alerts",    to: "/alerts"  },
  ];

  const alerts = [
    { type: "warning", icon: "⚠️", title: "Heavy Rain Alert",             tag: "WEATHER", tagColor: "#e8a030", tagBg: "#fff0c0", msg: "Heavy rainfall of 40–60mm expected in Coimbatore district tomorrow. Secure loose equipment and check drainage.", time: "2 hours ago", border: "#e8a030", bg: "#fffbf0" },
    { type: "success", icon: "✅", title: "PM-KISAN: Next Installment Due", tag: "SCHEME",  tagColor: "#2d4a1e", tagBg: "#d4f5c0", msg: "₹2,000 installment will be credited to your registered bank account within 5 working days.", time: "Yesterday", border: "#4a7c3f", bg: "#f4faf0" },
  ];

  return (
    <div style={{ padding: 28, background: "#faf6ef", minHeight: "100%" }}>

      {/* Header */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, fontWeight: 500, color: "#1a120b" }}>
            Farmer Dashboard
          </h1>
          <p style={{ fontSize: 13, color: "#111111", marginTop: 4 }}>
            Good morning, SuDhikshu🦋🥰 · {new Date().toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
          </p>
        </div>
        <button style={{ background: "#f0e8d8", color: "#2d1f14", border: "none", padding: "10px 20px", borderRadius: 12, fontSize: 13, fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>
          + Add Field
        </button>
      </div>

      {/* Stat cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, marginBottom: 20 }}>
        {statCards.map(({ icon, label, value, sub }) => (
          <div key={label} style={{ background: "white", borderRadius: 20, padding: 20, border: "1px solid rgba(0,0,0,0.06)" }}>
            <div style={{ fontSize: 24, marginBottom: 10 }}>{icon}</div>
            <div style={{ fontSize: 12, color: "#c8bfaa", fontWeight: 500, marginBottom: 4 }}>{label}</div>
            <div style={{ fontSize: 28, fontWeight: 700, color: "#1a120b", lineHeight: 1 }}>{value}</div>
            <div style={{ fontSize: 12, color: "#6db56b", marginTop: 6, fontWeight: 500 }}>{sub}</div>
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 20 }}>
        {quickActions.map(({ icon, label, sub, to }) => (
          <div key={label} onClick={() => navigate(to)} style={{
            background: "white", borderRadius: 20, padding: "18px 14px",
            textAlign: "center", cursor: "pointer",
            border: "1px solid rgba(0,0,0,0.06)", transition: "all 0.2s",
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.1)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}
          >
            <div style={{ fontSize: 28, marginBottom: 8 }}>{icon}</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#1a120b" }}>{label}</div>
            <div style={{ fontSize: 11, color: "#c8bfaa", marginTop: 2 }}>{sub}</div>
          </div>
        ))}
      </div>

      {/* Weather card */}
      <div style={{
        background: "linear-gradient(135deg, #3a6186, #5b8db8)",
        borderRadius: 20, padding: 24, color: "white", marginBottom: 16,
      }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontSize: 13, opacity: 0.75, marginBottom: 4 }}>📍 Sulur, Tamil Nadu · Live Weather</div>
            <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 52, fontWeight: 500, lineHeight: 1, letterSpacing: -2 }}>
              {weather?.temp ?? "—"}°
            </div>
            <div style={{ fontSize: 14, opacity: 0.85, marginTop: 6 }}>
              ☀️ {weather?.description ?? "Loading..."} · Feels like {weather?.feelsLike ?? (weather?.temp ? weather.temp + 4 : "—")}°
            </div>
          </div>
          <div style={{ fontSize: 64 }}>⛅</div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12, marginTop: 18 }}>
          {[
            { val: `${weather?.humidity ?? "—"}%`, lbl: "Humidity" },
            { val: weather?.wind ?? "18km/h",       lbl: "Wind" },
            { val: weather?.pressure ?? "1012",     lbl: "Pressure" },
          ].map(({ val, lbl }) => (
            <div key={lbl} style={{ background: "rgba(255,255,255,0.15)", borderRadius: 10, padding: "10px 12px", textAlign: "center" }}>
              <div style={{ fontSize: 18, fontWeight: 600 }}>{val}</div>
              <div style={{ fontSize: 11, opacity: 0.75, marginTop: 2 }}>{lbl}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Tip card */}
      <div style={{ background: "linear-gradient(135deg, #2d1f14, #2d4a1e)", borderRadius: 20, padding: 24, color: "white", marginBottom: 20 }}>
        <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "1.5px", opacity: 0.7, textTransform: "uppercase", marginBottom: 10 }}>💡 Agri-Sakhi Tip of the Day</div>
        <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 17, fontWeight: 500, lineHeight: 1.6, opacity: 0.95 }}>
          "Irrigate paddy fields in early morning to reduce evaporation losses by up to 30% during peak Tamil Nadu summer."
        </div>
        <div style={{ fontSize: 12, opacity: 0.55, marginTop: 10 }}>— TNAU Agricultural Advisory</div>
      </div>

      {/* Recent alerts */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
        <span style={{ fontSize: 17, fontWeight: 700, color: "#1a120b" }}>Recent Alerts</span>
        <span onClick={() => navigate("/alerts")} style={{ fontSize: 13, color: "#4a7c3f", cursor: "pointer", fontWeight: 500, textDecoration: "underline", textUnderlineOffset: 3 }}>View all →</span>
      </div>
      {alerts.map((a, i) => (
        <div key={i} style={{
          background: a.bg, borderRadius: 16, padding: "16px 20px",
          display: "flex", alignItems: "flex-start", gap: 14,
          borderLeft: `4px solid ${a.border}`, marginBottom: 12,
        }}>
          <div style={{ width: 38, height: 38, borderRadius: 10, background: a.tagBg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>
            {a.icon}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
              <span style={{ fontWeight: 700, fontSize: 14, color: "#1a120b" }}>{a.title}</span>
              <span style={{ fontSize: 10, fontWeight: 700, padding: "3px 10px", borderRadius: 10, background: a.tagBg, color: a.tagColor, letterSpacing: "0.5px" }}>{a.tag}</span>
            </div>
            <p style={{ fontSize: 13, color: "#555", lineHeight: 1.6, margin: 0 }}>{a.msg}</p>
            <div style={{ fontSize: 11, color: "#c8bfaa", marginTop: 6 }}>⏰ {a.time}</div>
          </div>
        </div>
      ))}

    </div>
  );
};

export default Dashboard;