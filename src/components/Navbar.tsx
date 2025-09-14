import { Link, Outlet } from "react-router-dom";

function Navbar() {
  const linkStyle = {
    color: "#fff",
    marginRight: "15px",
    textDecoration: "none"
  };

  return (
    <div>
      <nav style={{
        backgroundColor: "#007BFF",
        display: "flex",
        alignItems: "center",
        justifyContent:"space-around",
        padding: "0 10px",
        height: "40px"
      }}>
        <Link to="/" style={linkStyle}>Home</Link>
        <Link to="/about" style={linkStyle}>About</Link>
        <Link to="/contact" style={linkStyle}>Contact</Link>
      </nav>
      <hr />
      <Outlet />
    </div>
  );
}

export default Navbar;