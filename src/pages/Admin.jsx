import React from "react";
import { useNavigate } from "react-router-dom";

const Admin = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h1>👨‍💼 Admin Dashboard</h1>
      <p>Gestion des examens, salles, enseignants</p>
      <button onClick={logout}>Se déconnecter</button>
    </div>
  );
};

export default Admin;