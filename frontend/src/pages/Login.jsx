import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate(); // 🔥 important

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Login:", email, password);

    // 👉 simulation login réussi
    if (email && password) {
      navigate("/tableau-de-bord"); // 🔥 redirection vers Tableau de bord
    }
  };

  return (
    <div>
      <h2>Login 🔐</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;