import React from "react";
import "./StatusBox.css";

function StatusBox() {
  return (
    <div className="status-box">
      {/* Profile pic + input */}
      <div className="status-top">
        <img src="/ME.jpg" alt="Profile" className="status-profile-pic" />
        <input
          type="text"
          placeholder="Post a status update"
          className="status-input"
        />
        <button className="status-photo-btn">📷</button>
      </div>

      {/* Options: Photo, Reels, Life Event */}
      <div className="status-options">
        <button className="option photo">📸 Photo</button>
        <button className="option reels">🎬 Reels</button>
        <button className="option life-event">📍 Life Event</button>
      </div>
    </div>
  );
}

export default StatusBox;
