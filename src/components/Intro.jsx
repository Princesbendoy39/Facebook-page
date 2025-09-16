import React from "react";
import { FaClock, FaCog, FaBan } from "react-icons/fa";
import "../styles/Intro.css";

import photo1 from "../assets/eric.jpg";
import photo2 from "../assets/sy.jpg";
import photo3 from "../assets/meme.jpg";
import photo4 from "../assets/leziel.jpg";
import photo5 from "../assets/chai.jpg";
import photo6 from "../assets/ambot.jpg";

function Intro() {
  const friends = [
    { name: "John Eric", img: photo1 },
    { name: "Syrill Jay", img: photo2 },
    { name: "Sharmine R...", img: photo3 },
    { name: "Leziel Desa...", img: photo4 },
    { name: "Chay Chay...", img: photo5 },
    { name: "Em Salono...", img: photo6 },
  ];

  return (
    <div className="intro-container">
      {/* DETAILS */}
      <h4 className="intro-heading">Details</h4>
      <p className="intro-detail">
        <p className="intro" />ℹ️ Profile · Digital creator
      </p>

      <hr className="intro-divider" />

      {/* PROFILE TRANSPARENCY */}
      <div className="intro-section-header">
        <h4 className="intro-heading">Profile transparency</h4>
        <a href="#" className="intro-link">See all</a>
      </div>

      <p className="intro-text">
        Facebook is showing information to help you understand the purpose of this profile.
      </p>
      <ul className="intro-list">
        <li className="intro-list-item">
          <FaClock className="circle-icon" /> Profile created August 16, 2022
        </li>
        <li className="intro-list-item">
          <FaCog className="circle-icon" /> Professional mode turned on
        </li>
        <li className="intro-list-item">
          <FaBan className="circle-icon" /> This Profile is not currently running ads.
        </li>
      </ul>

      <button className="intro-button">Edit Public Details</button>

      <hr className="intro-divider" />

      {/* FRIENDS */}
      <div className="intro-section-header">
        <h4 className="intro-heading">Friends</h4>
        <a href="#" className="intro-link">See all</a>
      </div>
      <p className="intro-subtext">112 friends</p>

      <div className="intro-friends-grid">
        {friends.map((friend, index) => (
          <div key={index} className="intro-friend-card">
            <img src={friend.img} alt={friend.name} className="intro-friend-img" />
            <p className="intro-friend-name">{friend.name}</p>
          </div>
        ))}
      </div>

      <button className="intro-button">See all About</button>
    </div>
  );
}

export default Intro;
