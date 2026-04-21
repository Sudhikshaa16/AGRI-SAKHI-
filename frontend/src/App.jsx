// import React from "react";
// import { BrowserRouter, Routes, Route } from "react-router-dom";

// import Navbar from "./components/Navbar";
// import Sidebar from "./components/Sidebar";

// import Dashboard from "./pages/Dashboard";
// import ChatbotPage from "./pages/ChatbotPage";
// import CropRecommendation from "./pages/CropRecommendation";
// import FertilizerRecommendation from "./pages/FertilizerRecommendation";
// import DiseaseDetection from "./pages/DiseaseDetection";
// import ImageGenerator from "./pages/ImageGenerator";
// import Alerts from "./pages/Alerts";

// import "./styles.css";

// function App() {

//   return (

//     <BrowserRouter>

//       <Navbar />

//       <div className="app-layout">

//         <Sidebar />

//         <div className="main-content">

//           <Routes>

//             <Route path="/" element={<Dashboard />} />

//             <Route path="/chat" element={<ChatbotPage />} />

//             <Route path="/crop" element={<CropRecommendation />} />

//             <Route path="/fertilizer" element={<FertilizerRecommendation />} />

//             <Route path="/disease" element={<DiseaseDetection />} />

//             <Route path="/image" element={<ImageGenerator />} />

//             <Route path="/alerts" element={<Alerts />} />

//           </Routes>

//         </div>

//       </div>

//     </BrowserRouter>

//   );
// }

// export default App;

// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Sidebar from "./components/Sidebar";
// import Dashboard from "./pages/Dashboard";
// import ChatbotPage from "./pages/ChatbotPage";
// import CropRecommendation from "./pages/CropRecommendation";
// import DiseaseDetection from "./pages/DiseaseDetection";
// import FertilizerRecommendation from "./pages/FertilizerRecommendation";
// import ImageGenerator from "./pages/ImageGenerator";
// import Alerts from "./pages/Alerts";

// const App = () => {
//   return (
//     <>
//       {/* Google Fonts — add to your index.html <head> if preferred */}
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600&family=DM+Sans:wght@300;400;500;600&display=swap');
//         * { margin: 0; padding: 0; box-sizing: border-box; }
//         body { font-family: 'DM Sans', sans-serif; background: #faf6ef; }
//         input, select, textarea, button { font-family: 'DM Sans', sans-serif; }
//         ::-webkit-scrollbar { width: 6px; }
//         ::-webkit-scrollbar-track { background: #faf6ef; }
//         ::-webkit-scrollbar-thumb { background: #c8bfaa; border-radius: 3px; }
//       `}</style>

//       <Router>
//         <Navbar />
//         <div style={{ display: "flex" }}>
//           <Sidebar />
//           <div style={{ flex: 1, overflowY: "auto" }}>
//             <Routes>
//               <Route path="/"            element={<Dashboard />} />
//               <Route path="/chatbot"     element={<ChatbotPage />} />
//               <Route path="/crop"        element={<CropRecommendation />} />
//               <Route path="/disease"     element={<DiseaseDetection />} />
//               <Route path="/fertilizer"  element={<FertilizerRecommendation />} />
//               <Route path="/imagegen"    element={<ImageGenerator />} />
//               <Route path="/alerts"      element={<Alerts />} />
//             </Routes>
//           </div>
//         </div>
//       </Router>
//     </>
//   );
// };

// export default App;

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import ChatbotPage from "./pages/ChatbotPage";
import CropRecommendation from "./pages/CropRecommendation";
import DiseaseDetection from "./pages/DiseaseDetection";
import FertilizerRecommendation from "./pages/FertilizerRecommendation";
import ImageGenerator from "./pages/ImageGenerator";
import Alerts from "./pages/Alerts";

const App = () => {
  
  return (
    <Router>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600&family=DM+Sans:wght@300;400;500;600&display=swap');
        *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
        html { height: 100%; }
        body { height: 100%; font-family: 'DM Sans', sans-serif; background: #faf6ef; overflow: hidden; }
        #root { height: 100%; display: flex; flex-direction: column; }
        input, select, textarea, button { font-family: 'DM Sans', sans-serif; }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #c8bfaa; border-radius: 10px; }
      `}</style>

      {/* Navbar — fixed at top, full width */}
      <div style={{ flexShrink: 0 }}>
        <Navbar />
      </div>

      {/* Body below navbar — sidebar + content */}
      <div style={{
        display: "flex",
        flex: 1,
        overflow: "hidden",   /* prevents double scrollbars */
        height: "calc(100vh - 64px)",
      }}>

        {/* Sidebar — fixed height, no scroll */}
        <div style={{ flexShrink: 0 }}>
          <Sidebar />
        </div>

        {/* Page content — only this scrolls */}
        <div style={{
          flex: 1,
          overflowY: "auto",
          overflowX: "hidden",
          height: "100%",
          background: "#faf6ef",
        }}>
          <Routes>
            <Route path="/"            element={<Dashboard />} />
            <Route path="/chatbot"     element={<ChatbotPage />} />
            <Route path="/crop"        element={<CropRecommendation />} />
            <Route path="/disease"     element={<DiseaseDetection />} />
            <Route path="/fertilizer"  element={<FertilizerRecommendation />} />
            <Route path="/imagegen"    element={<ImageGenerator />} />
            <Route path="/alerts"      element={<Alerts />} />
          </Routes>
        </div>

      </div>
    </Router>
  );
};

export default App;