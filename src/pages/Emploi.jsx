import React from "react";
import Layout from "../components/Layout";

const Emploi = () => {
  const examens = [
    { matiere: "Math", date: "10/05/2026", salle: "A1" },
    { matiere: "Informatique", date: "12/05/2026", salle: "B2" },
    { matiere: "Physique", date: "15/05/2026", salle: "C3" }
  ];

  return (
    <Layout role="student">
      <h2>📅 Emploi du temps des examens</h2>

      <table border="1" cellPadding="10" style={{ marginTop: "20px", width: "100%" }}>
        <thead>
          <tr>
            <th>Matière</th>
            <th>Date</th>
            <th>Salle</th>
          </tr>
        </thead>
        <tbody>
          {examens.map((exam, index) => (
            <tr key={index}>
              <td>{exam.matiere}</td>
              <td>{exam.date}</td>
              <td>{exam.salle}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Layout>
  );
};

export default Emploi;