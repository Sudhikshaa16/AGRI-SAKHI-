// import React, { useState } from "react";
// import axios from "axios";

// const SAMPLE_PROMPTS = [
//   "Healthy rice paddy field at golden sunrise",
//   "Farmer spraying crops in green field",
//   "Drip irrigation system in tomato farm",
//   "Aerial view of sunflower farm Tamil Nadu",
// ];

// const ImageGenerator = () => {
//   const [prompt, setPrompt] = useState("");
//   const [images, setImages] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const generate = async () => {
//     if (!prompt.trim()) { setError("Please enter a prompt."); return; }
//     setError(""); setLoading(true);
//     try {
//       const res = await axios.get("http://127.0.0.1:8000/image/generate", { params: { prompt } });
//       const url = "http://127.0.0.1:8000/" + res.data.image_path;
//       setImages((prev) => [{ url, prompt }, ...prev].slice(0, 6));
//     } catch {
//       setError("Could not generate image. Please try again.");
//     } finally { setLoading(false); }
//   };

//   return (
//     <div className="page-wrapper">
//       <div className="section-header">
//         <div>
//           <h1 className="section-title">AI Image Generator</h1>
//           <p className="section-sub">Generate farming visuals, crop guides, and educational images</p>
//         </div>
//       </div>

//       {/* Prompt bar */}
//       <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
//         <input
//           className="form-input"
//           value={prompt}
//           onChange={(e) => setPrompt(e.target.value)}
//           onKeyDown={(e) => e.key === "Enter" && generate()}
//           placeholder="Describe the farming image you want… e.g. 'healthy paddy field at sunrise'"
//           style={{ flex: 1, borderRadius: "var(--card-radius)", padding: "14px 20px", fontSize: 15 }}
//         />
//         <button className="btn-primary" onClick={generate} disabled={loading} style={{ whiteSpace: "nowrap" }}>
//           {loading ? "Generating…" : "✨ Generate"}
//         </button>
//       </div>

//       {/* Sample prompts */}
//       <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 24 }}>
//         {SAMPLE_PROMPTS.map((p, i) => (
//           <button key={i} onClick={() => setPrompt(p)} style={{
//             background: "white", border: "1.5px solid var(--parchment)",
//             borderRadius: 20, padding: "6px 14px", fontSize: 12,
//             color: "var(--fog)", cursor: "pointer", transition: "var(--transition)",
//             fontFamily: "'DM Sans', sans-serif",
//           }}
//           onMouseEnter={e => { e.target.style.borderColor = "var(--leaf)"; e.target.style.color = "var(--leaf)"; }}
//           onMouseLeave={e => { e.target.style.borderColor = "var(--parchment)"; e.target.style.color = "var(--fog)"; }}
//           >💡 {p}</button>
//         ))}
//       </div>

//       {error && (
//         <div style={{ background: "#fff5f5", border: "1.5px solid #e74c3c", borderRadius: "var(--sm-radius)", padding: "10px 16px", fontSize: 13, color: "#c0392b", marginBottom: 16 }}>
//           ⚠️ {error}
//         </div>
//       )}

//       {loading && (
//         <div style={{ background: "white", borderRadius: "var(--card-radius)", padding: 40, textAlign: "center", boxShadow: "var(--shadow-sm)", marginBottom: 24 }}>
//           <div style={{ fontSize: 40, marginBottom: 12 }}>🎨</div>
//           <div style={{ fontSize: 15, fontWeight: 600, color: "var(--soil)", marginBottom: 6 }}>Generating your image…</div>
//           <div style={{ fontSize: 13, color: "var(--fog)" }}>This may take a few seconds</div>
//         </div>
//       )}

//       {images.length > 0 && (
//         <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 16 }}>
//           {images.map((img, i) => (
//             <div key={i} style={{ borderRadius: "var(--card-radius)", overflow: "hidden", boxShadow: "var(--shadow-sm)", position: "relative", cursor: "pointer" }}>
//               <img src={img.url} alt={img.prompt} style={{ width: "100%", aspectRatio: "1", objectFit: "cover", display: "block" }} />
//               <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "linear-gradient(transparent, rgba(0,0,0,0.6))", padding: "12px 14px" }}>
//                 <div style={{ fontSize: 12, color: "white", fontWeight: 500, lineHeight: 1.4 }}>{img.prompt}</div>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}

//       {images.length === 0 && !loading && (
//         <div style={{
//           background: "white", borderRadius: "var(--card-radius)", padding: 60,
//           textAlign: "center", border: "2px dashed var(--fog)", boxShadow: "var(--shadow-sm)"
//         }}>
//           <div style={{ fontSize: 56, marginBottom: 16 }}>🌾</div>
//           <div style={{ fontSize: 17, fontWeight: 600, color: "var(--soil)", marginBottom: 8 }}>Your images will appear here</div>
//           <div style={{ fontSize: 13, color: "var(--fog)" }}>Enter a prompt above and click Generate</div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ImageGenerator;



// import React, { useState } from "react";
// import axios from "axios";

// const API_BASE = "http://127.0.0.1:8000";

// const SUGGESTIONS = [
//   { label: "🌱 Tomato Growth Stages",    prompt: "Show tomato seed to harvest growth stages" },
//   { label: "🌾 Rice Growth Stages",      prompt: "Show rice paddy seed to harvest growth stages" },
//   { label: "🌻 Sunflower Growth",        prompt: "Show sunflower seed growth stages till harvest" },
//   { label: "🍃 Rice Leaf Disease",       prompt: "Create an image showing rice leaf disease with yellow spots" },
//   { label: "🐛 Tomato Pest Damage",      prompt: "Show tomato plant affected by pest disease blight" },
//   { label: "💧 Drip Irrigation System",  prompt: "Show drip irrigation system in a vegetable farm" },
//   { label: "🌿 Healthy Farm Field",      prompt: "Beautiful healthy green farm field in Tamil Nadu" },
//   { label: "🏛 Farmer Scheme Benefits",  prompt: "Indian farmer receiving government scheme benefits" },
// ];

// const ImageGenerator = () => {
//   const [prompt, setPrompt]   = useState("");
//   const [result, setResult]   = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError]     = useState(null);

//   const generate = async () => {
//     if (!prompt.trim()) return;
//     setLoading(true);
//     setResult(null);
//     setError(null);
//     try {
//       const res = await axios.post(`${API_BASE}/image/generate`, { prompt });
//       setResult(res.data);
//     } catch (err) {
//       setError(err?.response?.data?.error || err.message || "Generation failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const getImageUrl = (path) => {
//     if (!path) return null;
//     const filename = path.split(/[\\/]/).pop();
//     return `${API_BASE}/image/file/${filename}`;
//   };

//   return (
//     <div style={{ padding: 28, background: "#faf6ef", minHeight: "100%" }}>

//       {/* Header */}
//       <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, fontWeight: 500, color: "#1a120b", marginBottom: 4 }}>
//         AI Image Generator
//       </h1>
//       <p style={{ fontSize: 13, color: "#c8bfaa", marginBottom: 24 }}>
//         Generate farming visuals, crop growth timelines, disease stages and more
//       </p>

//       {/* Prompt input */}
//       <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
//         <input
//           value={prompt}
//           onChange={e => setPrompt(e.target.value)}
//           onKeyDown={e => e.key === "Enter" && generate()}
//           placeholder='Try: "Show tomato seed to harvest growth stages"'
//           style={{
//             flex: 1, background: "white",
//             border: "1.5px solid #f0e8d8", borderRadius: 16,
//             padding: "14px 20px", fontSize: 15,
//             fontFamily: "inherit", outline: "none", color: "#1a120b",
//           }}
//         />
//         <button
//           onClick={generate}
//           disabled={loading || !prompt.trim()}
//           style={{
//             background: loading ? "#c8bfaa" : "linear-gradient(135deg, #2d4a1e, #4a7c3f)",
//             color: "white", border: "none",
//             padding: "14px 28px", borderRadius: 16,
//             fontSize: 15, fontWeight: 700,
//             fontFamily: "inherit", cursor: loading ? "not-allowed" : "pointer",
//             whiteSpace: "nowrap",
//           }}
//         >
//           {loading ? "⏳ Generating..." : "✨ Generate"}
//         </button>
//       </div>

//       {/* Suggestion chips */}
//       <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 28 }}>
//         {SUGGESTIONS.map(s => (
//           <button
//             key={s.label}
//             onClick={() => setPrompt(s.prompt)}
//             style={{
//               background: "white", border: "1.5px solid #f0e8d8",
//               borderRadius: 20, padding: "7px 14px",
//               fontSize: 12, cursor: "pointer",
//               fontFamily: "inherit", color: "#4a7c3f", fontWeight: 500,
//               transition: "all 0.2s",
//             }}
//             onMouseEnter={e => { e.currentTarget.style.borderColor = "#4a7c3f"; e.currentTarget.style.background = "#f4faf0"; }}
//             onMouseLeave={e => { e.currentTarget.style.borderColor = "#f0e8d8"; e.currentTarget.style.background = "white"; }}
//           >
//             {s.label}
//           </button>
//         ))}
//       </div>

//       {/* Loading spinner */}
//       {loading && (
//         <div style={{
//           background: "white", borderRadius: 20, padding: 48,
//           textAlign: "center", border: "1px solid rgba(0,0,0,0.06)",
//         }}>
//           <div style={{ fontSize: 48, marginBottom: 16 }}>🌱</div>
//           <div style={{ fontSize: 16, fontWeight: 600, color: "#1a120b", marginBottom: 8 }}>
//             Generating your farming image...
//           </div>
//           <div style={{ fontSize: 13, color: "#c8bfaa" }}>
//             This may take 20–40 seconds per image
//           </div>
//           <div style={{ marginTop: 20, display: "flex", justifyContent: "center", gap: 6 }}>
//             {[0,1,2].map(d => (
//               <span key={d} style={{
//                 width: 10, height: 10, background: "#4a7c3f",
//                 borderRadius: "50%", display: "inline-block",
//                 animation: `bounce 1.2s infinite ${d * 0.2}s`,
//               }}/>
//             ))}
//           </div>
//         </div>
//       )}

//       {/* Error */}
//       {error && (
//         <div style={{
//           background: "#fff5f5", border: "1px solid #ffa0a0",
//           borderRadius: 16, padding: "16px 20px",
//           fontSize: 14, color: "#8b0000", marginBottom: 20,
//         }}>
//           ❌ {error}
//         </div>
//       )}

//       {/* ── GROWTH STAGES result ── */}
//       {result?.type === "growth_stages" && (
//         <div>
//           <div style={{ marginBottom: 20 }}>
//             <span style={{ fontFamily: "'Playfair Display',serif", fontSize: 22, fontWeight: 500, color: "#1a120b" }}>
//               🌱 {result.crop.charAt(0).toUpperCase() + result.crop.slice(1)} Growth Timeline
//             </span>
//             <span style={{ fontSize: 13, color: "#c8bfaa", marginLeft: 12 }}>
//               Seed → Harvest Journey
//             </span>
//           </div>

//           {/* Timeline connector */}
//           <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, position: "relative" }}>
//             {/* Connecting line */}
//             <div style={{
//               position: "absolute", top: 90, left: "12%", right: "12%",
//               height: 3, background: "linear-gradient(90deg, #a8d96e, #4a7c3f)",
//               zIndex: 0, borderRadius: 2,
//             }}/>

//             {result.stages.map((stage, i) => (
//               <div key={i} style={{
//                 background: "white", borderRadius: 20,
//                 border: "1px solid rgba(0,0,0,0.06)",
//                 overflow: "hidden", position: "relative", zIndex: 1,
//                 boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
//               }}>
//                 {/* Stage image */}
//                 <div style={{
//                   width: "100%", aspectRatio: "1",
//                   background: "linear-gradient(135deg, #eaf5e0, #d4f5c0)",
//                   display: "flex", alignItems: "center", justifyContent: "center",
//                   position: "relative", overflow: "hidden",
//                 }}>
//                   {stage.image_path ? (
//                     <img
//                       src={getImageUrl(stage.image_path)}
//                       alt={stage.stage}
//                       style={{ width: "100%", height: "100%", objectFit: "cover" }}
//                       onError={e => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }}
//                     />
//                   ) : null}
//                   <div style={{
//                     display: stage.image_path ? "none" : "flex",
//                     alignItems: "center", justifyContent: "center",
//                     fontSize: 56, width: "100%", height: "100%",
//                   }}>
//                     {stage.emoji}
//                   </div>
//                   {/* Step number badge */}
//                   <div style={{
//                     position: "absolute", top: 10, left: 10,
//                     width: 28, height: 28, borderRadius: "50%",
//                     background: "#2d4a1e", color: "white",
//                     fontSize: 13, fontWeight: 700,
//                     display: "flex", alignItems: "center", justifyContent: "center",
//                   }}>
//                     {i + 1}
//                   </div>
//                 </div>

//                 {/* Stage info */}
//                 <div style={{ padding: "14px 16px" }}>
//                   <div style={{ fontSize: 11, fontWeight: 700, color: "#4a7c3f", letterSpacing: "0.5px", marginBottom: 4 }}>
//                     {stage.day}
//                   </div>
//                   <div style={{ fontSize: 13, fontWeight: 600, color: "#1a120b" }}>
//                     {stage.emoji} {stage.stage}
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       )}

//       {/* ── DISEASE STAGES result ── */}
//       {result?.type === "disease_stages" && (
//         <div>
//           <div style={{ marginBottom: 20 }}>
//             <span style={{ fontFamily: "'Playfair Display',serif", fontSize: 22, fontWeight: 500, color: "#1a120b" }}>
//               🔬 {result.crop.charAt(0).toUpperCase() + result.crop.slice(1)} Disease Progression
//             </span>
//             <span style={{ fontSize: 13, color: "#c8bfaa", marginLeft: 12 }}>
//               Healthy → Infected → Treatment → Recovery
//             </span>
//           </div>

//           <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }}>
//             {result.stages.map((stage, i) => {
//               const colors = ["#f4faf0", "#fffbf0", "#fff5f5", "#f0f6ff"];
//               const borders = ["#4a7c3f", "#e8a030", "#e74c3c", "#3a6186"];
//               return (
//                 <div key={i} style={{
//                   background: colors[i], borderRadius: 20,
//                   border: `1.5px solid ${borders[i]}30`,
//                   overflow: "hidden",
//                   boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
//                 }}>
//                   <div style={{
//                     width: "100%", aspectRatio: "1",
//                     background: `${borders[i]}15`,
//                     display: "flex", alignItems: "center", justifyContent: "center",
//                     overflow: "hidden",
//                   }}>
//                     {stage.image_path ? (
//                       <img
//                         src={getImageUrl(stage.image_path)}
//                         alt={stage.stage}
//                         style={{ width: "100%", height: "100%", objectFit: "cover" }}
//                       />
//                     ) : (
//                       <div style={{ fontSize: 56 }}>{stage.emoji}</div>
//                     )}
//                   </div>
//                   <div style={{ padding: "14px 16px" }}>
//                     <div style={{ fontSize: 13, fontWeight: 600, color: "#1a120b" }}>
//                       {stage.emoji} {stage.stage}
//                     </div>
//                     <div style={{
//                       fontSize: 11, marginTop: 4, fontWeight: 600,
//                       color: borders[i], letterSpacing: "0.5px",
//                     }}>
//                       {stage.day}
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       )}

//       {/* ── SINGLE IMAGE result ── */}
//       {result?.type === "single" && result.image_path && (
//         <div>
//           <div style={{ fontSize: 14, fontWeight: 600, color: "#c8bfaa", marginBottom: 12, letterSpacing: "0.5px", textTransform: "uppercase" }}>
//             Generated Image
//           </div>
//           <div style={{
//             background: "white", borderRadius: 20, overflow: "hidden",
//             border: "1px solid rgba(0,0,0,0.06)",
//             boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
//             display: "inline-block", maxWidth: 600, width: "100%",
//           }}>
//             <img
//               src={getImageUrl(result.image_path)}
//               alt="Generated"
//               style={{ width: "100%", display: "block" }}
//             />
//             <div style={{ padding: "14px 20px", borderTop: "1px solid #f0e8d8" }}>
//               <div style={{ fontSize: 13, color: "#555" }}>📝 {prompt}</div>
//             </div>
//           </div>
//         </div>
//       )}

//       <style>{`
//         @keyframes bounce {
//           0%,60%,100% { transform: translateY(0); }
//           30% { transform: translateY(-6px); }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default ImageGenerator;







// import React, { useState } from "react";
// import axios from "axios";

// const API_BASE = "http://127.0.0.1:8000";

// const SUGGESTIONS = [
//   { label: "🌾 Rice Growth",       prompt: "Show rice paddy growth stages from seed to harvest" },
//   { label: "🍅 Tomato Growth",     prompt: "Show tomato plant growth stages from seed to harvest" },
//   { label: "🌽 Maize Growth",      prompt: "Show maize corn growth stages from seed to harvest" },
//   { label: "🌻 Sunflower Growth",  prompt: "Show sunflower growth stages from seed to harvest" },
//   { label: "🥜 Groundnut Growth",  prompt: "Show groundnut growth stages from seed to harvest" },
//   { label: "🌸 Cotton Growth",     prompt: "Show cotton plant growth stages from seed to harvest" },
//   { label: "🍃 Rice Blast Disease",prompt: "Show rice blast disease stages and treatment" },
//   { label: "🐛 Tomato Disease",    prompt: "Show tomato blight disease stages and recovery" },
//   { label: "💧 Drip Irrigation",   prompt: "Show drip irrigation system in farm field" },
//   { label: "🌿 Healthy Farm",      prompt: "Beautiful healthy green farm field Tamil Nadu" },
//   { label: "🚜 Harvesting",        prompt: "Farmers harvesting crops in Tamil Nadu field" },
//   { label: "🧪 Fertilizer Apply",  prompt: "Farmer applying fertilizer in farm field" },
// ];

// export default function ImageGenerator() {
//   const [prompt, setPrompt]   = useState("");
//   const [result, setResult]   = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError]     = useState(null);

//   const generate = async () => {
//     if (!prompt.trim()) return;
//     setLoading(true); setResult(null); setError(null);
//     try {
//       const res = await axios.post(`${API_BASE}/image/generate`, { prompt });
//       setResult(res.data);
//     } catch (err) {
//       setError(err?.response?.data?.error || err.message || "Generation failed. Check backend.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const imgUrl = (path) => {
//     if (!path) return null;
//     const filename = path.split(/[\\/]/).pop();
//     return `${API_BASE}/image/file/${filename}`;
//   };

//   return (
//     <div style={{ padding: 28, background: "#faf6ef", minHeight: "100%" }}>

//       {/* Header */}
//       <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, fontWeight: 500, color: "#1a120b", marginBottom: 4 }}>
//         AI Image Generator
//       </h1>
//       <p style={{ fontSize: 13, color: "#c8bfaa", marginBottom: 24 }}>
//         Generate crop growth timelines, disease stages, and farming visuals
//       </p>

//       {/* Prompt input */}
//       <div style={{ display: "flex", gap: 12, marginBottom: 14 }}>
//         <input
//           value={prompt}
//           onChange={e => setPrompt(e.target.value)}
//           onKeyDown={e => e.key === "Enter" && generate()}
//           placeholder='e.g. "Show rice paddy growth stages from seed to harvest"'
//           style={{
//             flex: 1, background: "white", border: "1.5px solid #f0e8d8",
//             borderRadius: 16, padding: "14px 20px", fontSize: 15,
//             fontFamily: "inherit", outline: "none", color: "#1a120b",
//           }}
//         />
//         <button
//           onClick={generate}
//           disabled={loading || !prompt.trim()}
//           style={{
//             background: loading || !prompt.trim() ? "#c8bfaa" : "linear-gradient(135deg, #2d4a1e, #4a7c3f)",
//             color: "white", border: "none",
//             padding: "14px 28px", borderRadius: 16,
//             fontSize: 15, fontWeight: 700,
//             fontFamily: "inherit", cursor: loading ? "not-allowed" : "pointer",
//             whiteSpace: "nowrap",
//           }}
//         >
//           {loading ? "⏳ Generating..." : "✨ Generate"}
//         </button>
//       </div>

//       {/* Suggestion chips */}
//       <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 28 }}>
//         {SUGGESTIONS.map(s => (
//           <button
//             key={s.label}
//             onClick={() => setPrompt(s.prompt)}
//             style={{
//               background: prompt === s.prompt ? "#f4faf0" : "white",
//               border: `1.5px solid ${prompt === s.prompt ? "#4a7c3f" : "#f0e8d8"}`,
//               borderRadius: 20, padding: "7px 14px",
//               fontSize: 12, cursor: "pointer",
//               fontFamily: "inherit",
//               color: prompt === s.prompt ? "#4a7c3f" : "#555",
//               fontWeight: 500, transition: "all 0.15s",
//             }}
//           >
//             {s.label}
//           </button>
//         ))}
//       </div>

//       {/* Loading */}
//       {loading && (
//         <div style={{
//           background: "white", borderRadius: 20, padding: 60,
//           textAlign: "center", border: "1px solid rgba(0,0,0,0.06)",
//         }}>
//           <div style={{ fontSize: 56, marginBottom: 16 }}>🌱</div>
//           <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 20, fontWeight: 500, color: "#1a120b", marginBottom: 8 }}>
//             Generating your farming image...
//           </div>
//           <div style={{ fontSize: 13, color: "#c8bfaa", marginBottom: 24 }}>
//             Creating a realistic panoramic image · Takes 20–40 seconds
//           </div>
//           <div style={{ display: "flex", justifyContent: "center", gap: 8 }}>
//             {[0,1,2].map(d => (
//               <span key={d} style={{
//                 width: 12, height: 12, background: "#4a7c3f",
//                 borderRadius: "50%", display: "inline-block",
//                 animation: `bounce 1.2s infinite ${d * 0.2}s`,
//               }}/>
//             ))}
//           </div>
//         </div>
//       )}

//       {/* Error */}
//       {error && (
//         <div style={{
//           background: "#fff5f5", border: "1px solid #ffa0a0",
//           borderRadius: 16, padding: "16px 20px",
//           fontSize: 14, color: "#8b0000", marginBottom: 20,
//         }}>
//           ❌ {error}
//         </div>
//       )}

//       {/* ── GROWTH STAGES — single panoramic image + stage labels ── */}
//       {result?.type === "growth_stages" && (
//         <div style={{ background: "white", borderRadius: 20, overflow: "hidden", border: "1px solid rgba(0,0,0,0.06)", boxShadow: "0 4px 24px rgba(0,0,0,0.08)" }}>

//           {/* Header bar */}
//           <div style={{ background: "linear-gradient(135deg, #2d4a1e, #4a7c3f)", padding: "16px 24px", display: "flex", alignItems: "center", gap: 12 }}>
//             <span style={{ fontSize: 24 }}>🌱</span>
//             <div>
//               <div style={{ color: "white", fontFamily: "'Playfair Display',serif", fontSize: 18, fontWeight: 500 }}>
//                 {result.crop.charAt(0).toUpperCase() + result.crop.slice(1)} Growth Timeline
//               </div>
//               <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 12, marginTop: 2 }}>
//                 Seed → Harvest · Real farming methodology
//               </div>
//             </div>
//           </div>

//           {/* THE MAIN PANORAMIC IMAGE */}
//           <div style={{ width: "100%", position: "relative" }}>
//             <img
//               src={imgUrl(result.image_path)}
//               alt="Growth Timeline"
//               style={{ width: "100%", display: "block", maxHeight: 420, objectFit: "cover" }}
//             />
//           </div>

//           {/* Stage labels row below image */}
//           {result.stages && (
//             <div style={{
//               display: "grid",
//               gridTemplateColumns: `repeat(${result.stages.length}, 1fr)`,
//               borderTop: "1px solid #f0e8d8",
//               background: "#faf6ef",
//             }}>
//               {result.stages.map((stage, i) => (
//                 <div key={i} style={{
//                   padding: "12px 8px",
//                   textAlign: "center",
//                   borderRight: i < result.stages.length - 1 ? "1px solid #f0e8d8" : "none",
//                 }}>
//                   <div style={{ fontSize: 11, fontWeight: 700, color: "#4a7c3f", marginBottom: 2 }}>
//                     Stage {i + 1}
//                   </div>
//                   <div style={{ fontSize: 12, fontWeight: 600, color: "#1a120b" }}>
//                     {stage}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}

//           {/* Farmer tips accordion */}
//           {result.hints && (
//             <div style={{ padding: "16px 24px", borderTop: "1px solid #f0e8d8" }}>
//               <div style={{ fontSize: 13, fontWeight: 700, color: "#1a120b", marginBottom: 12 }}>
//                 💡 Farmer Tips by Stage
//               </div>
//               <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 10 }}>
//                 {result.hints.map((hint, i) => (
//                   <div key={i} style={{
//                     background: "#fffbf0", border: "1px solid #f5c842",
//                     borderRadius: 10, padding: "10px 14px",
//                     display: "flex", gap: 10, alignItems: "flex-start",
//                   }}>
//                     <span style={{
//                       width: 22, height: 22, borderRadius: "50%",
//                       background: "#2d4a1e", color: "white",
//                       fontSize: 11, fontWeight: 700,
//                       display: "flex", alignItems: "center", justifyContent: "center",
//                       flexShrink: 0,
//                     }}>{i + 1}</span>
//                     <div>
//                       <div style={{ fontSize: 10, fontWeight: 700, color: "#4a7c3f", marginBottom: 2 }}>
//                         {result.stages?.[i] || `Stage ${i + 1}`}
//                       </div>
//                       <div style={{ fontSize: 12, color: "#5a4000", lineHeight: 1.5 }}>{hint}</div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}

//           {/* Download button */}
//           <div style={{ padding: "12px 24px", borderTop: "1px solid #f0e8d8", display: "flex", justifyContent: "flex-end" }}>
//             <a
//               href={imgUrl(result.image_path)}
//               download="growth-timeline.png"
//               style={{
//                 background: "linear-gradient(135deg, #2d4a1e, #4a7c3f)",
//                 color: "white", textDecoration: "none",
//                 padding: "9px 20px", borderRadius: 12,
//                 fontSize: 13, fontWeight: 600,
//               }}
//             >
//               ⬇ Download Image
//             </a>
//           </div>
//         </div>
//       )}

//       {/* ── DISEASE STAGES — single 4-panel image + labels ── */}
//       {result?.type === "disease_stages" && (
//         <div style={{ background: "white", borderRadius: 20, overflow: "hidden", border: "1px solid rgba(0,0,0,0.06)", boxShadow: "0 4px 24px rgba(0,0,0,0.08)" }}>

//           <div style={{ background: "linear-gradient(135deg, #8b0000, #c0392b)", padding: "16px 24px", display: "flex", alignItems: "center", gap: 12 }}>
//             <span style={{ fontSize: 24 }}>🔬</span>
//             <div>
//               <div style={{ color: "white", fontFamily: "'Playfair Display',serif", fontSize: 18, fontWeight: 500 }}>
//                 {result.crop.charAt(0).toUpperCase() + result.crop.slice(1)} Disease Progression
//               </div>
//               <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 12, marginTop: 2 }}>
//                 Healthy → Infected → Severe → Recovery
//               </div>
//             </div>
//           </div>

//           {/* Main combined disease image */}
//           <img
//             src={imgUrl(result.image_path)}
//             alt="Disease Stages"
//             style={{ width: "100%", display: "block" }}
//           />

//           {/* Stage labels */}
//           {result.stages && (
//             <div style={{
//               display: "grid",
//               gridTemplateColumns: `repeat(${result.stages.length}, 1fr)`,
//               borderTop: "1px solid #f0e8d8",
//               background: "#faf6ef",
//             }}>
//               {["✅","⚠️","❌","💊"].map((emoji, i) => (
//                 <div key={i} style={{
//                   padding: "12px 8px", textAlign: "center",
//                   borderRight: i < result.stages.length - 1 ? "1px solid #f0e8d8" : "none",
//                 }}>
//                   <div style={{ fontSize: 18, marginBottom: 4 }}>{emoji}</div>
//                   <div style={{ fontSize: 12, fontWeight: 600, color: "#1a120b" }}>
//                     {result.stages[i]}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}

//           {/* Treatment tips */}
//           {result.hints && (
//             <div style={{ padding: "16px 24px", borderTop: "1px solid #f0e8d8" }}>
//               <div style={{ fontSize: 13, fontWeight: 700, color: "#1a120b", marginBottom: 12 }}>🩺 Treatment Guide</div>
//               <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 10 }}>
//                 {result.hints.map((hint, i) => {
//                   const colors = ["#f4faf0","#fffbf0","#fff5f5","#f0f6ff"];
//                   const borders = ["#4a7c3f","#e8a030","#e74c3c","#3a6186"];
//                   return (
//                     <div key={i} style={{ background: colors[i], border: `1px solid ${borders[i]}40`, borderRadius: 10, padding: "10px 14px" }}>
//                       <div style={{ fontSize: 11, fontWeight: 700, color: borders[i], marginBottom: 4 }}>
//                         {result.stages?.[i]}
//                       </div>
//                       <div style={{ fontSize: 12, color: "#333", lineHeight: 1.5 }}>{hint}</div>
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>
//           )}

//           <div style={{ padding: "12px 24px", borderTop: "1px solid #f0e8d8", display: "flex", justifyContent: "flex-end" }}>
//             <a href={imgUrl(result.image_path)} download="disease-stages.png" style={{ background: "#c0392b", color: "white", textDecoration: "none", padding: "9px 20px", borderRadius: 12, fontSize: 13, fontWeight: 600 }}>
//               ⬇ Download Image
//             </a>
//           </div>
//         </div>
//       )}

//       {/* ── SINGLE IMAGE ── */}
//       {result?.type === "single" && result.image_path && (
//         <div style={{ background: "white", borderRadius: 20, overflow: "hidden", border: "1px solid rgba(0,0,0,0.06)", boxShadow: "0 4px 24px rgba(0,0,0,0.08)", maxWidth: 700 }}>
//           <img src={imgUrl(result.image_path)} alt="Generated" style={{ width: "100%", display: "block" }}/>
//           <div style={{ padding: "14px 20px", borderTop: "1px solid #f0e8d8", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
//             <div style={{ fontSize: 13, color: "#555" }}>📝 {prompt}</div>
//             <a href={imgUrl(result.image_path)} download="farm-image.png" style={{ background: "linear-gradient(135deg, #2d4a1e, #4a7c3f)", color: "white", textDecoration: "none", padding: "7px 16px", borderRadius: 10, fontSize: 12, fontWeight: 600 }}>
//               ⬇ Download
//             </a>
//           </div>
//         </div>
//       )}

//       <style>{`
//         @keyframes bounce { 0%,60%,100%{transform:translateY(0)} 30%{transform:translateY(-7px)} }
//       `}</style>
//     </div>
//   );
// }



// import React, { useState } from "react";

// // ── Pollinations AI — NO API KEY, NO SIGNUP, FREE ──
// const POLLINATIONS_BASE = "https://image.pollinations.ai/prompt";

// const buildImageUrl = (prompt, width = 1400, height = 600) => {
//   const encoded = encodeURIComponent(prompt);
//   return `${POLLINATIONS_BASE}/${encoded}?width=${width}&height=${height}&nologo=true&enhance=true`;
// };

// // ── Growth stage data ──
// const GROWTH_DATA = {
//   rice: {
//     prompt: "rice paddy plant growth stages panoramic wide photo seed seedling transplanting tillering panicle formation flowering golden mature harvest Tamil Nadu India realistic agricultural photography labels",
//     stages: ["Seed", "Seedling", "Transplanting", "Tillering", "Panicle Formation", "Flowering", "Mature & Harvest"],
//     hints: [
//       "Soak seeds 24hrs. Sow 25kg/ha in nursery. Keep flooded 2–3cm.",
//       "Apply urea 25kg/ha to nursery. Maintain water level.",
//       "Transplant 2–3 seedlings/hill. Spacing 20x15cm.",
//       "Apply urea split dose. Maintain 5cm water. Weed at 20 & 40 days.",
//       "Do not drain water. Apply potash fertilizer.",
//       "Spray fungicide for blast at panicle emergence.",
//       "Drain field 10 days before harvest. Yield: 4–6 tonnes/ha."
//     ]
//   },
//   tomato: {
//     prompt: "tomato plant growth stages panoramic wide photo seed nursery seedling transplant vegetative flowering green fruit ripe red tomato harvest Indian farm realistic agricultural photography",
//     stages: ["Seed", "Seedling", "Transplant", "Vegetative", "Flowering", "Fruit Set", "Harvest"],
//     hints: [
//       "Sow 0.5cm deep in nursery tray. Keep at 25–30°C.",
//       "Water twice daily. Thin to 5cm apart.",
//       "Transplant at 21 days. Spacing 60x45cm. Stake plants.",
//       "Apply DAP basal dose. Remove suckers weekly.",
//       "Spray calcium at flowering for good fruit set.",
//       "Drip irrigate. Apply micronutrients. Watch for blight.",
//       "Harvest at 70% red color. Yield: 25–35 tonnes/ha."
//     ]
//   },
//   maize: {
//     prompt: "maize corn plant growth stages panoramic wide photo seed germination seedling vegetative tasseling silking ripe yellow cob harvest sunny Indian farm realistic agricultural photography",
//     stages: ["Seed", "Germination", "Seedling", "Vegetative", "Tasseling", "Silking", "Harvest"],
//     hints: [
//       "Sow 2 seeds/hill 5cm deep. Spacing 60x25cm.",
//       "Gap fill at 10 days. Apply starter fertilizer.",
//       "Apply urea 1st split at 25 days. Earth up.",
//       "Earth up at 30 days. Control stem borer.",
//       "Critical water stage — irrigate daily.",
//       "Apply 2nd urea split. Watch for fall armyworm.",
//       "Harvest when husk turns brown. Yield: 5–8 tonnes/ha."
//     ]
//   },
//   sunflower: {
//     prompt: "sunflower plant growth stages panoramic wide photo seed seedling vegetative large bud bright yellow full bloom mature dry seed head harvest sunny Indian farm realistic agricultural photography",
//     stages: ["Seed", "Seedling", "Vegetative", "Bud", "Full Bloom", "Maturity", "Harvest"],
//     hints: [
//       "Sow 1 seed/hill 4cm deep. Spacing 60x30cm.",
//       "Thin to 1 plant/hill at 10 days.",
//       "Apply urea at 25 days. Control sunflower moth.",
//       "Apply potash at bud stage. Irrigate well.",
//       "Place beehives nearby. No pesticide spray during bloom.",
//       "Head back turns yellow-brown — nearly ready.",
//       "Harvest at 90–100 days. Yield: 1.2–1.8 tonnes/ha."
//     ]
//   },
//   groundnut: {
//     prompt: "groundnut peanut plant growth stages panoramic wide photo seed seedling branching yellow flowers pegging underground pod development harvest sandy soil India realistic agricultural photography",
//     stages: ["Seed", "Seedling", "Branching", "Flowering", "Pegging", "Pod Development", "Harvest"],
//     hints: [
//       "Treat with Rhizobium culture. Sow 3–4cm deep.",
//       "Gap fill at 15 days. Apply gypsum 200kg/ha.",
//       "Apply urea 25kg/ha. Earth up soil.",
//       "Yellow flowers appear. Critical nutrition stage.",
//       "Do NOT disturb soil — pegs entering ground.",
//       "Watch for tikka leaf spot. Spray Mancozeb.",
//       "Harvest at 100–120 days. Yield: 1.5–2.5 tonnes/ha."
//     ]
//   },
//   cotton: {
//     prompt: "cotton plant growth stages panoramic wide photo seed seedling vegetative pink white flower green boll open fluffy white cotton harvest black cotton soil India realistic photography",
//     stages: ["Seed", "Seedling", "Vegetative", "Flowering", "Boll Formation", "Boll Opening", "Harvest"],
//     hints: [
//       "Sow Bt cotton seeds. Spacing 90x60cm in black soil.",
//       "Gap fill at 15 days.",
//       "Apply NPK 150:75:75 as basal dose.",
//       "Watch for whitefly — apply Imidacloprid.",
//       "Watch for bollworm — spray Chlorantraniliprole.",
//       "Bolls opening — start picking mature bolls.",
//       "Pick open bolls carefully. Yield: 2–3 tonnes/ha."
//     ]
//   },
// };

// const DISEASE_DATA = {
//   rice: {
//     prompt: "rice blast disease four stages side by side healthy green rice plant early grey diamond spots severe neck blast broken panicles recovered plant after fungicide treatment educational agricultural photo",
//     stages: ["✅ Healthy", "⚠️ Early Infection", "❌ Severe Blast", "💊 After Treatment"],
//     hints: [
//       "Maintain proper water level and balanced NPK nutrition.",
//       "Apply Tricyclazole 0.6g/L immediately when spots appear.",
//       "Spray Propiconazole at panicle emergence. Drain field.",
//       "Apply urea after recovery. New tillers give good yield."
//     ]
//   },
//   tomato: {
//     prompt: "tomato early blight disease four stages side by side healthy tomato plant small early brown spots large severe brown spots wilting recovered healthy growth after mancozeb treatment educational agricultural photo",
//     stages: ["✅ Healthy", "⚠️ Early Blight", "❌ Advanced Disease", "💊 After Treatment"],
//     hints: [
//       "Maintain spacing for air circulation. Avoid overhead irrigation.",
//       "Remove infected leaves. Spray Mancozeb 2g/L.",
//       "Continue weekly sprays. Remove all infected plant parts.",
//       "Apply calcium fertilizer. New healthy growth will emerge."
//     ]
//   },
// };

// const SUGGESTIONS = [
//   { label: "🌾 Rice Growth",       prompt: "Show rice paddy growth stages from seed to harvest" },
//   { label: "🍅 Tomato Growth",     prompt: "Show tomato plant growth stages from seed to harvest" },
//   { label: "🌽 Maize Growth",      prompt: "Show maize corn growth stages from seed to harvest" },
//   { label: "🌻 Sunflower Growth",  prompt: "Show sunflower growth stages from seed to harvest" },
//   { label: "🥜 Groundnut Growth",  prompt: "Show groundnut growth stages from seed to harvest" },
//   { label: "🌸 Cotton Growth",     prompt: "Show cotton plant growth stages from seed to harvest" },
//   { label: "🍃 Rice Disease",      prompt: "Show rice blast disease stages and treatment" },
//   { label: "🐛 Tomato Disease",    prompt: "Show tomato blight disease stages and recovery" },
//   { label: "💧 Drip Irrigation",   prompt: "Drip irrigation system in vegetable farm Tamil Nadu" },
//   { label: "🌿 Healthy Farm",      prompt: "Beautiful healthy green farm field Tamil Nadu India" },
//   { label: "🚜 Harvesting",        prompt: "Farmers harvesting crops Tamil Nadu golden harvest" },
//   { label: "🧪 Fertilizer",        prompt: "Farmer applying fertilizer in farm field rows India" },
// ];

// const detectType = (prompt) => {
//   const p = prompt.toLowerCase();
//   const growthKw = ["growth", "grow", "stage", "stages", "seed to", "from seed", "germination", "harvest", "lifecycle"];
//   const diseaseKw = ["disease", "pest", "infection", "blight", "fungus", "worm", "virus", "blast", "spot"];
//   if (growthKw.some(k => p.includes(k))) return "growth";
//   if (diseaseKw.some(k => p.includes(k))) return "disease";
//   return "single";
// };

// const extractCrop = (prompt) => {
//   const crops = ["tomato", "rice", "paddy", "maize", "corn", "sunflower", "groundnut", "cotton", "wheat", "sugarcane"];
//   const p = prompt.toLowerCase();
//   for (const crop of crops) {
//     if (p.includes(crop)) {
//       if (crop === "paddy") return "rice";
//       if (crop === "corn")  return "maize";
//       return crop;
//     }
//   }
//   return null;
// };

// export default function ImageGenerator() {
//   const [prompt, setPrompt]     = useState("");
//   const [result, setResult]     = useState(null);
//   const [loading, setLoading]   = useState(false);
//   const [imgLoaded, setImgLoaded] = useState(false);

//   const generate = () => {
//     if (!prompt.trim()) return;
//     const type = detectType(prompt);
//     const crop = extractCrop(prompt);

//     setLoading(true);
//     setResult(null);
//     setImgLoaded(false);

//     if (type === "growth") {
//       const data = crop && GROWTH_DATA[crop]
//         ? GROWTH_DATA[crop]
//         : { prompt: `${crop || "crop"} plant growth stages panoramic wide seed to harvest all stages realistic agricultural photography India`, stages: ["Seed","Seedling","Growth","Flowering","Maturity","Harvest"], hints: [] };

//       setResult({
//         type: "growth",
//         crop: crop || "crop",
//         image_url: buildImageUrl(data.prompt, 1400, 580),
//         stages: data.stages,
//         hints: data.hints,
//       });

//     } else if (type === "disease") {
//       const diseaseCrop = crop && DISEASE_DATA[crop] ? crop : "tomato";
//       const data = DISEASE_DATA[diseaseCrop];
//       setResult({
//         type: "disease",
//         crop: diseaseCrop,
//         image_url: buildImageUrl(data.prompt, 1400, 580),
//         stages: data.stages,
//         hints: data.hints,
//       });

//     } else {
//       const enhanced = `${prompt} realistic agricultural photography Indian farming Tamil Nadu professional quality wide format`;
//       setResult({
//         type: "single",
//         image_url: buildImageUrl(enhanced, 1200, 800),
//       });
//     }
//   };

//   const onImageLoad = () => { setLoading(false); setImgLoaded(true); };
//   const onImageError = () => { setLoading(false); };

//   return (
//     <div style={{ padding: 28, background: "#faf6ef", minHeight: "100%" }}>

//       <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, fontWeight: 500, color: "#1a120b", marginBottom: 4 }}>
//         AI Image Generator
//       </h1>
//       <p style={{ fontSize: 13, color: "#c8bfaa", marginBottom: 24 }}>
//         Type any farming topic — get real growth timelines, disease stages, or farming visuals
//       </p>

//       {/* Input */}
//       <div style={{ display: "flex", gap: 12, marginBottom: 14 }}>
//         <input
//           value={prompt}
//           onChange={e => setPrompt(e.target.value)}
//           onKeyDown={e => e.key === "Enter" && generate()}
//           placeholder='e.g. "Show rice paddy growth stages from seed to harvest"'
//           style={{
//             flex: 1, background: "white", border: "1.5px solid #f0e8d8",
//             borderRadius: 16, padding: "14px 20px", fontSize: 15,
//             fontFamily: "inherit", outline: "none", color: "#1a120b",
//           }}
//         />
//         <button
//           onClick={generate}
//           disabled={!prompt.trim()}
//           style={{
//             background: !prompt.trim() ? "#c8bfaa" : "linear-gradient(135deg, #2d4a1e, #4a7c3f)",
//             color: "white", border: "none", padding: "14px 28px", borderRadius: 16,
//             fontSize: 15, fontWeight: 700, fontFamily: "inherit",
//             cursor: !prompt.trim() ? "not-allowed" : "pointer", whiteSpace: "nowrap",
//           }}
//         >
//           ✨ Generate
//         </button>
//       </div>

//       {/* Suggestions */}
//       <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 28 }}>
//         {SUGGESTIONS.map(s => (
//           <button key={s.label} onClick={() => { setPrompt(s.prompt); }}
//             style={{
//               background: prompt === s.prompt ? "#f4faf0" : "white",
//               border: `1.5px solid ${prompt === s.prompt ? "#4a7c3f" : "#f0e8d8"}`,
//               borderRadius: 20, padding: "7px 14px", fontSize: 12,
//               cursor: "pointer", fontFamily: "inherit",
//               color: prompt === s.prompt ? "#4a7c3f" : "#555", fontWeight: 500,
//             }}
//           >{s.label}</button>
//         ))}
//       </div>

//       {/* Loading spinner shown while image loads */}
//       {loading && (
//         <div style={{ background: "white", borderRadius: 20, padding: 60, textAlign: "center", border: "1px solid rgba(0,0,0,0.06)" }}>
//           <div style={{ fontSize: 56, marginBottom: 16 }}>🌱</div>
//           <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 20, color: "#1a120b", marginBottom: 8 }}>
//             Generating your farming image...
//           </div>
//           <div style={{ fontSize: 13, color: "#c8bfaa", marginBottom: 24 }}>
//             Takes 5–15 seconds · No API key needed
//           </div>
//           <div style={{ display: "flex", justifyContent: "center", gap: 8 }}>
//             {[0,1,2].map(d => (
//               <span key={d} style={{ width: 12, height: 12, background: "#4a7c3f", borderRadius: "50%", display: "inline-block", animation: `bounce 1.2s infinite ${d*0.2}s` }}/>
//             ))}
//           </div>
//         </div>
//       )}

//       {/* ── GROWTH RESULT ── */}
//       {result?.type === "growth" && (
//         <div style={{ background: "white", borderRadius: 20, overflow: "hidden", border: "1px solid rgba(0,0,0,0.06)", boxShadow: "0 4px 24px rgba(0,0,0,0.08)" }}>

//           {/* Header */}
//           <div style={{ background: "linear-gradient(135deg, #2d4a1e, #4a7c3f)", padding: "16px 24px", display: "flex", alignItems: "center", gap: 12 }}>
//             <span style={{ fontSize: 24 }}>🌱</span>
//             <div>
//               <div style={{ color: "white", fontFamily: "'Playfair Display',serif", fontSize: 18, fontWeight: 500 }}>
//                 {result.crop.charAt(0).toUpperCase() + result.crop.slice(1)} Growth Timeline
//               </div>
//               <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 12, marginTop: 2 }}>
//                 Seed → Harvest · Real farming methodology
//               </div>
//             </div>
//           </div>

//           {/* Main panoramic image */}
//           <div style={{ width: "100%", background: "#eaf5e0", minHeight: 200, position: "relative" }}>
//             <img
//               src={result.image_url}
//               alt={`${result.crop} growth stages`}
//               onLoad={onImageLoad}
//               onError={onImageError}
//               style={{ width: "100%", display: "block", maxHeight: 480, objectFit: "cover" }}
//             />
//           </div>

//           {/* Stage labels */}
//           <div style={{
//             display: "grid",
//             gridTemplateColumns: `repeat(${result.stages.length}, 1fr)`,
//             borderTop: "1px solid #f0e8d8",
//             background: "#faf6ef",
//           }}>
//             {result.stages.map((stage, i) => (
//               <div key={i} style={{
//                 padding: "10px 6px", textAlign: "center",
//                 borderRight: i < result.stages.length - 1 ? "1px solid #f0e8d8" : "none",
//               }}>
//                 <div style={{ fontSize: 10, fontWeight: 700, color: "#4a7c3f", marginBottom: 2 }}>Stage {i+1}</div>
//                 <div style={{ fontSize: 11, fontWeight: 600, color: "#1a120b" }}>{stage}</div>
//               </div>
//             ))}
//           </div>

//           {/* Farmer tips */}
//           {result.hints?.length > 0 && (
//             <div style={{ padding: "18px 24px", borderTop: "1px solid #f0e8d8" }}>
//               <div style={{ fontSize: 13, fontWeight: 700, color: "#1a120b", marginBottom: 12 }}>
//                 💡 Farmer Tips by Stage
//               </div>
//               <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 10 }}>
//                 {result.hints.map((hint, i) => (
//                   <div key={i} style={{ background: "#fffbf0", border: "1px solid #f5c842", borderRadius: 10, padding: "10px 14px", display: "flex", gap: 10 }}>
//                     <span style={{ width: 22, height: 22, borderRadius: "50%", background: "#2d4a1e", color: "white", fontSize: 11, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{i+1}</span>
//                     <div>
//                       <div style={{ fontSize: 10, fontWeight: 700, color: "#4a7c3f", marginBottom: 2 }}>{result.stages[i]}</div>
//                       <div style={{ fontSize: 12, color: "#5a4000", lineHeight: 1.5 }}>{hint}</div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}

//           {/* Download */}
//           <div style={{ padding: "12px 24px", borderTop: "1px solid #f0e8d8", display: "flex", justifyContent: "flex-end" }}>
//             <a href={result.image_url} target="_blank" rel="noreferrer"
//               style={{ background: "linear-gradient(135deg,#2d4a1e,#4a7c3f)", color: "white", textDecoration: "none", padding: "9px 20px", borderRadius: 12, fontSize: 13, fontWeight: 600 }}>
//               ⬇ Download Image
//             </a>
//           </div>
//         </div>
//       )}

//       {/* ── DISEASE RESULT ── */}
//       {result?.type === "disease" && (
//         <div style={{ background: "white", borderRadius: 20, overflow: "hidden", border: "1px solid rgba(0,0,0,0.06)", boxShadow: "0 4px 24px rgba(0,0,0,0.08)" }}>
//           <div style={{ background: "linear-gradient(135deg,#8b0000,#c0392b)", padding: "16px 24px", display: "flex", alignItems: "center", gap: 12 }}>
//             <span style={{ fontSize: 24 }}>🔬</span>
//             <div>
//               <div style={{ color: "white", fontFamily: "'Playfair Display',serif", fontSize: 18, fontWeight: 500 }}>
//                 {result.crop.charAt(0).toUpperCase() + result.crop.slice(1)} Disease Progression
//               </div>
//               <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 12, marginTop: 2 }}>Healthy → Infected → Severe → Recovery</div>
//             </div>
//           </div>

//           <div style={{ width: "100%", background: "#fff5f5", minHeight: 200 }}>
//             <img src={result.image_url} alt="Disease stages" onLoad={onImageLoad} onError={onImageError}
//               style={{ width: "100%", display: "block" }}/>
//           </div>

//           <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", borderTop: "1px solid #f0e8d8", background: "#faf6ef" }}>
//             {result.stages.map((stage, i) => (
//               <div key={i} style={{ padding: "10px 8px", textAlign: "center", borderRight: i < 3 ? "1px solid #f0e8d8" : "none" }}>
//                 <div style={{ fontSize: 12, fontWeight: 600, color: "#1a120b" }}>{stage}</div>
//               </div>
//             ))}
//           </div>

//           {result.hints?.length > 0 && (
//             <div style={{ padding: "18px 24px", borderTop: "1px solid #f0e8d8" }}>
//               <div style={{ fontSize: 13, fontWeight: 700, color: "#1a120b", marginBottom: 12 }}>🩺 Treatment Guide</div>
//               <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 10 }}>
//                 {result.hints.map((hint, i) => {
//                   const colors = ["#f4faf0","#fffbf0","#fff5f5","#f0f6ff"];
//                   const bcolors = ["#4a7c3f","#e8a030","#e74c3c","#3a6186"];
//                   return (
//                     <div key={i} style={{ background: colors[i], border: `1px solid ${bcolors[i]}40`, borderRadius: 10, padding: "10px 14px" }}>
//                       <div style={{ fontSize: 11, fontWeight: 700, color: bcolors[i], marginBottom: 4 }}>{result.stages[i]}</div>
//                       <div style={{ fontSize: 12, color: "#333", lineHeight: 1.5 }}>{hint}</div>
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>
//           )}

//           <div style={{ padding: "12px 24px", borderTop: "1px solid #f0e8d8", display: "flex", justifyContent: "flex-end" }}>
//             <a href={result.image_url} target="_blank" rel="noreferrer"
//               style={{ background: "#c0392b", color: "white", textDecoration: "none", padding: "9px 20px", borderRadius: 12, fontSize: 13, fontWeight: 600 }}>
//               ⬇ Download Image
//             </a>
//           </div>
//         </div>
//       )}

//       {/* ── SINGLE IMAGE ── */}
//       {result?.type === "single" && (
//         <div style={{ background: "white", borderRadius: 20, overflow: "hidden", border: "1px solid rgba(0,0,0,0.06)", boxShadow: "0 4px 24px rgba(0,0,0,0.08)", maxWidth: 700 }}>
//           <img src={result.image_url} alt="Generated" onLoad={onImageLoad} onError={onImageError}
//             style={{ width: "100%", display: "block" }}/>
//           <div style={{ padding: "14px 20px", borderTop: "1px solid #f0e8d8", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
//             <div style={{ fontSize: 13, color: "#555" }}>📝 {prompt}</div>
//             <a href={result.image_url} target="_blank" rel="noreferrer"
//               style={{ background: "linear-gradient(135deg,#2d4a1e,#4a7c3f)", color: "white", textDecoration: "none", padding: "7px 16px", borderRadius: 10, fontSize: 12, fontWeight: 600 }}>
//               ⬇ Download
//             </a>
//           </div>
//         </div>
//       )}

//       <style>{`
//         @keyframes bounce { 0%,60%,100%{transform:translateY(0)} 30%{transform:translateY(-7px)} }
//       `}</style>
//     </div>
//   );
// }


// import React, { useState } from "react";

// // ── Pollinations AI — Free, No API Key ──
// const img = (prompt) =>
//   `https://image.pollinations.ai/prompt/${encodeURIComponent(
//     prompt + " realistic agricultural photography high quality"
//   )}?width=800&height=500&nologo=true`;

// // ── Growth stage data ──
// const CROPS = {
//   rice: {
//     label: "Rice (Paddy) 🌾",
//     color: "#2d6a4f",
//     stages: [
//       { name: "Seed Soaking",      day: "Day 1–3",    hint: "Soak seeds 24hrs. Sow 25kg/ha in nursery. Keep flooded 2–3cm.", img: img("rice seeds soaking water bowl white sprout germinating close up macro") },
//       { name: "Seedling",          day: "Day 10–20",  hint: "Apply urea 25kg/ha. Maintain water level. Watch for blast.", img: img("rice paddy seedlings 15cm tall green shoots flooded nursery field India") },
//       { name: "Transplanting",     day: "Day 21–25",  hint: "Transplant 2–3 seedlings/hill. Spacing 20x15cm.", img: img("Indian farmer hands transplanting rice seedlings flooded paddy field rows") },
//       { name: "Tillering",         day: "Day 30–60",  hint: "Apply urea split dose. Maintain 5cm water. Weed at 20 and 40 days.", img: img("rice paddy tillering stage multiple green stems base lush flooded field") },
//       { name: "Panicle Formation", day: "Day 75–85",  hint: "Do not drain water. Apply potash. Spray fungicide for blast.", img: img("rice paddy panicle grain head emerging green stem flooded field") },
//       { name: "Harvest",           day: "Day 110–130",hint: "Drain field 10 days before harvest. Yield: 4–6 tonnes/ha.", img: img("golden ripe rice paddy field harvest farmer sickle Tamil Nadu") },
//     ],
//   },
//   tomato: {
//     label: "Tomato 🍅",
//     color: "#c0392b",
//     stages: [
//       { name: "Seed in Nursery",   day: "Day 1–7",    hint: "Sow 0.5cm deep in nursery tray. Keep at 25–30°C.", img: img("tomato seeds germinating nursery tray dark moist soil tiny sprouts") },
//       { name: "Seedling",          day: "Day 7–21",   hint: "Water twice daily. Thin to 5cm apart. Apply diluted NPK.", img: img("small tomato seedling 10cm tall two green leaves nursery close up") },
//       { name: "Transplanting",     day: "Day 21–30",  hint: "Transplant at 21 days. Spacing 60x45cm. Stake plants.", img: img("young tomato plant transplanted farm field wooden stake 25cm tall") },
//       { name: "Vegetative Growth", day: "Day 30–45",  hint: "Apply DAP basal dose. Remove suckers weekly.", img: img("tomato plant vegetative stage 60cm tall bushy green leaves farm field") },
//       { name: "Flowering",         day: "Day 45–60",  hint: "Spray calcium at flowering. Watch for leaf curl virus.", img: img("tomato plant bright yellow flowers blooming multiple clusters") },
//       { name: "Fruit Development", day: "Day 60–80",  hint: "Drip irrigate. Apply micronutrients. Spray Mancozeb.", img: img("tomato plant green developing tomatoes growing on vine farm") },
//       { name: "Ripe Harvest",      day: "Day 80–90",  hint: "Harvest at 70% red. Yield: 25–35 tonnes/ha.", img: img("ripe red tomatoes vine ready harvest farm India") },
//     ],
//   },
//   maize: {
//     label: "Maize (Corn) 🌽",
//     color: "#d68910",
//     stages: [
//       { name: "Seed Sowing",   day: "Day 1",       hint: "Sow 2 seeds/hill 5cm deep. Spacing 60x25cm.", img: img("maize corn seeds planted soil farm close up") },
//       { name: "Germination",   day: "Day 5–7",     hint: "Thin to 1 plant/hill at 10 days. Apply starter fertilizer.", img: img("maize corn seedling emerging from soil small green shoot 8cm") },
//       { name: "Vegetative",    day: "Day 20–40",   hint: "Apply urea 1st split at 25 days. Earth up.", img: img("maize corn plant vegetative stage 60cm green leaves farm field") },
//       { name: "Tasseling",     day: "Day 55–65",   hint: "Critical water stage — irrigate daily.", img: img("maize corn plant tasseling male flower top tall plant farm field") },
//       { name: "Cob Growing",   day: "Day 70–85",   hint: "Watch for fall armyworm. Spray Spinetoram 0.5ml/L.", img: img("maize corn cob developing plant green husk silk threads close up") },
//       { name: "Harvest",       day: "Day 90–110",  hint: "Harvest when husk brown. Yield: 5–8 tonnes/ha.", img: img("ripe golden corn maize cobs ready harvest farm India") },
//     ],
//   },
//   sunflower: {
//     label: "Sunflower 🌻",
//     color: "#b7950b",
//     stages: [
//       { name: "Seed Sowing",   day: "Day 1",       hint: "Sow 1 seed/hill 4cm deep. Spacing 60x30cm.", img: img("sunflower seeds planted dry farm soil close up") },
//       { name: "Germination",   day: "Day 4–6",     hint: "Thin to 1 plant/hill at 10 days. Foliar spray DAP 2%.", img: img("sunflower seedling emerging soil two cotyledon leaves 5cm") },
//       { name: "Vegetative",    day: "Day 15–35",   hint: "Apply urea at 25 days. Control sunflower moth.", img: img("sunflower plant vegetative stage 60cm large green leaves farm field") },
//       { name: "Bud Formation", day: "Day 40–50",   hint: "Apply potash. Irrigate well. Place beehives nearby.", img: img("sunflower plant large round bud before blooming farm field") },
//       { name: "Full Bloom",    day: "Day 55–65",   hint: "No pesticide during flowering. Bees needed for pollination.", img: img("beautiful sunflower full bloom bright yellow petals dark center blue sky") },
//       { name: "Harvest",       day: "Day 90–100",  hint: "Harvest when head back turns yellow-brown. Yield: 1.2–1.8 t/ha.", img: img("mature dried sunflower head seeds ready harvest farmer") },
//     ],
//   },
//   groundnut: {
//     label: "Groundnut 🥜",
//     color: "#784212",
//     stages: [
//       { name: "Seed Sowing",   day: "Day 1",       hint: "Treat with Rhizobium. Sow 3–4cm deep in sandy loam.", img: img("groundnut peanut seeds planted sandy loam soil farm rows") },
//       { name: "Germination",   day: "Day 5–8",     hint: "Gap fill at 15 days. Apply gypsum 200kg/ha.", img: img("groundnut seedling emerging sandy soil first leaves") },
//       { name: "Branching",     day: "Day 20–40",   hint: "Apply urea 25kg/ha. Earth up at 30 days.", img: img("groundnut plant branching multiple stems sandy farm soil") },
//       { name: "Flowering",     day: "Day 25–45",   hint: "Yellow flowers appear. Apply gypsum. Do NOT disturb soil.", img: img("groundnut plant small yellow flowers blooming sandy soil farm") },
//       { name: "Pegging",       day: "Day 35–60",   hint: "Pegs entering soil — do not weed or disturb now.", img: img("groundnut pegging stage peg stalk entering soil close up") },
//       { name: "Harvest",       day: "Day 100–120", hint: "Pull plant to check pod maturity. Yield: 1.5–2.5 t/ha.", img: img("groundnut plant pulled sandy soil showing full pods harvest India") },
//     ],
//   },
// };

// const DISEASES = {
//   rice: {
//     label: "Rice Blast Disease 🍃",
//     stages: [
//       { name: "Healthy Plant",   emoji: "✅", color: "#4a7c3f", bg: "#f4faf0", hint: "Maintain proper water level and balanced NPK.", img: img("healthy rice paddy plant vibrant green leaves no disease flooded field") },
//       { name: "Early Infection", emoji: "⚠️", color: "#e8a030", bg: "#fffbf0", hint: "Apply Tricyclazole 0.6g/L immediately.", img: img("rice leaf early blast disease diamond shaped grey spots brown border macro") },
//       { name: "Severe Blast",    emoji: "❌", color: "#e74c3c", bg: "#fff5f5", hint: "Spray Propiconazole at panicle emergence. Drain field.", img: img("rice plant severe neck blast disease broken panicles empty grains wilting") },
//       { name: "After Treatment", emoji: "💊", color: "#3a6186", bg: "#f0f6ff", hint: "Apply urea after recovery. New healthy tillers will emerge.", img: img("rice paddy recovering after fungicide treatment new green healthy tillers") },
//     ],
//   },
//   tomato: {
//     label: "Tomato Early Blight 🐛",
//     stages: [
//       { name: "Healthy Plant",    emoji: "✅", color: "#4a7c3f", bg: "#f4faf0", hint: "Maintain proper spacing. Avoid overhead irrigation.", img: img("healthy tomato plant vibrant green leaves no disease perfect farm") },
//       { name: "Early Blight",     emoji: "⚠️", color: "#e8a030", bg: "#fffbf0", hint: "Remove infected leaves. Spray Mancozeb 2g/L water.", img: img("tomato leaf early blight small dark brown spots yellow halo macro close up") },
//       { name: "Advanced Disease", emoji: "❌", color: "#e74c3c", bg: "#fff5f5", hint: "Continue weekly sprays. Remove all infected parts.", img: img("tomato plant severely affected early blight large dark brown spots wilting") },
//       { name: "After Treatment",  emoji: "💊", color: "#3a6186", bg: "#f0f6ff", hint: "Apply calcium fertilizer. New healthy growth will emerge.", img: img("tomato plant recovering mancozeb treatment new healthy green leaves") },
//     ],
//   },
// };

// const SUGGESTIONS = [
//   { label: "🌾 Rice Growth",      action: () => ({ view: "growth", key: "rice" }) },
//   { label: "🍅 Tomato Growth",    action: () => ({ view: "growth", key: "tomato" }) },
//   { label: "🌽 Maize Growth",     action: () => ({ view: "growth", key: "maize" }) },
//   { label: "🌻 Sunflower Growth", action: () => ({ view: "growth", key: "sunflower" }) },
//   { label: "🥜 Groundnut Growth", action: () => ({ view: "growth", key: "groundnut" }) },
//   { label: "🍃 Rice Disease",     action: () => ({ view: "disease", key: "rice" }) },
//   { label: "🐛 Tomato Disease",   action: () => ({ view: "disease", key: "tomato" }) },
// ];

// // ── Detect what user typed ──
// const detect = (text) => {
//   const p = text.toLowerCase();
//   if ((p.includes("rice") || p.includes("paddy")) && (p.includes("disease") || p.includes("blast"))) return { view: "disease", key: "rice" };
//   if (p.includes("tomato") && (p.includes("disease") || p.includes("blight")))  return { view: "disease", key: "tomato" };
//   if (p.includes("rice") || p.includes("paddy"))    return { view: "growth", key: "rice" };
//   if (p.includes("tomato"))                         return { view: "growth", key: "tomato" };
//   if (p.includes("maize") || p.includes("corn"))    return { view: "growth", key: "maize" };
//   if (p.includes("sunflower"))                      return { view: "growth", key: "sunflower" };
//   if (p.includes("groundnut") || p.includes("peanut")) return { view: "growth", key: "groundnut" };
//   return { view: "single", prompt: text };
// };

// // ── Auto-loading image component ──
// function FarmImage({ src, alt, style = {} }) {
//   const [status, setStatus] = useState("loading"); // loading | done | error

//   return (
//     <div style={{ position: "relative", width: "100%", height: "100%", ...style }}>
//       {status === "loading" && (
//         <div style={{
//           position: "absolute", inset: 0,
//           display: "flex", flexDirection: "column",
//           alignItems: "center", justifyContent: "center",
//           background: "#eaf5e0", gap: 8,
//         }}>
//           <div style={{ fontSize: 32 }}>⏳</div>
//           <div style={{ fontSize: 11, color: "#4a7c3f", fontWeight: 600 }}>Loading...</div>
//         </div>
//       )}
//       {status === "error" && (
//         <div style={{
//           position: "absolute", inset: 0,
//           display: "flex", flexDirection: "column",
//           alignItems: "center", justifyContent: "center",
//           background: "#fff5f5", gap: 8,
//         }}>
//           <div style={{ fontSize: 32 }}>🌿</div>
//           <div style={{ fontSize: 11, color: "#c8bfaa" }}>Image loading...</div>
//         </div>
//       )}
//       <img
//         src={src}
//         alt={alt}
//         onLoad={() => setStatus("done")}
//         onError={() => setStatus("error")}
//         style={{
//           width: "100%", height: "100%",
//           objectFit: "cover", display: "block",
//           opacity: status === "done" ? 1 : 0,
//           transition: "opacity 0.4s",
//         }}
//       />
//     </div>
//   );
// }

// export default function ImageGenerator() {
//   const [prompt, setPrompt] = useState("");
//   const [view, setView]     = useState(null); // { view, key } or { view:"single", prompt, url }

//   const generate = () => {
//     if (!prompt.trim()) return;
//     const result = detect(prompt);
//     if (result.view === "single") {
//       setView({
//         view: "single",
//         prompt: result.prompt,
//         url: img(result.prompt),
//       });
//     } else {
//       setView(result);
//     }
//   };

//   const crop    = view?.view === "growth"  ? CROPS[view.key]   : null;
//   const disease = view?.view === "disease" ? DISEASES[view.key]: null;

//   return (
//     <div style={{ padding: 28, background: "#faf6ef", minHeight: "100%" }}>

//       <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, fontWeight: 500, color: "#1a120b", marginBottom: 4 }}>
//         AI Image Generator
//       </h1>
//       <p style={{ fontSize: 13, color: "#c8bfaa", marginBottom: 24 }}>
//         Type any crop — get real growth stage images with farming tips automatically
//       </p>

//       {/* Input */}
//       <div style={{ display: "flex", gap: 12, marginBottom: 14 }}>
//         <input
//           value={prompt}
//           onChange={e => setPrompt(e.target.value)}
//           onKeyDown={e => e.key === "Enter" && generate()}
//           placeholder='e.g. "rice growth"  "tomato disease"  "drip irrigation system"'
//           style={{
//             flex: 1, background: "white", border: "1.5px solid #f0e8d8",
//             borderRadius: 16, padding: "14px 20px", fontSize: 15,
//             fontFamily: "inherit", outline: "none", color: "#1a120b",
//           }}
//         />
//         <button
//           onClick={generate}
//           disabled={!prompt.trim()}
//           style={{
//             background: !prompt.trim() ? "#c8bfaa" : "linear-gradient(135deg,#2d4a1e,#4a7c3f)",
//             color: "white", border: "none", padding: "14px 28px", borderRadius: 16,
//             fontSize: 15, fontWeight: 700, fontFamily: "inherit",
//             cursor: !prompt.trim() ? "not-allowed" : "pointer", whiteSpace: "nowrap",
//           }}
//         >
//           ✨ Generate
//         </button>
//       </div>

//       {/* Suggestions */}
//       <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 28 }}>
//         {SUGGESTIONS.map(s => (
//           <button
//             key={s.label}
//             onClick={() => { setPrompt(s.label); setView(s.action()); }}
//             style={{
//               background: "white", border: "1.5px solid #f0e8d8", borderRadius: 20,
//               padding: "7px 14px", fontSize: 12, cursor: "pointer",
//               fontFamily: "inherit", color: "#4a7c3f", fontWeight: 500,
//             }}
//             onMouseEnter={e => { e.currentTarget.style.borderColor = "#4a7c3f"; e.currentTarget.style.background = "#f4faf0"; }}
//             onMouseLeave={e => { e.currentTarget.style.borderColor = "#f0e8d8"; e.currentTarget.style.background = "white"; }}
//           >
//             {s.label}
//           </button>
//         ))}
//       </div>

//       {/* ── GROWTH STAGES ── */}
//       {view?.view === "growth" && crop && (
//         <div style={{ background: "white", borderRadius: 20, overflow: "hidden", border: "1px solid rgba(0,0,0,0.06)", boxShadow: "0 4px 20px rgba(0,0,0,0.07)" }}>
//           <div style={{ background: `linear-gradient(135deg,#1a3a1a,${crop.color})`, padding: "16px 24px" }}>
//             <div style={{ color: "white", fontFamily: "'Playfair Display',serif", fontSize: 20 }}>{crop.label} — Growth Stages</div>
//             <div style={{ color: "rgba(255,255,255,0.65)", fontSize: 12, marginTop: 4 }}>Images load automatically · Seed → Harvest journey</div>
//           </div>

//           <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 12 }}>
//             {crop.stages.map((stage, i) => (
//               <div key={i} style={{ display: "flex", borderRadius: 14, overflow: "hidden", border: "1px solid #f0e8d8", height: 150 }}>

//                 {/* Number */}
//                 <div style={{
//                   width: 54, flexShrink: 0,
//                   background: `linear-gradient(180deg,#1a3a1a,${crop.color})`,
//                   display: "flex", flexDirection: "column",
//                   alignItems: "center", justifyContent: "center",
//                   color: "white", gap: 4,
//                 }}>
//                   <span style={{ fontSize: 16, fontWeight: 700 }}>{i + 1}</span>
//                 </div>

//                 {/* Image — auto loads */}
//                 <div style={{ width: 200, height: 150, flexShrink: 0, position: "relative", overflow: "hidden" }}>
//                   <FarmImage src={stage.img} alt={stage.name} />
//                 </div>

//                 {/* Info */}
//                 <div style={{ flex: 1, padding: "14px 18px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
//                   <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
//                     <span style={{ fontSize: 15, fontWeight: 700, color: "#1a120b" }}>{stage.name}</span>
//                     <span style={{ fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 20, background: "#eaf5e0", color: crop.color }}>{stage.day}</span>
//                   </div>
//                   <div style={{ background: "#fffbf0", border: "1px solid #f5c842", borderRadius: 8, padding: "8px 12px", fontSize: 12, color: "#5a4000", lineHeight: 1.6 }}>
//                     💡 {stage.hint}
//                   </div>
//                 </div>

//               </div>
//             ))}
//           </div>
//         </div>
//       )}

//       {/* ── DISEASE STAGES ── */}
//       {view?.view === "disease" && disease && (
//         <div style={{ background: "white", borderRadius: 20, overflow: "hidden", border: "1px solid rgba(0,0,0,0.06)", boxShadow: "0 4px 20px rgba(0,0,0,0.07)" }}>
//           <div style={{ background: "linear-gradient(135deg,#6b0000,#c0392b)", padding: "16px 24px" }}>
//             <div style={{ color: "white", fontFamily: "'Playfair Display',serif", fontSize: 20 }}>{disease.label}</div>
//             <div style={{ color: "rgba(255,255,255,0.65)", fontSize: 12, marginTop: 4 }}>Healthy → Infected → Severe → Recovery · Images load automatically</div>
//           </div>

//           <div style={{ padding: 20, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
//             {disease.stages.map((stage, i) => (
//               <div key={i} style={{ background: stage.bg, borderRadius: 14, overflow: "hidden", border: `1.5px solid ${stage.color}30` }}>
//                 <div style={{ height: 180, position: "relative", overflow: "hidden" }}>
//                   <FarmImage src={stage.img} alt={stage.name} />
//                 </div>
//                 <div style={{ padding: "12px 14px" }}>
//                   <div style={{ fontSize: 14, fontWeight: 700, color: "#1a120b", marginBottom: 6 }}>{stage.emoji} {stage.name}</div>
//                   <div style={{ fontSize: 12, color: "#555", lineHeight: 1.55 }}>💡 {stage.hint}</div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       )}

//       {/* ── SINGLE IMAGE ── */}
//       {view?.view === "single" && view.url && (
//         <div style={{ background: "white", borderRadius: 20, overflow: "hidden", border: "1px solid rgba(0,0,0,0.06)", maxWidth: 720, boxShadow: "0 4px 20px rgba(0,0,0,0.07)" }}>
//           <div style={{ height: 420, position: "relative", overflow: "hidden" }}>
//             <FarmImage src={view.url} alt={view.prompt} />
//           </div>
//           <div style={{ padding: "14px 20px", borderTop: "1px solid #f0e8d8", fontSize: 13, color: "#555" }}>
//             📝 {view.prompt}
//           </div>
//         </div>
//       )}

//     </div>
//   );
// }





// import React, { useState } from "react";
// import axios from "axios";

// const API_BASE = "http://127.0.0.1:8000";

// const SUGGESTIONS = [
//   { label: "🌾 Rice Growth",       prompt: "Show rice paddy growth stages from seed to harvest" },
//   { label: "🍅 Tomato Growth",     prompt: "Show tomato plant growth stages from seed to harvest" },
//   { label: "🌽 Maize Growth",      prompt: "Show maize corn growth stages from seed to harvest" },
//   { label: "🌻 Sunflower Growth",  prompt: "Show sunflower growth stages from seed to harvest" },
//   { label: "🥜 Groundnut Growth",  prompt: "Show groundnut growth stages from seed to harvest" },
//   { label: "🌸 Cotton Growth",     prompt: "Show cotton plant growth stages from seed to harvest" },
//   { label: "🍃 Rice Blast Disease",prompt: "Show rice blast disease stages and treatment" },
//   { label: "🐛 Tomato Disease",    prompt: "Show tomato blight disease stages and recovery" },
//   { label: "💧 Drip Irrigation",   prompt: "Show drip irrigation system in farm field" },
//   { label: "🌿 Healthy Farm",      prompt: "Beautiful healthy green farm field Tamil Nadu" },
//   { label: "🚜 Harvesting",        prompt: "Farmers harvesting crops in Tamil Nadu field" },
//   { label: "🧪 Fertilizer Apply",  prompt: "Farmer applying fertilizer in farm field" },
// ];

// export default function ImageGenerator() {
//   const [prompt, setPrompt]   = useState("");
//   const [result, setResult]   = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError]     = useState(null);

//   const generate = async () => {
//     if (!prompt.trim()) return;
//     setLoading(true); setResult(null); setError(null);
//     try {
//       const res = await axios.post(`${API_BASE}/image/generate`, { prompt });
//       setResult(res.data);
//     } catch (err) {
//       setError(err?.response?.data?.error || err.message || "Generation failed. Check backend.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const imgUrl = (path) => {
//     if (!path) return null;
//     const filename = path.split(/[\\/]/).pop();
//     return `${API_BASE}/image/file/${filename}`;
//   };

//   return (
//     <div style={{ padding: 28, background: "#faf6ef", minHeight: "100%" }}>

//       {/* Header */}
//       <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, fontWeight: 500, color: "#1a120b", marginBottom: 4 }}>
//         AI Image Generator
//       </h1>
//       <p style={{ fontSize: 13, color: "#c8bfaa", marginBottom: 24 }}>
//         Generate crop growth timelines, disease stages, and farming visuals
//       </p>

//       {/* Prompt input */}
//       <div style={{ display: "flex", gap: 12, marginBottom: 14 }}>
//         <input
//           value={prompt}
//           onChange={e => setPrompt(e.target.value)}
//           onKeyDown={e => e.key === "Enter" && generate()}
//           placeholder='e.g. "Show rice paddy growth stages from seed to harvest"'
//           style={{
//             flex: 1, background: "white", border: "1.5px solid #f0e8d8",
//             borderRadius: 16, padding: "14px 20px", fontSize: 15,
//             fontFamily: "inherit", outline: "none", color: "#1a120b",
//           }}
//         />
//         <button
//           onClick={generate}
//           disabled={loading || !prompt.trim()}
//           style={{
//             background: loading || !prompt.trim() ? "#c8bfaa" : "linear-gradient(135deg, #2d4a1e, #4a7c3f)",
//             color: "white", border: "none",
//             padding: "14px 28px", borderRadius: 16,
//             fontSize: 15, fontWeight: 700,
//             fontFamily: "inherit", cursor: loading ? "not-allowed" : "pointer",
//             whiteSpace: "nowrap",
//           }}
//         >
//           {loading ? "⏳ Generating..." : "✨ Generate"}
//         </button>
//       </div>

//       {/* Suggestion chips */}
//       <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 28 }}>
//         {SUGGESTIONS.map(s => (
//           <button
//             key={s.label}
//             onClick={() => setPrompt(s.prompt)}
//             style={{
//               background: prompt === s.prompt ? "#f4faf0" : "white",
//               border: `1.5px solid ${prompt === s.prompt ? "#4a7c3f" : "#f0e8d8"}`,
//               borderRadius: 20, padding: "7px 14px",
//               fontSize: 12, cursor: "pointer",
//               fontFamily: "inherit",
//               color: prompt === s.prompt ? "#4a7c3f" : "#555",
//               fontWeight: 500, transition: "all 0.15s",
//             }}
//           >
//             {s.label}
//           </button>
//         ))}
//       </div>

//       {/* Loading */}
//       {loading && (
//         <div style={{
//           background: "white", borderRadius: 20, padding: 60,
//           textAlign: "center", border: "1px solid rgba(0,0,0,0.06)",
//         }}>
//           <div style={{ fontSize: 56, marginBottom: 16 }}>🌱</div>
//           <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 20, fontWeight: 500, color: "#1a120b", marginBottom: 8 }}>
//             Generating your farming image...
//           </div>
//           <div style={{ fontSize: 13, color: "#c8bfaa", marginBottom: 24 }}>
//             Creating a realistic panoramic image · Takes 20–40 seconds
//           </div>
//           <div style={{ display: "flex", justifyContent: "center", gap: 8 }}>
//             {[0,1,2].map(d => (
//               <span key={d} style={{
//                 width: 12, height: 12, background: "#4a7c3f",
//                 borderRadius: "50%", display: "inline-block",
//                 animation: `bounce 1.2s infinite ${d * 0.2}s`,
//               }}/>
//             ))}
//           </div>
//         </div>
//       )}

//       {/* Error */}
//       {error && (
//         <div style={{
//           background: "#fff5f5", border: "1px solid #ffa0a0",
//           borderRadius: 16, padding: "16px 20px",
//           fontSize: 14, color: "#8b0000", marginBottom: 20,
//         }}>
//           ❌ {error}
//         </div>
//       )}

//       {/* ── GROWTH STAGES — single panoramic image + stage labels ── */}
//       {result?.type === "growth_stages" && (
//         <div style={{ background: "white", borderRadius: 20, overflow: "hidden", border: "1px solid rgba(0,0,0,0.06)", boxShadow: "0 4px 24px rgba(0,0,0,0.08)" }}>

//           {/* Header bar */}
//           <div style={{ background: "linear-gradient(135deg, #2d4a1e, #4a7c3f)", padding: "16px 24px", display: "flex", alignItems: "center", gap: 12 }}>
//             <span style={{ fontSize: 24 }}>🌱</span>
//             <div>
//               <div style={{ color: "white", fontFamily: "'Playfair Display',serif", fontSize: 18, fontWeight: 500 }}>
//                 {result.crop.charAt(0).toUpperCase() + result.crop.slice(1)} Growth Timeline
//               </div>
//               <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 12, marginTop: 2 }}>
//                 Seed → Harvest · Real farming methodology
//               </div>
//             </div>
//           </div>

//           {/* THE MAIN PANORAMIC IMAGE */}
//           <div style={{ width: "100%", position: "relative" }}>
//             <img
//               src={imgUrl(result.image_path)}
//               alt="Growth Timeline"
//               style={{ width: "100%", display: "block", maxHeight: 420, objectFit: "cover" }}
//             />
//           </div>

//           {/* Stage labels row below image */}
//           {result.stages && (
//             <div style={{
//               display: "grid",
//               gridTemplateColumns: `repeat(${result.stages.length}, 1fr)`,
//               borderTop: "1px solid #f0e8d8",
//               background: "#faf6ef",
//             }}>
//               {result.stages.map((stage, i) => (
//                 <div key={i} style={{
//                   padding: "12px 8px",
//                   textAlign: "center",
//                   borderRight: i < result.stages.length - 1 ? "1px solid #f0e8d8" : "none",
//                 }}>
//                   <div style={{ fontSize: 11, fontWeight: 700, color: "#4a7c3f", marginBottom: 2 }}>
//                     Stage {i + 1}
//                   </div>
//                   <div style={{ fontSize: 12, fontWeight: 600, color: "#1a120b" }}>
//                     {stage}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}

//           {/* Farmer tips accordion */}
//           {result.hints && (
//             <div style={{ padding: "16px 24px", borderTop: "1px solid #f0e8d8" }}>
//               <div style={{ fontSize: 13, fontWeight: 700, color: "#1a120b", marginBottom: 12 }}>
//                 💡 Farmer Tips by Stage
//               </div>
//               <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 10 }}>
//                 {result.hints.map((hint, i) => (
//                   <div key={i} style={{
//                     background: "#fffbf0", border: "1px solid #f5c842",
//                     borderRadius: 10, padding: "10px 14px",
//                     display: "flex", gap: 10, alignItems: "flex-start",
//                   }}>
//                     <span style={{
//                       width: 22, height: 22, borderRadius: "50%",
//                       background: "#2d4a1e", color: "white",
//                       fontSize: 11, fontWeight: 700,
//                       display: "flex", alignItems: "center", justifyContent: "center",
//                       flexShrink: 0,
//                     }}>{i + 1}</span>
//                     <div>
//                       <div style={{ fontSize: 10, fontWeight: 700, color: "#4a7c3f", marginBottom: 2 }}>
//                         {result.stages?.[i] || `Stage ${i + 1}`}
//                       </div>
//                       <div style={{ fontSize: 12, color: "#5a4000", lineHeight: 1.5 }}>{hint}</div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}

//           {/* Download button */}
//           <div style={{ padding: "12px 24px", borderTop: "1px solid #f0e8d8", display: "flex", justifyContent: "flex-end" }}>
//             <a
//               href={imgUrl(result.image_path)}
//               download="growth-timeline.png"
//               style={{
//                 background: "linear-gradient(135deg, #2d4a1e, #4a7c3f)",
//                 color: "white", textDecoration: "none",
//                 padding: "9px 20px", borderRadius: 12,
//                 fontSize: 13, fontWeight: 600,
//               }}
//             >
//               ⬇ Download Image
//             </a>
//           </div>
//         </div>
//       )}

//       {/* ── DISEASE STAGES — single 4-panel image + labels ── */}
//       {result?.type === "disease_stages" && (
//         <div style={{ background: "white", borderRadius: 20, overflow: "hidden", border: "1px solid rgba(0,0,0,0.06)", boxShadow: "0 4px 24px rgba(0,0,0,0.08)" }}>

//           <div style={{ background: "linear-gradient(135deg, #8b0000, #c0392b)", padding: "16px 24px", display: "flex", alignItems: "center", gap: 12 }}>
//             <span style={{ fontSize: 24 }}>🔬</span>
//             <div>
//               <div style={{ color: "white", fontFamily: "'Playfair Display',serif", fontSize: 18, fontWeight: 500 }}>
//                 {result.crop.charAt(0).toUpperCase() + result.crop.slice(1)} Disease Progression
//               </div>
//               <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 12, marginTop: 2 }}>
//                 Healthy → Infected → Severe → Recovery
//               </div>
//             </div>
//           </div>

//           {/* Main combined disease image */}
//           <img
//             src={imgUrl(result.image_path)}
//             alt="Disease Stages"
//             style={{ width: "100%", display: "block" }}
//           />

//           {/* Stage labels */}
//           {result.stages && (
//             <div style={{
//               display: "grid",
//               gridTemplateColumns: `repeat(${result.stages.length}, 1fr)`,
//               borderTop: "1px solid #f0e8d8",
//               background: "#faf6ef",
//             }}>
//               {["✅","⚠️","❌","💊"].map((emoji, i) => (
//                 <div key={i} style={{
//                   padding: "12px 8px", textAlign: "center",
//                   borderRight: i < result.stages.length - 1 ? "1px solid #f0e8d8" : "none",
//                 }}>
//                   <div style={{ fontSize: 18, marginBottom: 4 }}>{emoji}</div>
//                   <div style={{ fontSize: 12, fontWeight: 600, color: "#1a120b" }}>
//                     {result.stages[i]}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}

//           {/* Treatment tips */}
//           {result.hints && (
//             <div style={{ padding: "16px 24px", borderTop: "1px solid #f0e8d8" }}>
//               <div style={{ fontSize: 13, fontWeight: 700, color: "#1a120b", marginBottom: 12 }}>🩺 Treatment Guide</div>
//               <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 10 }}>
//                 {result.hints.map((hint, i) => {
//                   const colors = ["#f4faf0","#fffbf0","#fff5f5","#f0f6ff"];
//                   const borders = ["#4a7c3f","#e8a030","#e74c3c","#3a6186"];
//                   return (
//                     <div key={i} style={{ background: colors[i], border: `1px solid ${borders[i]}40`, borderRadius: 10, padding: "10px 14px" }}>
//                       <div style={{ fontSize: 11, fontWeight: 700, color: borders[i], marginBottom: 4 }}>
//                         {result.stages?.[i]}
//                       </div>
//                       <div style={{ fontSize: 12, color: "#333", lineHeight: 1.5 }}>{hint}</div>
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>
//           )}

//           <div style={{ padding: "12px 24px", borderTop: "1px solid #f0e8d8", display: "flex", justifyContent: "flex-end" }}>
//             <a href={imgUrl(result.image_path)} download="disease-stages.png" style={{ background: "#c0392b", color: "white", textDecoration: "none", padding: "9px 20px", borderRadius: 12, fontSize: 13, fontWeight: 600 }}>
//               ⬇ Download Image
//             </a>
//           </div>
//         </div>
//       )}

//       {/* ── SINGLE IMAGE ── */}
//       {result?.type === "single" && result.image_path && (
//         <div style={{ background: "white", borderRadius: 20, overflow: "hidden", border: "1px solid rgba(0,0,0,0.06)", boxShadow: "0 4px 24px rgba(0,0,0,0.08)", maxWidth: 700 }}>
//           <img src={imgUrl(result.image_path)} alt="Generated" style={{ width: "100%", display: "block" }}/>
//           <div style={{ padding: "14px 20px", borderTop: "1px solid #f0e8d8", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
//             <div style={{ fontSize: 13, color: "#555" }}>📝 {prompt}</div>
//             <a href={imgUrl(result.image_path)} download="farm-image.png" style={{ background: "linear-gradient(135deg, #2d4a1e, #4a7c3f)", color: "white", textDecoration: "none", padding: "7px 16px", borderRadius: 10, fontSize: 12, fontWeight: 600 }}>
//               ⬇ Download
//             </a>
//           </div>
//         </div>
//       )}

//       <style>{`
//         @keyframes bounce { 0%,60%,100%{transform:translateY(0)} 30%{transform:translateY(-7px)} }
//       `}</style>
//     </div>
//   );
// }

import React, { useState } from "react";
import axios from "axios";

const API_BASE = "http://127.0.0.1:8000";

const imgUrl = (path) => {
  if (!path) return null;
  return `${API_BASE}/image/file/${path.split(/[\\/]/).pop()}`;
};

const SUGGESTIONS = [
  { label: "🌾 Rice Growth",        prompt: "rice growth stages from seed to harvest" },
  { label: "🍅 Tomato Growth",      prompt: "tomato growth stages from seed to harvest" },
  { label: "🌽 Maize Growth",       prompt: "maize corn growth stages from seed to harvest" },
  { label: "🌻 Sunflower Growth",   prompt: "sunflower growth stages from seed to harvest" },
  { label: "🥜 Groundnut Growth",   prompt: "groundnut growth stages from seed to harvest" },
  { label: "🌸 Cotton Growth",      prompt: "cotton growth stages from seed to harvest" },
  { label: "🍃 Rice Blast Disease", prompt: "rice blast disease stages and treatment" },
  { label: "🐛 Tomato Disease",     prompt: "tomato blight disease stages and recovery" },
  { label: "💧 Drip Irrigation",    prompt: "drip irrigation system in vegetable farm" },
  { label: "🌿 Healthy Farm",       prompt: "beautiful healthy green farm field Tamil Nadu" },
  { label: "🚜 Harvest Scene",      prompt: "farmers harvesting crops Tamil Nadu" },
  { label: "🧪 Fertilizer",         prompt: "farmer applying fertilizer in farm field" },
];

// Single image card with loading state
function ImageCard({ path, alt, style = {} }) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError]   = useState(false);
  const url = imgUrl(path);

  if (!url) return (
    <div style={{ width: "100%", height: "100%", background: "#eaf5e0", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, ...style }}>
      🌿
    </div>
  );

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", background: "#eaf5e0", ...style }}>
      {!loaded && !error && (
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8 }}>
          <div style={{ fontSize: 28 }}>⏳</div>
          <div style={{ fontSize: 11, color: "#4a7c3f", fontWeight: 600 }}>Loading...</div>
        </div>
      )}
      {error && (
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ fontSize: 32 }}>🌿</div>
        </div>
      )}
      <img
        src={url}
        alt={alt}
        onLoad={() => setLoaded(true)}
        onError={() => setError(true)}
        style={{
          width: "100%", height: "100%", objectFit: "cover",
          display: loaded ? "block" : "none",
        }}
      />
    </div>
  );
}

export default function ImageGenerator() {
  const [prompt, setPrompt]   = useState("");
  const [result, setResult]   = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);

  const generate = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setResult(null);
    setError(null);
    try {
      const res = await axios.post(`${API_BASE}/image/generate`, { prompt });
      setResult(res.data);
    } catch (err) {
      setError(err?.response?.data?.error || err.message || "Generation failed. Make sure backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 28, background: "#faf6ef", minHeight: "100%" }}>

      {/* Header */}
      <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, fontWeight: 500, color: "#1a120b", marginBottom: 4 }}>
        AI Image Generator
      </h1>
      <p style={{ fontSize: 13, color: "#c8bfaa", marginBottom: 24 }}>
        Type any crop or farming topic — get real AI-generated images with farming tips
      </p>

      {/* Input row */}
      <div style={{ display: "flex", gap: 12, marginBottom: 14 }}>
        <input
          value={prompt}
          onChange={e => setPrompt(e.target.value)}
          onKeyDown={e => e.key === "Enter" && generate()}
          placeholder='e.g. "rice growth stages"  or  "tomato disease"  or  "drip irrigation"'
          style={{
            flex: 1, background: "white", border: "1.5px solid #f0e8d8",
            borderRadius: 16, padding: "14px 20px", fontSize: 15,
            fontFamily: "inherit", outline: "none", color: "#1a120b",
          }}
        />
        <button
          onClick={generate}
          disabled={loading || !prompt.trim()}
          style={{
            background: loading || !prompt.trim() ? "#c8bfaa" : "linear-gradient(135deg,#2d4a1e,#4a7c3f)",
            color: "white", border: "none", padding: "14px 28px", borderRadius: 16,
            fontSize: 15, fontWeight: 700, fontFamily: "inherit",
            cursor: loading || !prompt.trim() ? "not-allowed" : "pointer", whiteSpace: "nowrap",
          }}
        >
          {loading ? "⏳ Generating..." : "✨ Generate"}
        </button>
      </div>

      {/* Suggestion chips */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 28 }}>
        {SUGGESTIONS.map(s => (
          <button
            key={s.label}
            onClick={() => setPrompt(s.prompt)}
            style={{
              background: prompt === s.prompt ? "#f4faf0" : "white",
              border: `1.5px solid ${prompt === s.prompt ? "#4a7c3f" : "#f0e8d8"}`,
              borderRadius: 20, padding: "7px 14px", fontSize: 12,
              cursor: "pointer", fontFamily: "inherit",
              color: prompt === s.prompt ? "#4a7c3f" : "#555", fontWeight: 500,
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "#4a7c3f"; e.currentTarget.style.background = "#f4faf0"; }}
            onMouseLeave={e => {
              if (prompt !== s.prompt) {
                e.currentTarget.style.borderColor = "#f0e8d8";
                e.currentTarget.style.background = "white";
              }
            }}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Loading */}
      {loading && (
        <div style={{ background: "white", borderRadius: 20, padding: 60, textAlign: "center", border: "1px solid rgba(0,0,0,0.06)" }}>
          <div style={{ fontSize: 56, marginBottom: 16 }}>🌱</div>
          <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 20, color: "#1a120b", marginBottom: 8 }}>
            Generating your farming images...
          </div>
          <div style={{ fontSize: 13, color: "#c8bfaa", marginBottom: 4 }}>
            Growth stages: generates one image per stage (6 images = ~3 mins)
          </div>
          <div style={{ fontSize: 13, color: "#c8bfaa", marginBottom: 24 }}>
            Single image: ~20–40 seconds
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: 8 }}>
            {[0,1,2].map(d => (
              <span key={d} style={{ width: 12, height: 12, background: "#4a7c3f", borderRadius: "50%", display: "inline-block", animation: `bounce 1.2s infinite ${d*0.2}s` }}/>
            ))}
          </div>
        </div>
      )}

      {/* Error */}
      {error && (
        <div style={{ background: "#fff5f5", border: "1px solid #ffa0a0", borderRadius: 16, padding: "16px 20px", fontSize: 14, color: "#8b0000", marginBottom: 20 }}>
          ❌ {error}
        </div>
      )}

      {/* ── GROWTH STAGES ── */}
      {result?.type === "growth_stages" && (
        <div style={{ background: "white", borderRadius: 20, overflow: "hidden", border: "1px solid rgba(0,0,0,0.06)", boxShadow: "0 4px 20px rgba(0,0,0,0.07)" }}>

          <div style={{ background: "linear-gradient(135deg,#1a3a1a,#2d6a4f)", padding: "16px 24px" }}>
            <div style={{ color: "white", fontFamily: "'Playfair Display',serif", fontSize: 20 }}>
              {result.crop} — Growth Stages
            </div>
            <div style={{ color: "rgba(255,255,255,0.65)", fontSize: 12, marginTop: 4 }}>
              Seed → Harvest · AI generated images with real farming methodology
            </div>
          </div>

          <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 12 }}>
            {result.stages.map((stage, i) => (
              <div key={i} style={{ display: "flex", borderRadius: 14, overflow: "hidden", border: "1px solid #f0e8d8", height: 160 }}>

                {/* Stage number */}
                <div style={{
                  width: 54, flexShrink: 0,
                  background: "linear-gradient(180deg,#1a3a1a,#2d6a4f)",
                  display: "flex", flexDirection: "column",
                  alignItems: "center", justifyContent: "center",
                  color: "white",
                }}>
                  <span style={{ fontSize: 18, fontWeight: 700 }}>{i + 1}</span>
                </div>

                {/* Image */}
                <div style={{ width: 200, height: 160, flexShrink: 0, overflow: "hidden" }}>
                  {stage.image_path
                    ? <ImageCard path={stage.image_path} alt={stage.name} />
                    : <div style={{ width: "100%", height: "100%", background: "#fff5f5", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: "#e74c3c", padding: 8, textAlign: "center" }}>
                        ⚠️ {stage.error || "Image failed"}
                      </div>
                  }
                </div>

                {/* Info */}
                <div style={{ flex: 1, padding: "14px 18px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                    <span style={{ fontSize: 15, fontWeight: 700, color: "#1a120b" }}>{stage.name}</span>
                    <span style={{ fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 20, background: "#eaf5e0", color: "#2d6a4f" }}>{stage.day}</span>
                  </div>
                  <div style={{ background: "#fffbf0", border: "1px solid #f5c842", borderRadius: 8, padding: "8px 12px", fontSize: 12, color: "#5a4000", lineHeight: 1.6 }}>
                    💡 {stage.hint}
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── DISEASE STAGES ── */}
      {result?.type === "disease_stages" && (
        <div style={{ background: "white", borderRadius: 20, overflow: "hidden", border: "1px solid rgba(0,0,0,0.06)", boxShadow: "0 4px 20px rgba(0,0,0,0.07)" }}>

          <div style={{ background: "linear-gradient(135deg,#6b0000,#c0392b)", padding: "16px 24px" }}>
            <div style={{ color: "white", fontFamily: "'Playfair Display',serif", fontSize: 20 }}>
              {result.label} — Disease Progression
            </div>
            <div style={{ color: "rgba(255,255,255,0.65)", fontSize: 12, marginTop: 4 }}>
              Healthy → Infected → Severe → Recovery
            </div>
          </div>

          <div style={{ padding: 20, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            {result.stages.map((stage, i) => {
              const bgs     = ["#f4faf0","#fffbf0","#fff5f5","#f0f6ff"];
              const borders = ["#4a7c3f","#e8a030","#e74c3c","#3a6186"];
              const emojis  = ["✅","⚠️","❌","💊"];
              return (
                <div key={i} style={{ background: bgs[i], borderRadius: 14, overflow: "hidden", border: `1.5px solid ${borders[i]}30` }}>
                  <div style={{ height: 200, overflow: "hidden", position: "relative" }}>
                    {stage.image_path
                      ? <ImageCard path={stage.image_path} alt={stage.name} />
                      : <div style={{ width: "100%", height: "100%", background: "#fff5f5", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: "#e74c3c" }}>⚠️ Failed</div>
                    }
                  </div>
                  <div style={{ padding: "12px 14px" }}>
                    <div style={{ fontSize: 14, fontWeight: 700, color: "#1a120b", marginBottom: 6 }}>{emojis[i]} {stage.name}</div>
                    <div style={{ fontSize: 12, color: "#555", lineHeight: 1.55 }}>💡 {stage.hint}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ── SINGLE IMAGE ── */}
      {result?.type === "single" && result.image_path && (
        <div style={{ background: "white", borderRadius: 20, overflow: "hidden", border: "1px solid rgba(0,0,0,0.06)", maxWidth: 720, boxShadow: "0 4px 20px rgba(0,0,0,0.07)" }}>
          <div style={{ height: 440, position: "relative", overflow: "hidden" }}>
            <ImageCard path={result.image_path} alt={prompt} />
          </div>
          <div style={{ padding: "14px 20px", borderTop: "1px solid #f0e8d8", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ fontSize: 13, color: "#555" }}>📝 {prompt}</div>
            <a
              href={imgUrl(result.image_path)}
              download="farm-image.png"
              style={{ background: "linear-gradient(135deg,#2d4a1e,#4a7c3f)", color: "white", textDecoration: "none", padding: "7px 16px", borderRadius: 10, fontSize: 12, fontWeight: 600 }}
            >
              ⬇ Download
            </a>
          </div>
        </div>
      )}

      <style>{`
        @keyframes bounce { 0%,60%,100%{transform:translateY(0)} 30%{transform:translateY(-7px)} }
      `}</style>
    </div>
  );
}



