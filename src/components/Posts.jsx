import React from "react";
import {
  FaEllipsisH,
  FaGlobeAmericas,
  FaThumbsUp,
  FaRegCommentAlt,
  FaShare,
} from "react-icons/fa";
import "../styles/Post.css";

import mePic from "../assets/icon.jpg";
import fr6Pic from "../assets/fr6.jpg";
import fr5Pic from "../assets/fr5.jpg";
import fr4Pic from "../assets/fr4.jpg";
import fr3Pic from "../assets/fr3.jpg";
import fr2Pic from "../assets/fr2.jpg";
import fr1Pic from "../assets/fr1.jpg";
import viewPic from "../assets/view.jpg";

export default function Posts() {
  const posts = [
    {
      id: 1,
      profilePic: mePic,
      name: "Princes Bendoy",
      with: "Princes Rato Bendoy",
      time: "Jul 9",
      caption: "Bag o pa gani gasugod ang klase pero nganung hagard namn kayta ani😫",
      translatedCaption:
        "The class has just started but why are we haggard because of this😫",
      images: [fr1Pic, fr2Pic, fr3Pic, fr4Pic, fr5Pic, fr6Pic, viewPic],
      likes: "Leziel Desapor and 32 others",
      comments: 6,
      shares: 0,
    },
  ];

  return (
    <div className="feed">
      {posts.map((post) => (
        <div className="post" key={post.id}>
          {/* Header */}
          <div className="post-header">
            <div className="post-header-left">
              <img
                src={post.profilePic}
                alt="Profile"
                className="post-profile-pic"
              />
              <div className="post-profile-info">
                <h3 className="post-name">
                  {post.name} is with {post.with}.
                </h3>
                <p className="post-meta">
                  {post.time} · <FaGlobeAmericas className="globe-icon" />
                </p>
              </div>
            </div>
            <FaEllipsisH className="post-options" />
          </div>

          {/* Caption */}
          <div className="post-caption">
            <p>{post.caption}</p>
            {post.translatedCaption && (
              <div className="translated-box">
                <p>{post.translatedCaption}</p>
                <small>Translated from Filipino</small>
              </div>
            )}
          </div>

          {/* Image Grid */}
          <div className="photo-grid">
            <div className="grid-top">
              <div className="big-photo">
                <img src={post.images[0]} alt="big" />
              </div>
              <div className="stacked">
                {post.images[1] && (
                  <div className="stacked-item">
                    <img src={post.images[1]} alt="stack1" />
                  </div>
                )}
                {post.images[2] && (
                  <div className="stacked-item">
                    <img src={post.images[2]} alt="stack2" />
                  </div>
                )}
              </div>
            </div>
            <div className="grid-bottom">
              {post.images.slice(3, 6).map((img, idx) => (
                <div key={idx} className="small-photo">
                  <img src={img} alt={`small-${idx}`} />
                  {idx === 2 && post.images.length > 6 && (
                    <div className="more-overlay">
                      +{post.images.length - 6}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="post-stats">
            <div className="likes">
              <span className="reaction-icons">👍❤️</span>
              <span>{post.likes}</span>
            </div>
            <div className="comments-shares">
              <span>{post.comments} Comments</span> ·{" "}
              <span>{post.shares} Shares</span>
            </div>
          </div>

          {/* Actions */}
          <div className="post-actions">
            <button>
              <FaThumbsUp /> Like
            </button>
            <button>
              <FaRegCommentAlt /> Comment
            </button>
            <button>
              <FaShare /> Share
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
