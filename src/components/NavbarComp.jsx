export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        React<span style={{ color: "#fff700" }}>UI</span>
      </div>

      <div className="nav-links">
        <a href="#">Home</a>
        <a href="#">Services</a>
        <a href="#">Contact</a>
      </div>
    </nav>
  );
}