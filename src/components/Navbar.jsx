import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: "10px", background: "#eee" }}>
      <Link to="/">Login</Link> {" | "}
      <Link to="/register">Register</Link> {" | "}
      <Link to="/admin">Admin</Link> {" | "}
      <Link to="/teacher">Teacher</Link> {" | "}
      <Link to="/student">Student</Link>
    </nav>
  );
}

export default Navbar;