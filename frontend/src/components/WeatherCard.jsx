// import React from "react";

// const WeatherCard = ({ weather }) => {

//   if (!weather) return null;

//   return (
//     <div className="bg-blue-100 p-4 rounded shadow">

//       <h3 className="font-bold text-lg">Weather</h3>

//       <p>Temperature: {weather.temp}°C</p>
//       <p>Humidity: {weather.humidity}%</p>
//       <p>Condition: {weather.description}</p>

//     </div>
//   );
// };

// export default WeatherCard;





// import React from "react";

// const conditionEmoji = (desc = "") => {
//   const d = desc.toLowerCase();
//   if (d.includes("rain") || d.includes("shower")) return "🌧️";
//   if (d.includes("storm") || d.includes("thunder")) return "⛈️";
//   if (d.includes("cloud")) return "⛅";
//   if (d.includes("sunny") || d.includes("clear")) return "☀️";
//   if (d.includes("fog") || d.includes("mist")) return "🌫️";
//   return "🌤️";
// };

// const WeatherCard = ({ weather }) => {
//   if (!weather) return (
//     <div style={{
//       background: "linear-gradient(135deg, var(--sky), var(--water))",
//       borderRadius: "var(--card-radius)", padding: "24px 28px",
//       minHeight: 160, display: "flex", alignItems: "center", justifyContent: "center",
//       boxShadow: "var(--shadow-md)"
//     }}>
//       <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 14 }}>Loading weather…</div>
//     </div>
//   );

//   return (
//     <div style={{
//       background: "linear-gradient(135deg, var(--sky) 0%, var(--water) 55%, #4a9dc7 100%)",
//       borderRadius: "var(--card-radius)", padding: "24px 28px",
//       color: "white", display: "flex", alignItems: "center",
//       justifyContent: "space-between", gap: 20, boxShadow: "var(--shadow-md)", marginBottom: 20,
//     }}>
//       <div style={{ flex: 1 }}>
//         <div style={{ fontSize: 12, opacity: 0.7, marginBottom: 4 }}>Sulur, Tamil Nadu · Live</div>
//         <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 56, fontWeight: 500, lineHeight: 1, letterSpacing: -2 }}>
//           {weather.temp}°
//         </div>
//         <div style={{ fontSize: 14, opacity: 0.85, marginTop: 6 }}>
//           {conditionEmoji(weather.description)} {weather.description}
//           {weather.feelsLike && ` · Feels like ${weather.feelsLike}°`}
//         </div>

//         <div style={{ display: "flex", gap: 12, marginTop: 18, flexWrap: "wrap" }}>
//           {[
//             { val: `${weather.humidity}%`, lbl: "Humidity" },
//             weather.wind     ? { val: `${weather.wind} km/h`, lbl: "Wind" }     : null,
//             weather.pressure ? { val: `${weather.pressure}`, lbl: "Pressure" }  : null,
//           ].filter(Boolean).map((s, i) => (
//             <div key={i} style={{
//               background: "rgba(255,255,255,0.15)", borderRadius: 10,
//               padding: "10px 14px", textAlign: "center", minWidth: 80
//             }}>
//               <div style={{ fontSize: 17, fontWeight: 600 }}>{s.val}</div>
//               <div style={{ fontSize: 11, opacity: 0.7, marginTop: 3 }}>{s.lbl}</div>
//             </div>
//           ))}
//         </div>
//       </div>

//       <div style={{ fontSize: 80, lineHeight: 1, flexShrink: 0 }}>
//         {conditionEmoji(weather.description)}
//       </div>
//     </div>
//   );
// };

// export default WeatherCard;



import React from "react";

const WeatherCard = ({ weather }) => {
  const data = weather || {
    temp: 32, humidity: 72, description: "Partly Cloudy",
    wind: "18km/h", pressure: "1012 hPa", feelsLike: 36,
  };

  return (
    <div style={{
      background: "linear-gradient(135deg, #3a6186 0%, #5b8db8 50%, #4a9dc7 100%)",
      borderRadius: 20,
      padding: 24,
      color: "white",
      marginBottom: 16,
    }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontSize: 13, opacity: 0.75, marginBottom: 4 }}>
            📍 Sulur, Tamil Nadu · Live Weather
          </div>
          <div style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 56, fontWeight: 500, lineHeight: 1, letterSpacing: -2,
          }}>
            {data.temp}°
          </div>
          <div style={{ fontSize: 15, opacity: 0.85, marginTop: 6 }}>
            ☀️ {data.description} · Feels like {data.feelsLike || data.temp + 4}°
          </div>
        </div>
        <div style={{ fontSize: 72, lineHeight: 1 }}>⛅</div>
      </div>
      <div style={{
        display: "grid", gridTemplateColumns: "repeat(3,1fr)",
        gap: 12, marginTop: 20,
      }}>
        {[
          { val: `${data.humidity}%`, lbl: "Humidity" },
          { val: data.wind || "18km/h", lbl: "Wind" },
          { val: data.pressure || "1012", lbl: "Pressure" },
        ].map(({ val, lbl }) => (
          <div key={lbl} style={{
            background: "rgba(255,255,255,0.15)",
            borderRadius: 10, padding: "10px 12px", textAlign: "center",
          }}>
            <div style={{ fontSize: 18, fontWeight: 600 }}>{val}</div>
            <div style={{ fontSize: 11, opacity: 0.75, marginTop: 2 }}>{lbl}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeatherCard;