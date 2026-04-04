import React from "react";
import { useNavigate } from "react-router-dom";

const Teacher = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h1>👩‍🏫 Teacher Dashboard</h1>
      <p>Voir les examens et saisir les notes</p>
      <button onClick={logout}>Se déconnecter</button>
    </div>
  );
};

export default Teacher;