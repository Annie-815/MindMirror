import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Login from "./components/Login";
import Signup from "./components/Signup";
import Dashboard from "./components/Dashboard";
import Therapists from "./components/Therapists";
import Moodtracker from "./components/Moodtracker";
import Community from "./components/Community";
import Profile from "./components/Profile";
import ChatPage from "./components/ChatPage";
import ProtectedRoute from "./components/ProtectedRoute";
import AuthListener from "./components/AuthListener";
import { useEffect } from "react";
import { supabase } from "./supabaseClient";


function App() {
 useEffect(() => {
  async function testConnection() {
    // ✅ Clear session for testing
    await supabase.auth.signOut();

    const { data, error } = await supabase.auth.getSession();
    console.log("Session:", data);
    if (error) console.error("Supabase error:", error);
    else console.log("✅ Supabase connected successfully!");
  }

  testConnection();
}, []);

  return (
    <Router>
      <AuthListener /> 
      <Routes>       
        <Route path="/" element={<Signup />} />

        {/* Protected routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/therapists"
          element={
            <ProtectedRoute>
              <Therapists />
            </ProtectedRoute>
          }
        />
        <Route
          path="/chat"
          element={
            <ProtectedRoute>
              <ChatPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/mood"
          element={
            <ProtectedRoute>
              <Moodtracker />
            </ProtectedRoute>
          }
        />
        <Route
          path="/community"
          element={
            <ProtectedRoute>
              <Community />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        {/* Redirect unknown routes to Sign In */}
        {/* <Route path="*" element={<Login />} /> */}
      </Routes>
    </Router>
  );
}

export default App;

