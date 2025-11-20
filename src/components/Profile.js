// src/components/Profile.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Profile.css";

export default function Profile() {
  const navigate = useNavigate();

  const [bio, setBio] = useState(
    "Hey there! I’m on a journey of self-discovery and emotional growth 🌱"
  );
  const [isEditing, setIsEditing] = useState(false);
  const [newBio, setNewBio] = useState(bio);

  const handleSave = () => {
    setBio(newBio);
    setIsEditing(false);
  };

  return (
    <div className="profile-page">
      {/* Header */}
      <header className="profile-header">
        <h1>👤 My MindMirror Profile</h1>
        <button className="back-btn" onClick={() => navigate("/dashboard")}>
          ← Back to Dashboard
        </button>
      </header>

      {/* Profile Info */}
      <section className="profile-info">
        <img
          src="/assets/profile_avatar.png"
          alt="Profile Avatar"
          className="profile-avatar"
        />
        <div className="profile-details">
          <h2 className="profile-name">Ann Karanja</h2>
          <p className="profile-joined">Member since: March 2024</p>

          {isEditing ? (
            <div className="edit-bio">
              <textarea
                value={newBio}
                onChange={(e) => setNewBio(e.target.value)}
              />
              <div className="edit-buttons">
                <button className="save-btn" onClick={handleSave}>
                  Save
                </button>
                <button
                  className="cancel-btn"
                  onClick={() => setIsEditing(false)}
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <>
              <p className="profile-bio">{bio}</p>
              <button
                className="edit-btn"
                onClick={() => setIsEditing(true)}
              >
                Edit Bio
              </button>
            </>
          )}
        </div>
      </section>

      {/* Therapy Progress Section */}
      <section className="therapy-progress">
        <h3>Your Therapy Progress</h3>
        <div className="progress-stats">
          <div className="progress-card">
            <h4>Sessions Completed</h4>
            <p>12</p>
          </div>
          <div className="progress-card">
            <h4>Mood Check-ins</h4>
            <p>34</p>
          </div>
          <div className="progress-card">
            <h4>Reflection Notes</h4>
            <p>19</p>
          </div>
        </div>
      </section>

      {/* Wellness Quote */}
      <section className="quote-section">
        <blockquote>
          "Healing is not about becoming someone new — it's about remembering who you’ve always been."
        </blockquote>
      </section>
    </div>
  );
}
