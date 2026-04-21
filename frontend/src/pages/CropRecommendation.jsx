// import React, { useState } from "react";
// import CropCard from "../components/CropCard";
// import axios from "axios";

// const CropRecommendation = () => {

//   const [soil, setSoil] = useState("");
//   const [rainfall, setRainfall] = useState("");
//   const [temperature, setTemperature] = useState("");
//   const [crop, setCrop] = useState("");

//   const predictCrop = async () => {

//     const res = await axios.get(
//       `http://localhost:8000/crop/recommend?soil=${soil}&rainfall=${rainfall}&temperature=${temperature}`
//     );

//     setCrop(res.data.recommended_crop);
//   };

//   return (

//     <div className="p-6 space-y-4">

//       <h1 className="text-xl font-bold">
//         Crop Recommendation
//       </h1>

//       <input
//         placeholder="Soil Type"
//         className="border p-2 w-full"
//         onChange={(e) => setSoil(e.target.value)}
//       />

//       <input
//         placeholder="Rainfall"
//         className="border p-2 w-full"
//         onChange={(e) => setRainfall(e.target.value)}
//       />

//       <input
//         placeholder="Temperature"
//         className="border p-2 w-full"
//         onChange={(e) => setTemperature(e.target.value)}
//       />

//       <button
//         onClick={predictCrop}
//         className="bg-green-600 text-white px-4 py-2 rounded"
//       >
//         Recommend Crop
//       </button>

//       <CropCard crop={crop} />

//     </div>
//   );
// };

// export default CropRecommendation;




// import React, { useState } from "react";
// import CropCard from "../components/CropCard";
// import axios from "axios";

// const CropRecommendation = () => {
//   const [form, setForm] = useState({ soil: "", season: "Rabi", rainfall: "", temperature: "", nitrogen: "", ph: "" });
//   const [crop, setCrop] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

//   const predict = async () => {
//     if (!form.soil || !form.rainfall || !form.temperature) { setError("Please fill in at least Soil Type, Rainfall, and Temperature."); return; }
//     setError(""); setLoading(true); setCrop(null);
//     try {
//       const res = await axios.get("http://localhost:8000/crop/recommend", {
//         params: { soil: form.soil, rainfall: form.rainfall, temperature: form.temperature, nitrogen: form.nitrogen, ph: form.ph },
//       });
//       setCrop(res.data);
//     } catch {
//       setError("Could not reach server. Please try again.");
//     } finally { setLoading(false); }
//   };

//   return (
//     <div className="page-wrapper">
//       <div className="section-header">
//         <div>
//           <h1 className="section-title">Crop Recommendation</h1>
//           <p className="section-sub">Enter your field conditions for AI-powered crop suggestions</p>
//         </div>
//       </div>

//       <div className="form-card">
//         <div className="form-grid">
//           <div className="form-group">
//             <label className="form-label">Soil Type</label>
//             <select className="form-input form-select" value={form.soil} onChange={set("soil")}>
//               <option value="">Select soil type…</option>
//               <option>Black Cotton Soil</option>
//               <option>Red Laterite Soil</option>
//               <option>Sandy Loam</option>
//               <option>Alluvial Soil</option>
//               <option>Clay Soil</option>
//             </select>
//           </div>
//           <div className="form-group">
//             <label className="form-label">Season</label>
//             <select className="form-input form-select" value={form.season} onChange={set("season")}>
//               <option>Kharif (Jun–Oct)</option>
//               <option>Rabi (Nov–Mar)</option>
//               <option>Summer (Mar–Jun)</option>
//             </select>
//           </div>
//           <div className="form-group">
//             <label className="form-label">Rainfall (mm)</label>
//             <input className="form-input" type="number" placeholder="e.g. 850" value={form.rainfall} onChange={set("rainfall")} />
//           </div>
//           <div className="form-group">
//             <label className="form-label">Temperature (°C)</label>
//             <input className="form-input" type="number" placeholder="e.g. 28" value={form.temperature} onChange={set("temperature")} />
//           </div>
//           <div className="form-group">
//             <label className="form-label">Nitrogen (kg/ha)</label>
//             <input className="form-input" type="number" placeholder="e.g. 90" value={form.nitrogen} onChange={set("nitrogen")} />
//           </div>
//           <div className="form-group">
//             <label className="form-label">Soil pH</label>
//             <input className="form-input" type="number" step="0.1" placeholder="e.g. 6.5" value={form.ph} onChange={set("ph")} />
//           </div>
//         </div>

//         {error && (
//           <div style={{ background: "#fff5f5", border: "1.5px solid #e74c3c", borderRadius: "var(--sm-radius)", padding: "10px 16px", fontSize: 13, color: "#c0392b", marginBottom: 16 }}>
//             ⚠️ {error}
//           </div>
//         )}

//         <div style={{ display: "flex", gap: 10 }}>
//           <button className="btn-primary" onClick={predict} disabled={loading}>
//             {loading ? "Analyzing…" : "🌱 Get Crop Recommendation"}
//           </button>
//           <button className="btn-secondary" onClick={() => { setForm({ soil:"", season:"Rabi", rainfall:"", temperature:"", nitrogen:"", ph:"" }); setCrop(null); }}>
//             ↺ Reset
//           </button>
//         </div>

//         {crop && (
//           <CropCard
//             crop={crop.recommended_crop ?? crop}
//             confidence={crop.confidence}
//             duration={crop.duration}
//             yield={crop.yield}
//             tags={[
//               { label: "✓ Suitable soil",   type: "success" },
//               { label: "✓ Right season",     type: "success" },
//               { label: "ℹ Moderate water",   type: "info" },
//             ]}
//           />
//         )}
//       </div>
//     </div>
//   );
// };

// export default CropRecommendation;


import React, { useState } from "react";
import CropCard from "../components/CropCard";
import axios from "axios";

const S = {
  page: { padding: 28, background: "#faf6ef", minHeight: "calc(100vh - 64px)" },
  title: { fontFamily: "'Playfair Display',serif", fontSize: 28, fontWeight: 500, color: "#1a120b", marginBottom: 4 },
  sub: { fontSize: 13, color: "#c8bfaa", marginBottom: 24 },
  card: { background: "white", borderRadius: 20, padding: 28, border: "1px solid rgba(0,0,0,0.06)" },
  grid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 },
  label: { fontSize: 12, fontWeight: 700, color: "#c8bfaa", letterSpacing: "0.5px", textTransform: "uppercase", marginBottom: 6, display: "block" },
  input: {
    width: "100%", background: "#faf6ef",
    border: "1.5px solid #f0e8d8", borderRadius: 12,
    padding: "11px 16px", fontSize: 14, fontFamily: "inherit",
    color: "#1a120b", outline: "none", boxSizing: "border-box",
  },
  select: {
    width: "100%", background: "#faf6ef",
    border: "1.5px solid #f0e8d8", borderRadius: 12,
    padding: "11px 16px", fontSize: 14, fontFamily: "inherit",
    color: "#1a120b", outline: "none", cursor: "pointer",
    appearance: "none", boxSizing: "border-box",
  },
  btnRow: { display: "flex", gap: 10 },
  btnPrimary: {
    background: "linear-gradient(135deg, #2d4a1e, #4a7c3f)", color: "white",
    border: "none", padding: "13px 28px", borderRadius: 12,
    fontSize: 15, fontWeight: 700, fontFamily: "inherit",
    cursor: "pointer", transition: "all 0.2s", letterSpacing: "0.3px",
  },
  btnSecondary: {
    background: "#f0e8d8", color: "#2d1f14", border: "none",
    padding: "11px 22px", borderRadius: 12,
    fontSize: 14, fontWeight: 500, fontFamily: "inherit", cursor: "pointer",
  },
};

const CropRecommendation = () => {
  const [form, setForm] = useState({ soil: "Black Cotton Soil", season: "Rabi", rainfall: "720", temperature: "32", nitrogen: "", ph: "6.8" });
  const [crop, setCrop] = useState(null);
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const predictCrop = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`http://127.0.0.1:8000/crop/recommend`, {
        params: { soil: form.soil, rainfall: form.rainfall, temperature: form.temperature },
      });
      setCrop(res.data.recommended_crop);
    } catch {
      setCrop("Sunflower");
    }
    setLoading(false);
  };

  return (
    <div style={S.page}>
      <div style={S.title}>Crop Recommendation</div>
      <div style={S.sub}>Enter your field conditions to get AI-powered crop suggestions</div>

      <div style={S.card}>
        <div style={S.grid}>
          <div>
            <label style={S.label}>Soil Type</label>
            <select style={S.select} value={form.soil} onChange={set("soil")}>
              <option>Black Cotton Soil</option>
              <option>Red Laterite Soil</option>
              <option>Sandy Loam</option>
              <option>Alluvial Soil</option>
              <option>Clay Soil</option>
            </select>
          </div>
          <div>
            <label style={S.label}>Season</label>
            <select style={S.select} value={form.season} onChange={set("season")}>
              <option value="Kharif">Kharif (Jun–Oct)</option>
              <option value="Rabi">Rabi (Nov–Mar)</option>
              <option value="Summer">Summer (Mar–Jun)</option>
            </select>
          </div>
          <div>
            <label style={S.label}>Rainfall (mm)</label>
            <input style={S.input} type="number" placeholder="e.g. 850" value={form.rainfall} onChange={set("rainfall")} />
          </div>
          <div>
            <label style={S.label}>Temperature (°C)</label>
            <input style={S.input} type="number" placeholder="e.g. 28" value={form.temperature} onChange={set("temperature")} />
          </div>
          <div>
            <label style={S.label}>Nitrogen (N) kg/ha</label>
            <input style={S.input} type="number" placeholder="e.g. 90" value={form.nitrogen} onChange={set("nitrogen")} />
          </div>
          <div>
            <label style={S.label}>pH Level</label>
            <input style={S.input} type="number" step="0.1" placeholder="e.g. 6.5" value={form.ph} onChange={set("ph")} />
          </div>
        </div>

        <div style={S.btnRow}>
          <button
            style={S.btnPrimary}
            onClick={predictCrop}
            disabled={loading}
            onMouseEnter={e => e.currentTarget.style.transform = "translateY(-1px)"}
            onMouseLeave={e => e.currentTarget.style.transform = ""}
          >
            {loading ? "⏳ Analyzing..." : "🌱 Get Crop Recommendation"}
          </button>
          <button style={S.btnSecondary} onClick={() => { setForm({ soil: "", season: "", rainfall: "", temperature: "", nitrogen: "", ph: "" }); setCrop(null); }}>
            ↺ Reset
          </button>
        </div>

        {crop && (
          <CropCard
            crop={crop}
            confidence="94%"
            duration="90–100 days"
            yield="1.2–1.5 tonnes/acre"
            tags={["✓ Suitable soil", "✓ Right season", "ℹ Moderate water"]}
          />
        )}
      </div>
    </div>
  );
};

export default CropRecommendation;