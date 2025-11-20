// import React, { useState } from "react";
// import { motion } from "framer-motion";
// import { useNavigate } from "react-router-dom";
// import Chatbot from "./Chatbot";
// import "../styles/Therapists.css";



// export default function TherapistsPage() {
//   const navigate = useNavigate();
//   const [activeTherapist, setActiveTherapist] = useState(null);

//   const therapists = [
//     { name: "Dr. Luxe", role: "AI Psychologist", desc: "Specializes in emotional awareness.", img: "/assets/dr_baddie.jpg" },
//     { name: "Coach Zen", role: "AI Life Coach", desc: "Helps with goal setting.", img: "/assets/coach_zen.jpg" },
//     { name: "Empath Ella", role: "AI Counselor", desc: "Supports mood tracking.", img: "/assets/empath_ella.jpg" },
//   ];
  
//     <button
//       className="start-session-btn"
//       onClick={() =>
//         navigate("/chat", { state: { therapistName: therapists.name } })
//       }
//     >
//       Start Session
//     </button>

//   return (
//     <div className="therapists-page">
//       <header className="therapists-header">
//         <h1>🩷 Meet Our AI Therapists</h1>
//         <button className="back-btn" onClick={() => navigate("/dashboard")}>← Back to Dashboard</button>
//       </header>

//       <section className="therapists-grid">
//         {therapists.map((therapist, index) => (
//           <motion.div key={index} className="therapist-card" whileHover={{ scale: 1.05 }} transition={{ duration: 0.3 }}>
//             <img src={therapist.img} alt={therapist.name} className="therapist-img" />
//             <h3>{therapist.name}</h3>
//             <h4>{therapist.role}</h4>
//             <p>{therapist.desc}</p>
//             <button className="start-session-btn" onClick={() => setActiveTherapist(therapist.name)}>Start Session</button>
//           </motion.div>
//         ))}
//       </section>

//       {activeTherapist && <Chatbot therapistName={activeTherapist} onClose={() => setActiveTherapist(null)} />}
//     </div>
//   );
// }

import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import "../styles/Therapists.css";

export default function TherapistsPage() {
  const navigate = useNavigate();

  const therapists = [
    { name: "Dr. Luxe", role: "AI Psychologist", desc: "Specializes in emotional awareness.", img: "/assets/dr_baddie.jpg" },
    { name: "Coach Zen", role: "AI Life Coach", desc: "Helps with goal setting.", img: "/assets/coach_zen.jpg" },
    { name: "Empath Ella", role: "AI Counselor", desc: "Supports mood tracking.", img: "/assets/empath_ella.jpg" },
  ];

  return (
    <div className="therapists-page">
      <header className="therapists-header">
        <h1>🩷 Meet Our AI Therapists</h1>
        <button className="back-btn" onClick={() => navigate("/dashboard")}>← Back to Dashboard</button>
      </header>

      <section className="therapists-grid">
        {therapists.map((therapist, index) => (
          <motion.div
            key={index}
            className="therapist-card"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <img src={therapist.img} alt={therapist.name} className="therapist-img" />
            <h3>{therapist.name}</h3>
            <h4>{therapist.role}</h4>
            <p>{therapist.desc}</p>
            <button
              className="start-session-btn"
              onClick={() =>
                navigate("/chat", { state: { therapistName: therapist.name } })
              }
            >
              Start Session
            </button>
          </motion.div>
        ))}
      </section>
    </div>
  );
}
