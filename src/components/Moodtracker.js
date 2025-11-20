// src/components/MoodTracker.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Moodtracker.css";

export default function MoodTracker() {
  const navigate = useNavigate();

  const moods = [
    { emoji: "😄", label: "Happy" },
    { emoji: "😔", label: "Sad" },
    { emoji: "😡", label: "Angry" },
    { emoji: "😰", label: "Anxious" },
    { emoji: "😴", label: "Tired" },
    { emoji: "🤔", label: "Thoughtful" },
  ];

  const [selectedMood, setSelectedMood] = useState(null);
  const [notes, setNotes] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Mood saved: ${selectedMood}\nNotes: ${notes}`);
    setSelectedMood(null);
    setNotes("");
  };

  return (
    <div className="mood-tracker-page">
      <header className="mood-header">
        <h1>📝 Mood Tracker</h1>
        <button className="back-btn" onClick={() => navigate("/dashboard")}>
          ← Back to Dashboard
        </button>
      </header>

      <section className="mood-selection">
        <h2>How are you feeling today?</h2>
        <div className="mood-options">
          {moods.map((mood, index) => (
            <button
              key={index}
              className={`mood-btn ${selectedMood === mood.label ? "selected" : ""}`}
              onClick={() => setSelectedMood(mood.label)}
            >
              <span className="emoji">{mood.emoji}</span>
              <span className="label">{mood.label}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="mood-notes">
        <h2>Optional Notes</h2>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Write your thoughts here..."
        />
      </section>

      <button
        className="save-btn"
        onClick={handleSubmit}
        disabled={!selectedMood}
      >
        Save Mood
      </button>
    </div>
  );
}
