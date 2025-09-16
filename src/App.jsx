import React, { useState } from "react";
import Header from "./components/Header";
import ProfileHeader from "./components/ProfileHeader";
import Tabs from "./components/Tabs";
import Featured from "./components/Featured";
import Posts from "./components/Posts";
import Intro from "./components/Intro";
import Photos from "./components/Photos";
import Reels from "./components/Reels"; // ✅ import Reels.jsx

function App() {
  const [activeTab, setActiveTab] = useState("posts");

  return (
    <div className="App">
      <Header />
      <ProfileHeader />

      {/* Tabs */}
      <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Tab Content */}
      {activeTab === "posts" && (
        <>
          <Featured />
          <Posts />
        </>
      )}

      {activeTab === "about" && <Intro />}
      {activeTab === "reels" && <Reels />}  {/* ✅ use separate component */}
      {activeTab === "photos" && <Photos />}
    </div>
  );
}

export default App;
