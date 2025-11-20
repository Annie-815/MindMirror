// src/components/Community.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Community.css";

export default function Community() {
  const navigate = useNavigate();
  const [posts, setPosts] = useState([
    { id: 1, user: "Dr. Baddie 🩷", message: "Remember, healing is not linear — but you’re still growing 🌱" },
    { id: 2, user: "Coach Zen 🧘", message: "You don’t need to have it all figured out. Breathe and take the next step." },
  ]);

  const [newPost, setNewPost] = useState("");

  const handlePost = () => {
    if (newPost.trim() === "") return;
    const newEntry = {
      id: posts.length + 1,
      user: "You 💬",
      message: newPost,
    };
    setPosts([newEntry, ...posts]);
    setNewPost("");
  };

  return (
    <div className="community-page">
      {/* Header */}
      <header className="community-header">
        <h1>🌍 MindMirror Community</h1>
        <button className="back-btn" onClick={() => navigate("/dashboard")}>
          ← Back to Dashboard
        </button>
      </header>

      {/* Post form */}
      <section className="community-post-box">
        <textarea
          placeholder="Share something supportive or express how you feel..."
          value={newPost}
          onChange={(e) => setNewPost(e.target.value)}
        ></textarea>
        <button onClick={handlePost} className="post-btn">
          Post Message
        </button>
      </section>

      {/* Posts feed */}
      <section className="community-feed">
        {posts.length === 0 ? (
          <p className="no-posts">No posts yet. Start the conversation 💬</p>
        ) : (
          posts.map((post) => (
            <div key={post.id} className="community-post">
              <h3>{post.user}</h3>
              <p>{post.message}</p>
            </div>
          ))
        )}
      </section>
    </div>
  );
}
