import React, { useState } from "react";
import Intro from "./Intro"; // siguraduhon nga sakto ang path

function Profile() {
  // State para sa active tab
  const [activeTab, setActiveTab] = useState("about");

  // Function para mo-render ang content base sa active tab
  const renderContent = () => {
    switch (activeTab) {
      case "about":
        return <Intro />; // About tab
      case "photos":
        return (
          <div>
            <h2>Photos Gallery</h2>
            <div style={{ display: "flex", gap: "10px" }}>
              <div style={{ width: "100px", height: "100px", background: "#ccc" }}>Photo 1</div>
              <div style={{ width: "100px", height: "100px", background: "#aaa" }}>Photo 2</div>
              <div style={{ width: "100px", height: "100px", background: "#888" }}>Photo 3</div>
            </div>
          </div>
        );
      case "friends":
        return (
          <div>
            <h2>Friends List</h2>
            <ul>
              <li>Jasmen Banda</li>
              <li>Jhon Carlo Tanghinan</li>
              <li>Princess Bendoy</li>
            </ul>
          </div>
        );
      default:
        return <p>Select a tab</p>;
    }
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif", maxWidth: "400px", margin: "0 auto" }}>
      {/* Tabs */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
        <button
          onClick={() => setActiveTab("about")}
          style={{
            background: activeTab === "about" ? "#1877f2" : "#eee",
            color: activeTab === "about" ? "#fff" : "#000",
            flex: 1,
          }}
        >
          About
        </button>
        <button
          onClick={() => setActiveTab("photos")}
          style={{
            background: activeTab === "photos" ? "#1877f2" : "#eee",
            color: activeTab === "photos" ? "#fff" : "#000",
            flex: 1,
          }}
        >
          Photos
        </button>
        <button
          onClick={() => setActiveTab("friends")}
          style={{
            background: activeTab === "friends" ? "#1877f2" : "#eee",
            color: activeTab === "friends" ? "#fff" : "#000",
            flex: 1,
          }}
        >
          Friends
        </button>
      </div>

      {/* Content */}
      <div>{renderContent()}</div>
    </div>
  );
}

export default Profile;
