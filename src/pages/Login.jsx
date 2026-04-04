import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

const Login = () => {
  const navigate = useNavigate();

  const [role, setRole] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // Validation mot de passe
    const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{6,}$/;
    if (!passwordRegex.test(password)) {
      alert("Mot de passe invalide (6 caractères, 1 majuscule, 1 chiffre)");
      return;
    }

    // Mock utilisateurs
    const users = [
      { email: "student@horizon.com", password: "Student123", role: "student" },
      { email: "teacher@horizon.com", password: "Teacher123", role: "teacher" },
      { email: "admin@horizon.com", password: "Admin123", role: "admin" },
    ];

    const user = users.find(
      (u) =>
        u.email === email &&
        u.password === password &&
        u.role === role
    );

    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
      navigate(`/${role}`);
    } else {
      alert("Email, mot de passe ou rôle incorrect");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>HorizonExam</h2>
        <p>Connexion à votre espace</p>

        {/* Choix rôle */}
        <div className="roles">
          <label>
            <input type="radio" name="role" value="student" onChange={(e) => setRole(e.target.value)} />
            Étudiant
          </label>
          <label>
            <input type="radio" name="role" value="teacher" onChange={(e) => setRole(e.target.value)} />
            Teacher
          </label>
          <label>
            <input type="radio" name="role" value="admin" onChange={(e) => setRole(e.target.value)} />
            Admin
          </label>
        </div>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Se connecter</button>
        </form>
      </div>
    </div>
  );
};

export default Login;