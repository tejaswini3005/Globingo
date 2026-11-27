import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Logout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.removeItem("token"); // Remove token from local storage
    navigate("/"); // Redirect to the login page

    // Add 'navigate' to the dependency array to satisfy ESLint's exhaustive-deps rule.
    // While 'navigate' is stable, including it is good practice for the linter.
  }, [navigate]); // <--- 'navigate' is now in the dependency array

  return null; // This component doesn't render anything visually
};

export default Logout;