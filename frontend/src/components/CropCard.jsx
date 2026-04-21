// import React from "react";

// const CropCard = ({ crop }) => {

//   if (!crop) return null;

//   return (
//     <div className="bg-green-100 p-4 rounded shadow">

//       <h3 className="font-bold text-lg">
//         Recommended Crop
//       </h3>

//       <p className="text-xl mt-2">
//         {crop}
//       </p>

//     </div>
//   );
// };

// export default CropCard;

import React from "react";

const emojiMap = { sunflower:"🌻", rice:"🌾", paddy:"🌾", maize:"🌽", corn:"🌽", tomato:"🍅", brinjal:"🍆", cotton:"🌸", sugarcane:"🎋", groundnut:"🥜", wheat:"🌾", soybean:"🫘" };

const getEmoji = (crop = "") => {
  const lower = crop.toLowerCase();
  return Object.entries(emojiMap).find(([k]) => lower.includes(k))?.[1] ?? "🌱";
};

const tagStyle = (type) => {
  const styles = {
    success: { background: "#d4f5c0", color: "var(--moss)" },
    info:    { background: "var(--mist)", color: "var(--sky)" },
    warning: { background: "#fff0c0", color: "#8b6000" },
  };
  return styles[type] ?? styles.success;
};

const CropCard = ({ crop, confidence, duration, yield: yieldInfo, tags = [] }) => {
  if (!crop) return null;

  return (
    <div style={{
      background: "linear-gradient(135deg, #f4faf0, #eaf5e0)",
      borderRadius: "var(--card-radius)", padding: 24,
      border: "1.5px solid rgba(74,124,63,0.2)",
      display: "flex", alignItems: "center", gap: 20,
      boxShadow: "var(--shadow-sm)", marginTop: 20,
      animation: "slideUp 0.3s ease",
    }}>
      <style>{`@keyframes slideUp { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }`}</style>

      <div style={{ fontSize: 56, lineHeight: 1, flexShrink: 0 }}>{getEmoji(crop)}</div>

      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 11, fontWeight: 600, color: "var(--leaf)", letterSpacing: 1, textTransform: "uppercase", marginBottom: 4 }}>
          AI Recommended Crop
        </div>
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 30, fontWeight: 600, color: "var(--moss)" }}>
          {crop}
        </div>

        {(confidence || duration || yieldInfo) && (
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap", fontSize: 13, color: "#555", marginTop: 8 }}>
            {confidence && <span>Confidence: <strong>{confidence}</strong></span>}
            {duration   && <span>⏱ {duration}</span>}
            {yieldInfo  && <span>📦 {yieldInfo}</span>}
          </div>
        )}

        {tags.length > 0 && (
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12 }}>
            {tags.map((tag, i) => (
              <span key={i} style={{
                fontSize: 11, fontWeight: 600, padding: "4px 12px", borderRadius: 20,
                ...tagStyle(tag.type ?? "success")
              }}>{tag.label}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CropCard;
