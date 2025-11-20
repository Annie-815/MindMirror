import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { supabase } from "../supabaseClient";

export default function ProtectedRoute({ children }) {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Get current user
    const getUser = async () => {
      const { data, error } = await supabase.auth.getUser();
      if (error) {
        console.log(error);
      } else {
        setUser(data.user);
      }
      setLoading(false);
    };

    getUser();
  }, []);

  if (loading) return <p>Loading...</p>; // optional loading state

  if (!user) return <Navigate to="/signup" />;

  return children;
}
