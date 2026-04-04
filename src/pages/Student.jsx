import React from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";

const Student = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <Layout role="student">
      <div style={{ textAlign: "center" }}>
        <h1>🎓 Student Dashboard</h1>
        <p>Consulter les examens et résultats</p>

        <div style={{ marginTop: "20px" }}>
          
          <button onClick={() => navigate("/emploi")}>
            📅 Voir emploi du temps
          </button>

          <br /><br />

          <button onClick={() => navigate("/notes")}>
            📊 Voir mes notes
          </button>

          <br /><br />

          <button onClick={() => navigate("/request-review")}>
            📝 Demander révision
          </button>

          <br /><br />

          <button onClick={() => navigate("/class")}>
            👥 Voir classe
          </button>

          <br /><br />

          <button onClick={logout}>
            🚪 Se déconnecter
          </button>

        </div>
      </div>
    </Layout>
  );
};

export default Student;