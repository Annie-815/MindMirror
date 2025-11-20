// src/components/ResetPassword.js
import React, { useState } from "react";
import { supabase } from "../supabaseClient";

export default function ResetPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleReset = async () => {
    const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: window.location.origin + "/update-password",
    });
    if (error) setMessage(error.message);
    else setMessage("Check your email to reset password!");
  };

  return (
    <div className="auth-page">
      <h2>Reset Password</h2>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />
      <button onClick={handleReset}>Send OTP</button>
      {message && <p>{message}</p>}
    </div>
  );
}
