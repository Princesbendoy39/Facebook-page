import React from "react";
import profileImg from "../assets/ME.jpg";
import { FaImage, FaVideo, FaFlag } from "react-icons/fa"; // changed life-event to flag (same FB icon)
import "../styles/Featured.css";

function Featured() {
  return (
    <div className="featured-section">
      {/* Section Title */}
      <h4 className="section-title">Details</h4>
      <p className="profile-role">ℹ️ Profile · Digital creator</p>

      {/* Edit Public Details Button */}
      <button className="edit-details">Edit Public Details</button>

      {/* --- Post Box --- */}
      <div className="post-box">
        <img src={profileImg} alt="Profile" className="post-profile-pic" />
        <input
          type="text"
          placeholder="Post a status update"
          className="post-input"
        />
        <FaImage className="post-icon" />
      </div>

      {/* --- Post Options --- */}
      <div className="post-options">
        <div className="option">
          <FaImage className="option-icon photo" />
          <span>Photo</span>
        </div>
        <div className="option">
          <FaVideo className="option-icon reels" />
          <span>Reels</span>
        </div>
        <div className="option">
          <FaFlag className="option-icon life-event" />
          <span>Life Event</span>
        </div>
      </div>
    </div>
  );
}

export default Featured;
