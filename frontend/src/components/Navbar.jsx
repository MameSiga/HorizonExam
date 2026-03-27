import { Link } from "react-router-dom"; // naviguer sans recharger la page

function Navbar() {
  return (
    <nav>
      <Link to="/">Login</Link> {/* redirige vers la page login */}
      {" | "}
      <Link to="/register">Register</Link> {/* redirige vers la page register */}
      {" | "}
      <Link to="/tableau-de-bord">Tableau de bord</Link> {/* redirige vers tableau de bord */}
    </nav>
  );
}

export default Navbar;