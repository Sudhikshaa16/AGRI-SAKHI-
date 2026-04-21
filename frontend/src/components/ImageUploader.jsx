// import React from "react";

// const ImageUploader = ({ setImage }) => {

//   const handleChange = (e) => {
//     const file = e.target.files[0];
//     setImage(file);
//   };

//   return (
//     <div className="border p-4 rounded bg-gray-100">

//       <input type="file" onChange={handleChange} />

//     </div>
//   );
// };

// export default ImageUploader;


// import React, { useState, useRef } from "react";

// const ImageUploader = ({ setImage, accept = "image/*" }) => {
//   const [preview, setPreview] = useState(null);
//   const [dragOver, setDragOver] = useState(false);
//   const [hover, setHover] = useState(false);
//   const inputRef = useRef(null);

//   const handleFile = (file) => {
//     if (!file) return;
//     setImage(file);
//     setPreview(URL.createObjectURL(file));
//   };

//   const handleRemove = (e) => {
//     e.stopPropagation();
//     setImage(null);
//     setPreview(null);
//     if (inputRef.current) inputRef.current.value = "";
//   };

//   return (
//     <div
//       onClick={() => !preview && inputRef.current?.click()}
//       onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
//       onDragLeave={() => setDragOver(false)}
//       onDrop={(e) => { e.preventDefault(); setDragOver(false); handleFile(e.dataTransfer.files[0]); }}
//       onMouseEnter={() => setHover(true)}
//       onMouseLeave={() => setHover(false)}
//       style={{
//         border: `2px dashed ${dragOver || hover ? "var(--leaf)" : "var(--fog)"}`,
//         borderRadius: "var(--card-radius)", cursor: preview ? "default" : "pointer",
//         transition: "var(--transition)", overflow: "hidden",
//         background: dragOver || hover ? "#f4faf0" : "var(--cream)",
//         minHeight: 200, display: "flex", alignItems: "center", justifyContent: "center",
//         marginBottom: 20,
//       }}
//     >
//       <input ref={inputRef} type="file" accept={accept} onChange={e => handleFile(e.target.files[0])} style={{ display: "none" }} />

//       {preview ? (
//         <div style={{ position: "relative", width: "100%" }}
//           onMouseEnter={e => e.currentTarget.querySelector(".remove-overlay").style.opacity = "1"}
//           onMouseLeave={e => e.currentTarget.querySelector(".remove-overlay").style.opacity = "0"}
//         >
//           <img src={preview} alt="Plant" style={{ width: "100%", maxHeight: 320, objectFit: "cover", display: "block" }} />
//           <div className="remove-overlay" style={{
//             position: "absolute", inset: 0, background: "rgba(0,0,0,0.4)",
//             display: "flex", alignItems: "center", justifyContent: "center",
//             opacity: 0, transition: "opacity 0.2s"
//           }}>
//             <button onClick={handleRemove} style={{
//               background: "white", color: "#c0392b", border: "none", padding: "8px 18px",
//               borderRadius: "var(--sm-radius)", fontSize: 13, fontWeight: 600, cursor: "pointer"
//             }}>✕ Remove</button>
//           </div>
//         </div>
//       ) : (
//         <div style={{ textAlign: "center", padding: "48px 24px" }}>
//           <div style={{ fontSize: 48, marginBottom: 14 }}>📷</div>
//           <div style={{ fontSize: 16, fontWeight: 600, color: "var(--soil)", marginBottom: 6 }}>
//             Click or drag to upload plant photo
//           </div>
//           <div style={{ fontSize: 13, color: "var(--fog)", marginBottom: 20 }}>
//             Supports JPG, PNG · Max 10MB
//           </div>
//           <button className="btn-primary" style={{ pointerEvents: "none", fontSize: 13, padding: "10px 20px" }}>
//             Choose Photo
//           </button>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ImageUploader;


import React, { useState, useRef } from "react";

const ImageUploader = ({ setImage }) => {
  const [preview, setPreview] = useState(null);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef();

  const handleFile = (file) => {
    if (!file) return;
    setImage(file);
    const url = URL.createObjectURL(file);
    setPreview(url);
  };

  const handleChange = (e) => handleFile(e.target.files[0]);

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    handleFile(e.dataTransfer.files[0]);
  };

  return (
    <div>
      <div
        onClick={() => inputRef.current.click()}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        style={{
          background: dragging ? "#f4faf0" : "#faf6ef",
          border: `2px dashed ${dragging ? "#4a7c3f" : "#c8bfaa"}`,
          borderRadius: 20,
          padding: 48,
          textAlign: "center",
          cursor: "pointer",
          transition: "all 0.2s",
          marginBottom: 16,
        }}
      >
        {preview ? (
          <img
            src={preview}
            alt="Preview"
            style={{ maxHeight: 220, maxWidth: "100%", borderRadius: 12, objectFit: "cover" }}
          />
        ) : (
          <>
            <div style={{ fontSize: 48, marginBottom: 12 }}>📷</div>
            <div style={{ fontSize: 16, fontWeight: 600, color: "#1a120b", marginBottom: 6 }}>
              Click to upload plant photo
            </div>
            <div style={{ fontSize: 13, color: "#c8bfaa" }}>
              Supports JPG, PNG · Max 10MB · Or drag & drop
            </div>
            <div style={{ marginTop: 16 }}>
              <span style={{
                background: "linear-gradient(135deg, #2d4a1e, #4a7c3f)",
                color: "white", borderRadius: 12, padding: "10px 24px",
                fontSize: 14, fontWeight: 600,
              }}>
                Choose Photo
              </span>
            </div>
          </>
        )}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleChange}
        style={{ display: "none" }}
      />
    </div>
  );
};

export default ImageUploader;