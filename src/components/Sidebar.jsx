import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div style={{
      width: "200px",
      height: "100vh",
      background: "#2c3e50",
      color: "white",
      padding: "20px"
    }}>
      <h3>Menu</h3>

      <ul style={{ listStyle: "none", padding: 0 }}>
        <li><Link to="/student" style={{ color: "white" }}>Dashboard</Link></li>
        <li><Link to="/emploi" style={{ color: "white" }}>Emploi</Link></li>
        <li><Link to="/notes" style={{ color: "white" }}>Notes</Link></li>
      </ul>
    </div>
  );
}

export default Sidebar;