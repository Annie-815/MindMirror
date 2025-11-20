// src/components/UpdatePassword.js
import React, { useState } from "react";
import { supabase } from "../supabaseClient";

export default function UpdatePassword() {
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleUpdate = async () => {
    const { error } = await supabase.auth.updateUser({ password });
    if (error) setMessage(error.message);
    else setMessage("Password updated successfully!");
  };

  return (
    <div className="auth-page">
      <h2>Set New Password</h2>
      <input
        type="password"
        placeholder="New Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />
      <button onClick={handleUpdate}>Update Password</button>
      {message && <p>{message}</p>}
    </div>
  );
}
