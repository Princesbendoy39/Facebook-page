import React from "react";
import { FaCamera } from "react-icons/fa"; // 🔹 camera icon
import "../styles/ProfileHeader.css";
import coverImg from "../assets/view.jpg";
import profileImg from "../assets/ME.jpg";

// Friends preview images
import friend1 from "../assets/bata.jpg";
import friend2 from "../assets/b.jpg";
import friend3 from "../assets/p.jpg";
import friend4 from "../assets/y.jpg";
import friend5 from "../assets/g.jpg";
import friend6 from "../assets/m.jpg";
import friend7 from "../assets/bl.jpg";

function ProfileHeader() {
  return (
    <div className="profile-header">
      {/* Cover Photo */}
      <div
        className="cover-photo"
        style={{ backgroundImage: `url(${coverImg})` }}
      >
        {/* 🔹 Cover Camera Icon */}
        <div className="cover-camera">
          <FaCamera />
        </div>
      </div>

      {/* Profile Pic */}
      <div className="profile-pic-container">
        <img src={profileImg} alt="Profile" className="profile-pic" />
        {/* 🔹 Profile Camera Icon */}
        <div className="profile-camera">
          <FaCamera />
        </div>
      </div>

      {/* Profile Info */}
      <div className="profile-info">
        <h2 className="full-name">Princes Rato Bendoy</h2>
        <p className="friends-count">488 followers • 0 following</p>

        {/* Friends Preview */}
        <div className="friends-preview">
          <img src={friend1} alt="Friend 1" />
          <img src={friend2} alt="Friend 2" />
          <img src={friend3} alt="Friend 3" />
          <img src={friend4} alt="Friend 4" />
          <img src={friend5} alt="Friend 5" />
          <img src={friend6} alt="Friend 6" />
          <img src={friend7} alt="Friend 7" />
        </div>

        
      </div>

      {/* Buttons */}
      <div className="profile-buttons">
        <button className="professional-btn">Professional Dashboard</button>

        <div className="action-row">
          <button className="add-story">+ Add to Story</button>
          <button className="more-options">⋯</button>
        </div>
      </div>
    </div>
  );
}

export default ProfileHeader;
