import { useEffect } from "react";
import { supabase } from "../supabaseClient";
import { useNavigate } from "react-router-dom";

export default function AuthListener() {
  const navigate = useNavigate();

  useEffect(() => {
    const { data: authListener } = supabase.auth.onAuthStateChange(
      (event, session) => {
        console.log("Auth event:", event, session);

        // When user is signed in and email confirmed
        if (
          event === "SIGNED_IN" &&
          session?.user?.email_confirmed_at // check email confirmation
        ) {
          navigate("/dashboard");
        }

        // Optional: handle other events
        if (event === "PASSWORD_RECOVERY") {
          navigate("/reset-password");
        }
      }
    );

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, [navigate]);

  return null; // this component doesn’t render anything
}
