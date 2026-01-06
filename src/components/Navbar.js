import { Link, useNavigate } from "react-router-dom";
import logo from "../images/logo.png";

const Navbar = () => {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      
      {/* 🔹 LOGO + TITLE */}
      <Link className="navbar-brand d-flex align-items-center" to="/">
        <img
          src={logo}
          alt="Logo"
          style={{ height: "40px", width: "40px", marginRight: "10px" }}
        />
        <span className="fw-bold">Organ Match Engine</span>
      </Link>

      <div className="collapse navbar-collapse show">
        <ul className="navbar-nav ms-auto">

          {/* 🔹 PUBLIC */}
          {!role && (
            <>
              <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/about">About</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/how-it-works">How It Works</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/register">Register</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/login">Login</Link></li>
            </>
          )}

          {/* 👑 ADMIN */}
          {role === "ADMIN" && (
            <>
              <li className="nav-item"><Link className="nav-link" to="/admin">Dashboard</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/notifications">Notifications</Link></li>
              <li className="nav-item">
                <button className="btn btn-danger btn-sm ms-2" onClick={logout}>Logout</button>
              </li>
            </>
          )}

          {/* 🩸 DONOR */}
          {role === "DONOR" && (
            <>
              <li className="nav-item"><Link className="nav-link" to="/donor">Dashboard</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/notifications">Notifications</Link></li>
              <li className="nav-item">
                <button className="btn btn-danger btn-sm ms-2" onClick={logout}>Logout</button>
              </li>
            </>
          )}

          {/* 🧑‍⚕️ RECIPIENT */}
          {role === "RECIPIENT" && (
            <>
              <li className="nav-item"><Link className="nav-link" to="/recipient">Dashboard</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/notifications">Notifications</Link></li>
              <li className="nav-item">
                <button className="btn btn-danger btn-sm ms-2" onClick={logout}>Logout</button>
              </li>
            </>
          )}

        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
