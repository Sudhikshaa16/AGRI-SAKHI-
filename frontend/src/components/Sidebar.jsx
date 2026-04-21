// import React from "react";
// import { Link } from "react-router-dom";
// import {
//   FaRobot,
//   FaSeedling,
//   FaCloudSun,
//   FaBug,
//   FaImage,
//   FaBell
// } from "react-icons/fa";

// const Sidebar = () => {
//   return (
//     <div className="w-64 h-screen bg-gray-900 text-white p-4">

//       <h2 className="text-lg font-bold mb-6">Menu</h2>

//       <ul className="space-y-4">

//         <li>
//           <Link to="/chatbot" className="flex items-center gap-2 hover:text-green-400">
//             <FaRobot /> Chatbot
//           </Link>
//         </li>

//         <li>
//           <Link to="/crop" className="flex items-center gap-2 hover:text-green-400">
//             <FaSeedling /> Crop Recommendation
//           </Link>
//         </li>

//         <li>
//           <Link to="/weather" className="flex items-center gap-2 hover:text-green-400">
//             <FaCloudSun /> Weather Alerts
//           </Link>
//         </li>

//         <li>
//           <Link to="/disease" className="flex items-center gap-2 hover:text-green-400">
//             <FaBug /> Disease Detection
//           </Link>
//         </li>

//         <li>
//           <Link to="/imagegen" className="flex items-center gap-2 hover:text-green-400">
//             <FaImage /> Image Generator
//           </Link>
//         </li>

//         <li>
//           <Link to="/alerts" className="flex items-center gap-2 hover:text-green-400">
//             <FaBell /> Scheme Alerts
//           </Link>
//         </li>

//       </ul>

//     </div>
//   );
// };

// export default Sidebar;




// import React from "react";
// import { Link, useLocation } from "react-router-dom";

// const navItems = [
//   { to: "/",           icon: "🏠", label: "Dashboard" },
//   { to: "/chatbot",    icon: "🤖", label: "AI Chatbot" },
//   { to: "/crop",       icon: "🌾", label: "Crop Recommendation" },
//   { to: "/disease",    icon: "🔬", label: "Disease Detection" },
//   { to: "/fertilizer", icon: "🧪", label: "Fertilizer Guide" },
//   { to: "/imagegen",   icon: "🎨", label: "Image Generator" },
//   { to: "/alerts",     icon: "🔔", label: "Scheme Alerts", badge: "3" },
// ];

// const Sidebar = ({ weatherTemp = 32, weatherDesc = "Partly Cloudy" }) => {
//   const location = useLocation();

//   return (
//     <aside style={{
//       width: 240, minHeight: "calc(100vh - 64px)", background: "var(--bark)",
//       padding: "20px 12px 24px", display: "flex", flexDirection: "column", gap: 2,
//       boxShadow: "4px 0 20px rgba(0,0,0,0.2)", flexShrink: 0,
//       position: "sticky", top: 64, height: "calc(100vh - 64px)", overflowY: "auto"
//     }}>
//       <div style={{
//         fontSize: 10, fontWeight: 600, color: "var(--fog)",
//         letterSpacing: "1.5px", textTransform: "uppercase", padding: "0 12px 12px"
//       }}>Navigation</div>

//       <nav style={{ display: "flex", flexDirection: "column", gap: 2, flex: 1 }}>
//         {navItems.map((item) => {
//           const active = location.pathname === item.to;
//           return (
//             <Link key={item.to} to={item.to} style={{ textDecoration: "none" }}>
//               <div style={{
//                 display: "flex", alignItems: "center", gap: 11,
//                 padding: "11px 14px", borderRadius: "var(--sm-radius)",
//                 cursor: "pointer", transition: "var(--transition)",
//                 color: active ? "var(--lime)" : "var(--fog)",
//                 fontSize: 13.5, fontWeight: active ? 500 : 400,
//                 background: active
//                   ? "linear-gradient(135deg, rgba(109,181,107,0.22), rgba(74,124,63,0.12))"
//                   : "transparent",
//                 position: "relative",
//               }}
//               onMouseEnter={e => { if (!active) e.currentTarget.style.background = "rgba(255,255,255,0.07)"; e.currentTarget.style.color = active ? "var(--lime)" : "var(--cream)"; }}
//               onMouseLeave={e => { e.currentTarget.style.background = active ? "linear-gradient(135deg, rgba(109,181,107,0.22), rgba(74,124,63,0.12))" : "transparent"; e.currentTarget.style.color = active ? "var(--lime)" : "var(--fog)"; }}
//               >
//                 {active && (
//                   <div style={{
//                     position: "absolute", left: 0, top: "20%", height: "60%",
//                     width: 3, background: "var(--lime)", borderRadius: "0 2px 2px 0"
//                   }} />
//                 )}
//                 <span style={{
//                   width: 30, height: 30, borderRadius: 8, display: "flex",
//                   alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0,
//                   background: active ? "rgba(109,181,107,0.2)" : "transparent"
//                 }}>{item.icon}</span>
//                 <span style={{ flex: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
//                   {item.label}
//                 </span>
//                 {item.badge && (
//                   <span style={{
//                     background: "var(--gold)", color: "var(--bark)",
//                     fontSize: 11, fontWeight: 700, padding: "2px 8px", borderRadius: 10
//                   }}>{item.badge}</span>
//                 )}
//               </div>
//             </Link>
//           );
//         })}
//       </nav>

//       {/* Mini weather */}
//       <div style={{ paddingTop: 16, borderTop: "1px solid rgba(255,255,255,0.08)" }}>
//         <div style={{
//           background: "rgba(109,181,107,0.14)", borderRadius: "var(--sm-radius)",
//           padding: 14, border: "1px solid rgba(109,181,107,0.2)"
//         }}>
//           <div style={{ fontSize: 11, fontWeight: 600, color: "var(--lime)", marginBottom: 4 }}>🌦 Today's Forecast</div>
//           <div style={{ fontSize: 26, fontWeight: 600, color: "white", lineHeight: 1.1 }}>{weatherTemp}°C</div>
//           <div style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", marginTop: 3 }}>{weatherDesc} · Sulur</div>
//         </div>
//       </div>
//     </aside>
//   );
// };

// export default Sidebar;



import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FaRobot, FaSeedling, FaBug, FaImage, FaBell, FaHome, FaFlask } from "react-icons/fa";

const navItems = [
  { to: "/",          icon: <FaHome />,     label: "Dashboard" },
  { to: "/chatbot",   icon: <FaRobot />,    label: "AI Chatbot" },
  { to: "/crop",      icon: <FaSeedling />, label: "Crop Recommendation" },
  { to: "/disease",   icon: <FaBug />,      label: "Disease Detection" },
  { to: "/fertilizer",icon: <FaFlask />,   label: "Fertilizer Guide" },
  { to: "/imagegen",  icon: <FaImage />,    label: "Image Generator" },
  { to: "/alerts",    icon: <FaBell />,     label: "Scheme Alerts", badge: 3 },
];

const Sidebar = () => {
  const location = useLocation();

  return (
    <div style={{
      width: 240, minHeight: "calc(100vh - 64px)",
      background: "#2d1f14",
      padding: "20px 12px",
      display: "flex", flexDirection: "column", gap: 2,
      boxShadow: "4px 0 20px rgba(0,0,0,0.2)",
      flexShrink: 0,
    }}>
      <div style={{
        fontSize: 10, fontWeight: 600, color: "#c8bfaa",
        letterSpacing: "1.5px", textTransform: "uppercase",
        padding: "0 12px 14px",
      }}>
        Navigation
      </div>

      {navItems.map(({ to, icon, label, badge }) => {
        const isActive = location.pathname === to ||
          (to !== "/" && location.pathname.startsWith(to));
        return (
          <Link
            key={to}
            to={to}
            style={{ textDecoration: "none" }}
          >
            <div style={{
              display: "flex", alignItems: "center", gap: 12,
              padding: "11px 14px", borderRadius: 12, cursor: "pointer",
              transition: "all 0.2s",
              background: isActive ? "rgba(109,181,107,0.18)" : "transparent",
              color: isActive ? "#6db56b" : "#c8bfaa",
              fontWeight: isActive ? 600 : 400,
              fontSize: 14,
              position: "relative",
              borderLeft: isActive ? "3px solid #6db56b" : "3px solid transparent",
            }}>
              <div style={{
                width: 30, height: 30, borderRadius: 8,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 15,
                background: isActive ? "rgba(109,181,107,0.2)" : "transparent",
              }}>
                {icon}
              </div>
              <span style={{ flex: 1 }}>{label}</span>
              {badge && (
                <span style={{
                  background: "#e8a030", color: "#2d1f14",
                  fontSize: 11, fontWeight: 700,
                  padding: "2px 8px", borderRadius: 10,
                }}>
                  {badge}
                </span>
              )}
            </div>
          </Link>
        );
      })}

      {/* Mini weather widget at bottom */}
      <div style={{ marginTop: "auto", paddingTop: 20, borderTop: "1px solid rgba(255,255,255,0.08)" }}>
        <div style={{
          background: "rgba(109,181,107,0.15)",
          borderRadius: 12,
          padding: 14,
          border: "1px solid rgba(109,181,107,0.2)",
        }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: "#6db56b", letterSpacing: "0.5px", marginBottom: 4 }}>
            🌦 Today's Forecast
          </div>
          <div style={{ fontSize: 22, fontWeight: 700, color: "white" }}>32°C</div>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", marginTop: 2 }}>
            Partly Cloudy · Sulur
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;