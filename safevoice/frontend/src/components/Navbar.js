import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div style={{
      background: "#1e293b",
      padding: "15px",
      color: "white",
      display: "flex",
      justifyContent: "space-between"
    }}>
      <h3>SafeVoice</h3>

      <div>
        <Link to="/" style={{ marginRight: "15px", color: "white" }}>
          Home
        </Link>

        <Link to="/track" style={{ marginRight: "15px", color: "white" }}>
          Track
        </Link>

        {/* <Link to="/admin" style={{ color: "white" }}>
          Admin
        </Link> */}
      </div>
    </div>
  );
}

export default Navbar;