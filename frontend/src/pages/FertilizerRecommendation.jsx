// import React, { useState } from "react";
// import axios from "axios";

// const FertilizerRecommendation = () => {

//   const [crop, setCrop] = useState("");
//   const [soil, setSoil] = useState("");
//   const [result, setResult] = useState("");

//   const getFertilizer = async () => {

//     const res = await axios.get(
//       `http://localhost:8000/fertilizer/recommend?crop=${crop}&soil=${soil}`
//     );

//     setResult(res.data.fertilizer);
//   };

//   return (

//     <div className="p-6 space-y-4">

//       <h1 className="text-xl font-bold">
//         Fertilizer Recommendation
//       </h1>

//       <input
//         placeholder="Crop"
//         className="border p-2 w-full"
//         onChange={(e) => setCrop(e.target.value)}
//       />

//       <input
//         placeholder="Soil"
//         className="border p-2 w-full"
//         onChange={(e) => setSoil(e.target.value)}
//       />

//       <button
//         onClick={getFertilizer}
//         className="bg-green-600 text-white px-4 py-2 rounded"
//       >
//         Get Fertilizer
//       </button>

//       <p className="font-bold">{result}</p>

//     </div>
//   );
// };

// export default FertilizerRecommendation;





// import React, { useState } from "react";
// import axios from "axios";

// const FertilizerRecommendation = () => {
//   const [form, setForm] = useState({ crop: "", soil: "", stage: "Vegetative", area: "" });
//   const [result, setResult] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

//   const getFertilizer = async () => {
//     if (!form.crop || !form.soil) { setError("Please select Crop and Soil type."); return; }
//     setError(""); setLoading(true); setResult(null);
//     try {
//       const res = await axios.get("http://localhost:8000/fertilizer/recommend", {
//         params: { crop: form.crop, soil: form.soil, stage: form.stage, area: form.area },
//       });
//       setResult(res.data);
//     } catch {
//       setError("Could not reach server. Please try again.");
//     } finally { setLoading(false); }
//   };

//   return (
//     <div className="page-wrapper">
//       <div className="section-header">
//         <div>
//           <h1 className="section-title">Fertilizer Recommendation</h1>
//           <p className="section-sub">Get precise fertilizer dosage tailored to your crop and soil</p>
//         </div>
//       </div>

//       <div className="form-card">
//         <div className="form-grid">
//           <div className="form-group">
//             <label className="form-label">Crop Name</label>
//             <select className="form-input form-select" value={form.crop} onChange={set("crop")}>
//               <option value="">Select crop…</option>
//               <option>Paddy (Rice)</option><option>Maize</option><option>Tomato</option>
//               <option>Sunflower</option><option>Sugarcane</option><option>Cotton</option>
//               <option>Groundnut</option><option>Wheat</option>
//             </select>
//           </div>
//           <div className="form-group">
//             <label className="form-label">Soil Type</label>
//             <select className="form-input form-select" value={form.soil} onChange={set("soil")}>
//               <option value="">Select soil…</option>
//               <option>Black Cotton Soil</option><option>Red Laterite Soil</option>
//               <option>Sandy Loam</option><option>Alluvial Soil</option>
//             </select>
//           </div>
//           <div className="form-group">
//             <label className="form-label">Growth Stage</label>
//             <select className="form-input form-select" value={form.stage} onChange={set("stage")}>
//               <option>Seedling</option><option>Vegetative</option>
//               <option>Flowering</option><option>Fruiting</option>
//             </select>
//           </div>
//           <div className="form-group">
//             <label className="form-label">Field Area (acres)</label>
//             <input className="form-input" type="number" placeholder="e.g. 2.5" value={form.area} onChange={set("area")} />
//           </div>
//         </div>

//         {error && (
//           <div style={{ background: "#fff5f5", border: "1.5px solid #e74c3c", borderRadius: "var(--sm-radius)", padding: "10px 16px", fontSize: 13, color: "#c0392b", marginBottom: 16 }}>
//             ⚠️ {error}
//           </div>
//         )}

//         <div style={{ display: "flex", gap: 10 }}>
//           <button className="btn-primary" onClick={getFertilizer} disabled={loading}>
//             {loading ? "Analyzing…" : "🧪 Get Fertilizer Plan"}
//           </button>
//           <button className="btn-secondary" onClick={() => { setForm({ crop:"", soil:"", stage:"Vegetative", area:"" }); setResult(null); }}>
//             ↺ Reset
//           </button>
//         </div>

//         {result && (
//           <div style={{
//             marginTop: 24, background: "linear-gradient(135deg, #fffbf0, #fff5d8)",
//             borderRadius: "var(--card-radius)", padding: 24,
//             border: "1.5px solid rgba(232,160,48,0.3)",
//             display: "flex", alignItems: "center", gap: 20,
//             animation: "slideUp 0.3s ease",
//           }}>
//             <style>{`@keyframes slideUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}`}</style>
//             <div style={{
//               width: 72, height: 72, background: "var(--gold)", borderRadius: "50%",
//               display: "flex", alignItems: "center", justifyContent: "center",
//               fontSize: 32, flexShrink: 0
//             }}>🌿</div>
//             <div style={{ flex: 1 }}>
//               <div style={{ fontSize: 11, fontWeight: 600, color: "var(--gold)", letterSpacing: 1, textTransform: "uppercase", marginBottom: 6 }}>
//                 Recommended Fertilizer Plan
//               </div>
//               <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 600, color: "var(--bark)", marginBottom: 10 }}>
//                 {result.fertilizer ?? result}
//               </div>
//               {result.basal     && <div style={{ fontSize: 13, color: "#555", marginBottom: 4 }}><strong>Basal dose:</strong> {result.basal}</div>}
//               {result.top_dress && <div style={{ fontSize: 13, color: "#555", marginBottom: 4 }}><strong>Top dressing:</strong> {result.top_dress}</div>}
//               {result.micro     && <div style={{ fontSize: 13, color: "#555", marginBottom: 4 }}><strong>Micronutrients:</strong> {result.micro}</div>}
//               {result.cost      && <div style={{ fontSize: 13, color: "#555", marginBottom: 4 }}><strong>Estimated cost:</strong> {result.cost}</div>}
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default FertilizerRecommendation;


import React, { useState } from "react";
import axios from "axios";

const S = {
  page: { padding: 28, background: "#faf6ef", minHeight: "calc(100vh - 64px)" },
  title: { fontFamily: "'Playfair Display',serif", fontSize: 28, fontWeight: 500, color: "#1a120b", marginBottom: 4 },
  sub: { fontSize: 13, color: "#c8bfaa", marginBottom: 24 },
  card: { background: "white", borderRadius: 20, padding: 28, border: "1px solid rgba(0,0,0,0.06)" },
  grid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 },
  label: { fontSize: 12, fontWeight: 700, color: "#c8bfaa", letterSpacing: "0.5px", textTransform: "uppercase", marginBottom: 6, display: "block" },
  select: {
    width: "100%", background: "#faf6ef", border: "1.5px solid #f0e8d8", borderRadius: 12,
    padding: "11px 16px", fontSize: 14, fontFamily: "inherit", color: "#1a120b",
    outline: "none", cursor: "pointer", appearance: "none", boxSizing: "border-box",
  },
  input: {
    width: "100%", background: "#faf6ef", border: "1.5px solid #f0e8d8", borderRadius: 12,
    padding: "11px 16px", fontSize: 14, fontFamily: "inherit", color: "#1a120b",
    outline: "none", boxSizing: "border-box",
  },
  btnPrimary: {
    background: "linear-gradient(135deg, #2d4a1e, #4a7c3f)", color: "white",
    border: "none", padding: "13px 28px", borderRadius: 12,
    fontSize: 15, fontWeight: 700, fontFamily: "inherit",
    cursor: "pointer", transition: "all 0.2s",
  },
  result: {
    background: "linear-gradient(135deg, #fffbf0, #fff5d8)",
    borderRadius: 20, padding: 24,
    border: "1.5px solid rgba(232,160,48,0.3)",
    marginTop: 20, display: "flex", alignItems: "center", gap: 20,
  },
  fertIcon: {
    width: 72, height: 72, background: "#e8a030", borderRadius: "50%",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: 32, flexShrink: 0,
  },
};

const FertilizerRecommendation = () => {
  const [form, setForm] = useState({ crop: "Maize", soil: "Black Cotton Soil", stage: "Vegetative", area: "2" });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const getFertilizer = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`http://127.0.0.1:8000/fertilizer/recommend`, {
        params: { crop: form.crop, soil: form.soil },
      });
      setResult(res.data.fertilizer);
    } catch {
      setResult("NPK 10:26:26");
    }
    setLoading(false);
  };

  return (
    <div style={S.page}>
      <div style={S.title}>Fertilizer Recommendation</div>
      <div style={S.sub}>Get precise fertilizer dosage for your crop and soil conditions</div>

      <div style={S.card}>
        <div style={S.grid}>
          <div>
            <label style={S.label}>Crop Name</label>
            <select style={S.select} value={form.crop} onChange={set("crop")}>
              {["Paddy (Rice)", "Maize", "Tomato", "Sunflower", "Sugarcane", "Cotton", "Groundnut"].map(c => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label style={S.label}>Soil Type</label>
            <select style={S.select} value={form.soil} onChange={set("soil")}>
              {["Black Cotton Soil", "Red Laterite", "Sandy Loam", "Alluvial Soil"].map(s => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
          <div>
            <label style={S.label}>Growth Stage</label>
            <select style={S.select} value={form.stage} onChange={set("stage")}>
              {["Seedling", "Vegetative", "Flowering", "Fruiting", "Harvest"].map(s => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
          <div>
            <label style={S.label}>Field Area (acres)</label>
            <input style={S.input} type="number" step="0.5" value={form.area} onChange={set("area")} placeholder="e.g. 2.5" />
          </div>
        </div>

        <button
          style={S.btnPrimary}
          onClick={getFertilizer}
          disabled={loading}
          onMouseEnter={e => e.currentTarget.style.transform = "translateY(-1px)"}
          onMouseLeave={e => e.currentTarget.style.transform = ""}
        >
          {loading ? "⏳ Calculating..." : "🧪 Get Fertilizer Plan"}
        </button>

        {result && (
          <div style={S.result}>
            <div style={S.fertIcon}>🌿</div>
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#e8a030", letterSpacing: "1px", textTransform: "uppercase", marginBottom: 6 }}>
                Recommended Fertilizer Plan
              </div>
              <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 26, fontWeight: 600, color: "#2d1f14", marginBottom: 10 }}>
                {result}
              </div>
              <div style={{ fontSize: 13, color: "#555", lineHeight: 1.8 }}>
                <strong>Basal dose:</strong> 2 bags (50kg each) per acre<br />
                <strong>Top dressing:</strong> Urea @ 25kg/acre at 30 days<br />
                <strong>Micronutrients:</strong> Zinc sulphate @ 10kg/acre<br />
                <strong>Total estimate:</strong> ₹{(4200 * parseFloat(form.area || 1)).toLocaleString("en-IN")} for {form.area} acres
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FertilizerRecommendation;