// import React from "react";
// import AlertCard from "../components/AlertCard";

// const Alerts = () => {

//   const alerts = [
//     {
//       title: "Heavy Rain Alert",
//       message: "Heavy rainfall expected tomorrow."
//     },
//     {
//       title: "Government Scheme",
//       message: "Apply for PM-KISAN subsidy."
//     }
//   ];

//   return (

//     <div className="p-6 space-y-4">

//       <h1 className="text-xl font-bold">
//         Alerts
//       </h1>

//       {alerts.map((a, i) => (
//         <AlertCard
//           key={i}
//           title={a.title}
//           message={a.message}
//         />
//       ))}

//     </div>
//   );
// };

// export default Alerts;




// import React, { useState } from "react";
// import AlertCard from "../components/AlertCard";

// const ALL_ALERTS = [
//   {
//     type: "danger",
//     icon: "🌧️",
//     title: "Heavy Rain Alert — Red Warning",
//     message: "IMD has issued Red Alert for Coimbatore district. Rainfall of 60–80mm expected over next 24 hours. Drain standing water from fields. Do not spray pesticides today.",
//     time: "1 hour ago · Source: IMD",
//     badgeLabel: "Urgent",
//     category: "weather",
//   },
//   {
//     type: "warning",
//     icon: "⚠️",
//     title: "High Wind Advisory",
//     message: "Wind speeds up to 45 km/h expected in Coimbatore and Tiruppur districts. Secure polythene covers on greenhouses and staking crops.",
//     time: "3 hours ago · Source: IMD",
//     badgeLabel: "Weather",
//     category: "weather",
//   },
//   {
//     type: "success",
//     icon: "💰",
//     title: "PM-KISAN: 19th Installment Released",
//     message: "₹2,000 has been credited to 9.2 crore farmer families. Check your registered bank account. If not received, visit nearest CSC centre with Aadhaar.",
//     time: "2 days ago · Source: PM-KISAN Portal",
//     badgeLabel: "New",
//     category: "scheme",
//   },
//   {
//     type: "info",
//     icon: "🏛️",
//     title: "PMFBY Insurance Enrollment Open",
//     message: "Pradhan Mantri Fasal Bima Yojana enrollment for Rabi 2025–26 is open. Last date: March 31. Premium: 1.5% for Rabi crops. Apply at nearest bank or CSC.",
//     time: "3 days ago · Source: Agriculture Dept.",
//     badgeLabel: "Scheme",
//     category: "scheme",
//   },
//   {
//     type: "success",
//     icon: "🚜",
//     title: "Subsidy on Farm Machinery",
//     message: "Tamil Nadu government offering 50% subsidy on power tillers and seedling transplanters under SMAM scheme. Apply before April 15 at District Agriculture Office.",
//     time: "4 days ago · Source: TNAU",
//     badgeLabel: "Scheme",
//     category: "scheme",
//   },
//   {
//     type: "pest",
//     icon: "🐛",
//     title: "Fall Armyworm Outbreak — Coimbatore",
//     message: "FAW infestation reported in maize fields in Pollachi and Mettupalayam. Apply Spinetoram @ 0.5ml/L or Chlorantraniliprole @ 0.4ml/L. Report to your block agriculture office.",
//     time: "5 days ago · Source: TNAU",
//     badgeLabel: "Pest Alert",
//     category: "pest",
//   },
//   {
//     type: "warning",
//     icon: "🌡️",
//     title: "Heat Wave Watch — Next Week",
//     message: "Temperature may touch 40°C next week across Tamil Nadu plains. Increase irrigation frequency and apply mulching to conserve soil moisture.",
//     time: "6 days ago · Source: IMD",
//     badgeLabel: "Weather",
//     category: "weather",
//   },
//   {
//     type: "info",
//     icon: "📚",
//     title: "Free Soil Testing Camp — Sulur",
//     message: "TNAU is conducting free soil testing and advisory camp at Sulur Block Agriculture Office on March 28. Bring 500g soil sample from your field.",
//     time: "1 week ago · Source: Block Agriculture Office",
//     badgeLabel: "Info",
//     category: "scheme",
//   },
// ];

// const FILTERS = [
//   { label: "All", value: "all" },
//   { label: "🌦 Weather", value: "weather" },
//   { label: "🏛 Schemes", value: "scheme" },
//   { label: "🐛 Pest", value: "pest" },
// ];

// const Alerts = () => {
//   const [active, setActive] = useState("all");

//   const filtered = active === "all" ? ALL_ALERTS : ALL_ALERTS.filter((a) => a.category === active);

//   return (
//     <div className="page-wrapper">
//       <div className="section-header">
//         <div>
//           <h1 className="section-title">Scheme &amp; Weather Alerts</h1>
//           <p className="section-sub">Stay updated with government schemes and weather warnings</p>
//         </div>
//         <span style={{
//           background: "#ffd5d5", color: "#8b0000", fontSize: 12,
//           fontWeight: 600, padding: "6px 14px", borderRadius: 20,
//         }}>🔴 3 New Alerts</span>
//       </div>

//       {/* Filter tabs */}
//       <div style={{ display: "flex", gap: 8, marginBottom: 24, flexWrap: "wrap" }}>
//         {FILTERS.map((f) => (
//           <button
//             key={f.value}
//             onClick={() => setActive(f.value)}
//             style={{
//               padding: "8px 18px", borderRadius: 20, fontSize: 13, fontWeight: 500,
//               cursor: "pointer", border: "1.5px solid", transition: "var(--transition)",
//               fontFamily: "'DM Sans', sans-serif",
//               background: active === f.value ? "var(--moss)" : "white",
//               borderColor: active === f.value ? "var(--moss)" : "var(--parchment)",
//               color: active === f.value ? "white" : "var(--fog)",
//             }}
//           >{f.label}</button>
//         ))}
//       </div>

//       {/* Alert list */}
//       <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
//         {filtered.map((a, i) => (
//           <AlertCard key={i} {...a} />
//         ))}
//         {filtered.length === 0 && (
//           <div style={{ textAlign: "center", padding: 60, color: "var(--fog)", fontSize: 14 }}>
//             No alerts in this category right now.
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Alerts;

import React, { useState } from "react";

const ALERTS = [
  {
    type: "danger", icon: "🌧️", tag: "URGENT",
    title: "Heavy Rain Alert — Red Warning",
    title_ta: "கனமழை எச்சரிக்கை — சிவப்பு அலர்ட்",
    title_ml: "കനത്ത മഴ മുന്നറിയിപ്പ് — ചുവപ്പ് അലർട്ട്",
    message: "IMD has issued Red Alert for Coimbatore district. Rainfall of 60–80mm expected over next 24 hours. Drain standing water from fields. Do not spray pesticides today.",
    message_ta: "கோயம்புத்தூர் மாவட்டத்திற்கு IMD சிவப்பு எச்சரிக்கை. அடுத்த 24 மணி நேரத்தில் 60-80mm மழை எதிர்பார்க்கப்படுகிறது. வயல்களில் தேங்கிய நீரை வடிகட்டுங்கள். இன்று பூச்சிக்கொல்லி தெளிக்காதீர்கள்.",
    message_ml: "കോയമ്പത്തൂർ ജില്ലയ്ക്ക് IMD റെഡ് അലർട്ട് പുറപ്പെടുവിച്ചു. അടുത്ത 24 മണിക്കൂറിൽ 60-80mm മഴ പ്രതീക്ഷിക്കുന്നു. വയലുകളിൽ നിൽക്കുന്ന വെള്ളം ഒഴുക്കി വിടുക.",
    time: "1 hour ago", border: "#e74c3c", bg: "#fff5f5", tagBg: "#ffd5d5", tagColor: "#8b0000",
  },
  {
    type: "success", icon: "💰", tag: "SCHEME",
    title: "PM-KISAN: 19th Installment Released",
    title_ta: "PM-கிசான்: 19வது தவணை வெளியிடப்பட்டது",
    title_ml: "PM-KISAN: 19-ാം ഗഡു പുറത്തിറങ്ങി",
    message: "₹2,000 has been credited to 9.2 crore farmer families. Check your registered bank account. If not received, visit nearest CSC centre with Aadhaar card.",
    message_ta: "₹2,000 9.2 கோடி விவசாயி குடும்பங்களுக்கு வரவு வைக்கப்பட்டுள்ளது. உங்கள் பதிவு செய்யப்பட்ட வங்கி கணக்கை சரிபாருங்கள். கிடைக்காவிட்டால், ஆதார் அட்டையுடன் அருகில் உள்ள CSC மையத்தை அணுகுங்கள்.",
    message_ml: "₹2,000 9.2 കോടി കർഷക കുടുംബങ്ങൾക്ക് ക്രെഡിറ്റ് ചെയ്തു. നിങ്ങളുടെ ബാങ്ക് അക്കൗണ്ട് പരിശോധിക്കുക. ലഭിച്ചില്ലെങ്കിൽ ആധാർ കൊണ്ട് CSC കേന്ദ്രം സന്ദർശിക്കുക.",
    time: "2 days ago", border: "#4a7c3f", bg: "#f4faf0", tagBg: "#d4f5c0", tagColor: "#2d4a1e",
  },
  {
    type: "info", icon: "🏛️", tag: "SCHEME",
    title: "PMFBY Crop Insurance Enrollment Open",
    title_ta: "PMFBY பயிர் காப்பீடு சேர்க்கை திறந்துள்ளது",
    title_ml: "PMFBY വിള ഇൻഷുറൻസ് എൻറോൾമെന്റ് ആരംഭിച്ചു",
    message: "PMFBY enrollment for Rabi 2025-26 is now open. Last date: March 31. Premium: only 1.5% for Rabi crops. Apply at nearest bank or Common Service Centre with land records.",
    message_ta: "ரபி 2025-26க்கான PMFBY சேர்க்கை திறந்துள்ளது. கடைசி தேதி: மார்ச் 31. பிரீமியம்: ரபி பயிர்களுக்கு வெறும் 1.5%. நில ஆவணங்களுடன் அருகில் உள்ள வங்கியில் விண்ணப்பிக்கவும்.",
    message_ml: "റബി 2025-26ന് PMFBY എൻറോൾമെന്റ് ആരംഭിച്ചു. അവസാന തീയതി: മാർച്ച് 31. പ്രീമിയം: 1.5% മാത്രം. ഭൂ രേഖകളുമായി ബാങ്കിൽ അപേക്ഷിക്കുക.",
    time: "3 days ago", border: "#3a6186", bg: "#f0f6ff", tagBg: "#c8e0ff", tagColor: "#3a6186",
  },
  {
    type: "warning", icon: "🐛", tag: "PEST ALERT",
    title: "Fall Armyworm Outbreak — Coimbatore",
    title_ta: "படை புழு தாக்குதல் — கோயம்புத்தூர்",
    title_ml: "ഫോൾ ആർമിവേം ആക്രമണം — കോയമ്പത്തൂർ",
    message: "Fall Armyworm infestation reported in maize fields in Pollachi and Mettupalayam blocks. Apply Spinetoram @ 0.5ml/L or Chlorantraniliprole @ 0.4ml/L. Report to block agriculture office immediately.",
    message_ta: "போளாச்சி மற்றும் மேட்டுப்பாளையம் பகுதிகளில் மக்காசோள வயல்களில் படை புழு தாக்குதல் அறிவிக்கப்பட்டுள்ளது. Spinetoram 0.5ml/L அல்லது Chlorantraniliprole 0.4ml/L தெளிக்கவும். உடனடியாக வட்டார வேளாண்மை அலுவலகத்தில் தெரிவிக்கவும்.",
    message_ml: "പൊള്ളാச്ചി, മേട്ടുപ്പാളയം ബ്ലോക്കുകളിൽ ചോളപ്പാടത്ത് FAW ആക്രമണം റിപ്പോർട്ട് ചെയ്തു. Spinetoram 0.5ml/L അല്ലെങ്കിൽ Chlorantraniliprole 0.4ml/L തളിക്കുക.",
    time: "5 days ago", border: "#e8a030", bg: "#fffbf0", tagBg: "#fff0c0", tagColor: "#8b6000",
  },
  {
    type: "success", icon: "🚜", tag: "SUBSIDY",
    title: "50% Subsidy on Drip Irrigation — Apply Now",
    title_ta: "டிரிப் நீர்ப்பாசனத்தில் 50% மானியம் — இப்போதே விண்ணப்பிக்கவும்",
    title_ml: "ഡ്രിപ്പ് ഇറിഗേഷനിൽ 50% സബ്‌സിഡി — ഇപ്പോൾ അപേക്ഷിക്കുക",
    message: "Tamil Nadu government offers 50% subsidy on drip and sprinkler irrigation systems. Small farmers get 55% subsidy. Apply online at tnhorticulture.gov.in or visit District Horticulture Office.",
    message_ta: "தமிழ்நாடு அரசு டிரிப் மற்றும் ஸ்பிரிங்க்லர் நீர்ப்பாசன அமைப்புகளில் 50% மானியம் அளிக்கிறது. சிறு விவசாயிகளுக்கு 55% மானியம். tnhorticulture.gov.in இல் ஆன்லைனில் விண்ணப்பிக்கவும்.",
    message_ml: "തമിഴ്‌നാട് സർക്കാർ ഡ്രിപ്പ്, സ്പ്രിംഗ്ലർ സിസ്റ്റത്തിൽ 50% സബ്‌സിഡി നൽകുന്നു. ചെറുകിട കർഷകർക്ക് 55%. tnhorticulture.gov.in ൽ ഓൺലൈനിൽ അപേക്ഷിക്കുക.",
    time: "1 week ago", border: "#4a7c3f", bg: "#f4faf0", tagBg: "#d4f5c0", tagColor: "#2d4a1e",
  },
];

const LANG_CONFIG = {
  en: { label: "🇬🇧 English", code: "en-IN", getTitle: a => a.title,    getMsg: a => a.message    },
  ta: { label: "🇮🇳 தமிழ்",  code: "ta-IN", getTitle: a => a.title_ta, getMsg: a => a.message_ta },
  ml: { label: "🇮🇳 മലയാളം",  code: "ml-IN", getTitle: a => a.title_ml, getMsg: a => a.message_ml },
};

export default function Alerts() {
  const [lang, setLang]       = useState("en");
  const [speaking, setSpeaking] = useState(null);  // index of speaking alert
  const [filter, setFilter]   = useState("all");

  const cfg = LANG_CONFIG[lang];

  const speak = (alert, idx) => {
    window.speechSynthesis.cancel();
    if (speaking === idx) { setSpeaking(null); return; }

    const text = `${cfg.getTitle(alert)}. ${cfg.getMsg(alert)}`;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = cfg.code;
    utterance.rate = 0.88;
    utterance.pitch = 1;

    // Try to find a voice for the language
    const voices = window.speechSynthesis.getVoices();
    const match  = voices.find(v => v.lang.startsWith(lang === "ta" ? "ta" : lang === "ml" ? "ml" : "en"));
    if (match) utterance.voice = match;

    utterance.onend   = () => setSpeaking(null);
    utterance.onerror = () => setSpeaking(null);

    setSpeaking(idx);
    window.speechSynthesis.speak(utterance);
  };

  const speakAll = () => {
    window.speechSynthesis.cancel();
    if (speaking === "all") { setSpeaking(null); return; }

    const fullText = ALERTS
      .filter(a => filter === "all" || a.type === filter)
      .map(a => `${cfg.getTitle(a)}. ${cfg.getMsg(a)}`)
      .join(". Next alert. ");

    const utterance = new SpeechSynthesisUtterance(fullText);
    utterance.lang  = cfg.code;
    utterance.rate  = 0.88;

    const voices = window.speechSynthesis.getVoices();
    const match  = voices.find(v => v.lang.startsWith(lang === "ta" ? "ta" : lang === "ml" ? "ml" : "en"));
    if (match) utterance.voice = match;

    utterance.onend   = () => setSpeaking(null);
    utterance.onerror = () => setSpeaking(null);
    setSpeaking("all");
    window.speechSynthesis.speak(utterance);
  };

  const stopAll = () => { window.speechSynthesis.cancel(); setSpeaking(null); };

  const filtered = ALERTS.filter(a => filter === "all" || a.type === filter);

  return (
    <div style={{ padding: 28, background: "#faf6ef", minHeight: "100%" }}>

      {/* Header */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
        <div>
          <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, fontWeight: 500, color: "#1a120b" }}>
            Scheme & Weather Alerts
          </h1>
          <p style={{ fontSize: 13, color: "#c8bfaa", marginTop: 4 }}>
            Stay updated · Click 🔊 on any alert to hear it read aloud
          </p>
        </div>
        <span style={{ background: "#ffd5d5", color: "#8b0000", fontSize: 12, fontWeight: 700, padding: "6px 14px", borderRadius: 20 }}>
          {ALERTS.length} Alerts
        </span>
      </div>

      {/* Controls row */}
      <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap", alignItems: "center" }}>

        {/* Language selector */}
        <div style={{ display: "flex", gap: 6 }}>
          {Object.entries(LANG_CONFIG).map(([code, cfg]) => (
            <button key={code} onClick={() => { stopAll(); setLang(code); }}
              style={{
                padding: "8px 16px", borderRadius: 20, border: "1.5px solid",
                borderColor: lang === code ? "#4a7c3f" : "#f0e8d8",
                background: lang === code ? "#4a7c3f" : "white",
                color: lang === code ? "white" : "#555",
                fontSize: 13, fontWeight: 500, cursor: "pointer",
                fontFamily: "inherit",
              }}>
              {cfg.label}
            </button>
          ))}
        </div>

        {/* Filter */}
        <select
          value={filter}
          onChange={e => setFilter(e.target.value)}
          style={{
            background: "white", border: "1.5px solid #f0e8d8",
            borderRadius: 20, padding: "8px 16px",
            fontSize: 13, fontFamily: "inherit", outline: "none", cursor: "pointer",
          }}>
          <option value="all">All Alerts</option>
          <option value="danger">⚠️ Weather</option>
          <option value="success">✅ Schemes</option>
          <option value="warning">🐛 Pest</option>
          <option value="info">ℹ️ Info</option>
        </select>

        {/* Read All / Stop */}
        <button onClick={speaking === "all" ? stopAll : speakAll}
          style={{
            background: speaking === "all" ? "#e74c3c" : "linear-gradient(135deg, #2d4a1e, #4a7c3f)",
            color: "white", border: "none",
            padding: "8px 20px", borderRadius: 20,
            fontSize: 13, fontWeight: 600,
            cursor: "pointer", fontFamily: "inherit",
            display: "flex", alignItems: "center", gap: 6,
          }}>
          {speaking === "all" ? "⏹ Stop Reading" : "🔊 Read All Alerts"}
        </button>
      </div>

      {/* Alert cards */}
      {filtered.map((alert, i) => (
        <div key={i} style={{
          background: alert.bg,
          borderRadius: 16,
          padding: "18px 20px",
          display: "flex",
          alignItems: "flex-start",
          gap: 14,
          borderLeft: `4px solid ${alert.border}`,
          marginBottom: 14,
          boxShadow: speaking === i ? `0 0 0 2px ${alert.border}` : "none",
          transition: "box-shadow 0.2s",
        }}>
          {/* Icon */}
          <div style={{
            width: 42, height: 42, borderRadius: 10,
            background: alert.tagBg,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 20, flexShrink: 0,
          }}>
            {alert.icon}
          </div>

          {/* Content */}
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6, flexWrap: "wrap", gap: 8 }}>
              <span style={{ fontWeight: 700, fontSize: 14, color: "#1a120b" }}>
                {cfg.getTitle(alert)}
              </span>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{
                  fontSize: 10, fontWeight: 700,
                  padding: "3px 10px", borderRadius: 10,
                  background: alert.tagBg, color: alert.tagColor,
                  letterSpacing: "0.5px",
                }}>
                  {alert.tag}
                </span>
                {/* 🔊 Voice button */}
                <button
                  onClick={() => speak(alert, i)}
                  title={speaking === i ? "Stop" : `Read aloud in ${cfg.label}`}
                  style={{
                    width: 34, height: 34, borderRadius: "50%",
                    background: speaking === i ? alert.border : alert.tagBg,
                    border: `1.5px solid ${alert.border}`,
                    cursor: "pointer", fontSize: 15,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: speaking === i ? "white" : alert.tagColor,
                    transition: "all 0.2s", flexShrink: 0,
                  }}>
                  {speaking === i ? "⏹" : "🔊"}
                </button>
              </div>
            </div>
            <p style={{ fontSize: 13, color: "#555", lineHeight: 1.65, margin: 0 }}>
              {cfg.getMsg(alert)}
            </p>
            <div style={{ fontSize: 11, color: "#c8bfaa", marginTop: 8 }}>
              ⏰ {alert.time}
            </div>
          </div>
        </div>
      ))}

      {/* No results */}
      {filtered.length === 0 && (
        <div style={{ textAlign: "center", padding: 48, color: "#c8bfaa" }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🔔</div>
          <div style={{ fontSize: 16 }}>No alerts in this category</div>
        </div>
      )}
    </div>
  );
}