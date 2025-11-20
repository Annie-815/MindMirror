// import React from 'react';
// import { Link } from "react-router-dom";
// import { motion } from 'framer-motion';
// import '../styles/dashboard.css';

// export default function MindMirrorDashboard() {
//   const features = [
//     {
//       title: "AI Therapy Chat",
//       icon: "💬",
//       desc: "Chat with AI therapists like Dr. Baddie, Coach Zen, or Empath Ella.",
//     },
//     {
//       title: "Mood & Reflection Journal",
//       icon: "📖",
//       desc: "Track emotions, write reflections, and visualize your growth.",
//     },
//     {
//       title: "Community Mode",
//       icon: "🌍",
//       desc: "Share your wins and insights anonymously with others on their journey.",
//     },
//   ];

//   return (
//     <div className="dashboard">
//       {/* Header */}
//     <header className="dashboard-header">
//         <h1 className="logo">🪞 MindMirror</h1>
//         <nav className="nav-links">
//             <Link to="/therapists">Therapists</Link>
//             <Link to="/mood">Mood Tracker</Link>
//             <Link to="/community">Community</Link>
//             <Link to="/profile">Profile</Link>
//         </nav>
//         <button className="primary-button">Start Session</button>
//         </header>

//       {/* Hero Section */}
//       <section className="hero-section">
//         <div className="hero-text">
//           <h2>Reflect. Heal. Grow with your AI therapy companion.</h2>
//           <p>Discover emotional wellness with our AI therapists — compassionate, culturally aware, and always here for you.</p>
//           <button className="primary-button large">Start Therapy Session</button>
//         </div>
//         <motion.img
//           initial={{ opacity: 0, y: 50 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 1 }}
//           src="/assets/ai_therapist.jpg"
//           alt="AI Therapist"
//           className="hero-image"
//         />
//       </section>

//       {/* Feature Cards */}
//       <section className="features-section">
//         <h3>Explore Your Healing Tools</h3>
//         <div className="features-grid">
//           {features.map((card, index) => (
//             <div key={index} className="feature-card">
//               <div className="feature-icon">{card.icon}</div>
//               <h4>{card.title}</h4>
//               <p>{card.desc}</p>
//               <button className="primary-button small">Learn More</button>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* About Section */}
//       <section id="profile" className="about-section">
//         <motion.img
//           initial={{ opacity: 0, x: -50 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ duration: 1 }}
//           src="/assets/dr_baddie.jpg"
//           alt="Dr. Baddie"
//           className="about-image"
//         />
//         <div className="about-text">
//           <h3>Hi, I’m Dr. Baddie 🩷</h3>
//           <p>
//             I care deeply about helping you connect with your inner self, process your emotions, and grow stronger every day.
//             Together, we’ll reflect on your patterns, explore healing conversations, and build emotional awareness.
//           </p>
//           <button className="primary-button large">Meet Your AI Therapist</button>
//         </div>
//       </section>
//     </div>
//   );
// }
import React from 'react';
import { Link, useNavigate } from "react-router-dom";
import { motion } from 'framer-motion';
import '../styles/dashboard.css';
import { supabase } from "../supabaseClient";



export default function MindMirrorDashboard() {
  const navigate = useNavigate();

  const features = [
    {
      title: "AI Therapy Chat",
      icon: "💬",
      desc: "Chat with AI therapists like Dr. Luxe, Coach Zen, or Empath Ella.",
      route: "/therapists",
    },
    {
      title: "Mood & Reflection Journal",
      icon: "📖",
      desc: "Track emotions, write reflections, and visualize your growth.",
      route: "/mood",
    },
    {
      title: "Community Mode",
      icon: "🌍",
      desc: "Share your wins and insights anonymously with others on their journey.",
      route: "/community",
    },
  ]; 
  const handleLogout = async () => {
  const { error } = await supabase.auth.signOut();
    if (error) {
      console.error("Error logging out:", error.message);
    } else {
      navigate("/"); // Redirect to login/signup page
    }
  };


  return (
    <div className="dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <h1 className="logo">🪞 MindMirror</h1>
        <nav className="nav-links">
          <Link to="/therapists">Therapists</Link>
          <Link to="/mood">Mood Tracker</Link>
          <Link to="/community">Community</Link>
          <Link to="/profile">Profile</Link>
        </nav>
        
        <button className="primary-button" onClick={() => navigate('/therapists')}>
          Start Session
        </button>
        <button className="logout-button" onClick={handleLogout}>
          Logout
        </button>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-text">
          <h2>Reflect. Heal. Grow with your AI therapy companion.</h2>
          <p>Discover emotional wellness with our AI therapists — compassionate, culturally aware, and always here for you.</p>
          <button
            className="primary-button large"
            onClick={() => navigate('/therapists')}
          >
            Start Therapy Session
          </button>
        </div>
        <motion.img
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          src="/assets/ai_therapist.jpg"
          alt="AI Therapist"
          className="hero-image"
        />
      </section>

      {/* Feature Cards */}
      <section className="features-section">
        <h3>Explore Your Healing Tools</h3>
        <div className="features-grid">
          {features.map((card, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{card.icon}</div>
              <h4>{card.title}</h4>
              <p>{card.desc}</p>
              <button
                className="primary-button small"
                onClick={() => navigate(card.route)}
              >
                Learn More
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="profile" className="about-section">
        <motion.img
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          src="/assets/dr_baddie.jpg"
          alt="Dr. Baddie"
          className="about-image"
        />
        <div className="about-text">
          <h3>Hi, I’m Dr. Luxe 🩷</h3>
          <p>
            I care deeply about helping you connect with your inner self, process your emotions, and grow stronger every day.
            Together, we’ll reflect on your patterns, explore healing conversations, and build emotional awareness.
          </p>
          <button
            className="primary-button large"
            onClick={() => navigate('/therapists')}
          >
            Meet Your AI Therapist
          </button>
        </div>
      </section>
    </div>
  );
}
