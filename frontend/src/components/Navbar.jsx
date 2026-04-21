// import React from "react";
// import { FaLeaf } from "react-icons/fa";

// const Navbar = () => {
//   return (
//     <div className="w-full bg-green-700 text-white flex items-center justify-between px-6 py-3 shadow">
      
//       <div className="flex items-center gap-2 text-xl font-bold">
//         <FaLeaf />
//         Agri-Sakhi
//       </div>

//       <div className="text-sm">
//         AI Farming Assistant
//       </div>

//     </div>
//   );
// };

// export default Navbar;



// import React from "react";

// const Navbar = ({ farmerName = "Ravi", location = "Sulur, Tamil Nadu" }) => {
//   return (
//     <nav style={{
//       background: "linear-gradient(135deg, var(--bark) 0%, var(--moss) 60%, var(--leaf) 100%)",
//       padding: "0 28px", height: 64, display: "flex", alignItems: "center",
//       justifyContent: "space-between", position: "sticky", top: 0, zIndex: 100,
//       boxShadow: "0 4px 20px rgba(26,18,11,0.35)"
//     }}>
//       {/* Brand */}
//       <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
//         <div style={{
//           width: 40, height: 40, background: "var(--lime)", borderRadius: 12,
//           display: "flex", alignItems: "center", justifyContent: "center",
//           fontSize: 22, boxShadow: "0 2px 12px rgba(168,217,110,0.4)", flexShrink: 0
//         }}>🌿</div>
//         <span style={{
//           fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 600,
//           color: "var(--cream)", letterSpacing: "0.3px"
//         }}>Agri-Sakhi</span>
//         <span style={{
//           background: "rgba(168,217,110,0.2)", border: "1px solid rgba(168,217,110,0.4)",
//           color: "var(--lime)", fontSize: 11, fontWeight: 500,
//           padding: "4px 12px", borderRadius: 20, letterSpacing: "0.5px"
//         }}>AI Assistant</span>
//       </div>

//       {/* Right */}
//       <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
//         <span style={{ fontSize: 13, color: "rgba(255,255,255,0.65)", display: "flex", alignItems: "center", gap: 5 }}>
//           📍 {location}
//         </span>
//         <div style={{ width: 1, height: 24, background: "rgba(255,255,255,0.2)" }} />
//         <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
//           <div style={{
//             width: 36, height: 36, background: "var(--gold)", borderRadius: "50%",
//             display: "flex", alignItems: "center", justifyContent: "center",
//             fontSize: 15, fontWeight: 700, color: "var(--bark)"
//           }}>{farmerName.charAt(0)}</div>
//           <div>
//             <div style={{ fontSize: 13, fontWeight: 600, color: "white", lineHeight: 1.2 }}>{farmerName}</div>
//             <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)" }}>Farmer</div>
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;


import React from "react";
import { FaLeaf } from "react-icons/fa";

const Navbar = () => {
  return (
    <div style={{
      width: "100%",
      background: "linear-gradient(135deg, #2d1f14 0%, #2d4a1e 60%, #4a7c3f 100%)",
      color: "white",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 28px",
      height: "64px",
      position: "sticky",
      top: 0,
      zIndex: 100,
      boxShadow: "0 4px 20px rgba(26,18,11,0.35)",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div style={{
          width: 40, height: 40,
          background: "#a8d96e",
          borderRadius: 12,
          display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: "0 2px 12px rgba(168,217,110,0.4)",
          fontSize: 20,
        }}>
          <FaLeaf color="#2d4a1e" />
        </div>
        <span style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 22, fontWeight: 600,
          letterSpacing: "0.3px",
        }}>
          Agri-Sakhi
        </span>
        <span style={{
          background: "rgba(168,217,110,0.2)",
          border: "1px solid rgba(168,217,110,0.4)",
          color: "#a8d96e",
          fontSize: 12, fontWeight: 500,
          padding: "4px 12px", borderRadius: 20,
          letterSpacing: "0.5px",
        }}>
          AI Assistant
        </span>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <span style={{ fontSize: 13, color: "rgba(255,255,255,0.7)" }}>
          📍 Sulur, Tamil Nadu
        </span>
        <div style={{
          width: 36, height: 36, background: "#e8a030",
          borderRadius: "50%", display: "flex", alignItems: "center",
          justifyContent: "center", fontWeight: 700, fontSize: 15, color: "#2d1f14",
        }}>
          R
        </div>
      </div>
    </div>
  );
};

export default Navbar;