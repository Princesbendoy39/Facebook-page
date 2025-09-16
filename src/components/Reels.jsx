import React from "react";
import { MdVideoCameraBack } from "react-icons/md"; // ✅ mas FB style na icon

function Reels() {
  return (
    <div style={{ textAlign: "center", padding: "40px 10px", fontFamily: "Arial, sans-serif" }}>
      {/* Big Reels Icon */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          width: "120px",
          height: "120px",
          borderRadius: "50%",
          background: "#f0f2f5",
          margin: "0 auto 20px auto",
        }}
      >
        <MdVideoCameraBack style={{ fontSize: "60px", color: "#65676b" }} />
      </div>

      {/* Text */}
      <h2 style={{ marginBottom: "10px", color: "#050505" }}>No reels yet</h2>
      <p style={{ marginBottom: "20px", color: "#65676b", fontSize: "14px" }}>
        When you create reels, they’ll appear here.
      </p>

      {/* Button */}
      <button
        style={{
          background: "#1877f2",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
          padding: "10px 24px",
          fontWeight: "600",
          fontSize: "15px",
          cursor: "pointer",
        }}
      >
        Create reel
      </button>
    </div>
  );
}

export default Reels;
