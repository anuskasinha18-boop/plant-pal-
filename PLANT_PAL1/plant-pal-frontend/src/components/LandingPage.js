import React from "react";
import { useNavigate } from "react-router-dom";
import "./LandingPage.css";

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="landing-container">
      <h1 className="title">🌿 Welcome to Plant Pal</h1>
      <p className="subtitle">Your smart gardening assistant</p>

      <div className="buttons">
        <button onClick={() => navigate("/guest")} className="btn">
          Explore as Guest
        </button>
        <button onClick={() => navigate("/signup")} className="btn">
          Sign Up
        </button>
        <button onClick={() => navigate("/login")} className="btn">
          Login
        </button>
      </div>
    </div>
  );
};

export default LandingPage;
