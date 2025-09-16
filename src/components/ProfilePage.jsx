import React from "react";
import ProfileHeader from "./ProfileHeader";
import StatusBox from "./StatusBox";
import Posts from "./Posts";

export default function ProfilePage() {
  return (
    <div className="profile-page">
      <ProfileHeader />

      <div className="edit-public">
        <button>Edit public details</button>
      </div>

      {/* Status Box before posts */}
      <StatusBox />

      {/* Posts */}
      <div className="posts-section">
        <Posts />
      </div>
    </div>
  );
}