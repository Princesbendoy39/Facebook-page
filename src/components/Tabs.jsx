import React from "react";
import "../styles/Tabs.css";

function Tabs({ activeTab, setActiveTab }) {
  return (
    <div className="fb-tabs">
      <button
        className={`fb-tab ${activeTab === "posts" ? "active" : ""}`}
        onClick={() => setActiveTab("posts")}
      >
        Posts
      </button>
      <button
        className={`fb-tab ${activeTab === "about" ? "active" : ""}`}
        onClick={() => setActiveTab("about")}
      >
        About
      </button>
      <button
        className={`fb-tab ${activeTab === "reels" ? "active" : ""}`}
        onClick={() => setActiveTab("reels")}
      >
        Reels
      </button>
      <button
        className={`fb-tab ${activeTab === "photos" ? "active" : ""}`}
        onClick={() => setActiveTab("photos")}
      >
        Photos
      </button>
    </div>
  );
}

export default Tabs;
