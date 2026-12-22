import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">

      <Link className="navbar-brand fw-bold" to="/" onClick={closeMenu}>
        Hospital Management
      </Link>

      {/* Toggle Button */}
      <button
        className="navbar-toggler"
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      {/* Navbar Links */}
      <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`}>
        <div className="navbar-nav ms-auto gap-lg-3">

          <Link className="nav-link text-white" to="/" onClick={closeMenu}>
            Home
          </Link>

          <Link className="nav-link text-white" to="/login" onClick={closeMenu}>
            Login
          </Link>

          <Link className="nav-link text-white" to="/register" onClick={closeMenu}>
            Register
          </Link>

          <Link className="nav-link text-white" to="/patients" onClick={closeMenu}>
            Patients
          </Link>

          <Link className="nav-link text-white" to="/add-doctor" onClick={closeMenu}>
            Add Doctor
          </Link>

        </div>
      </div>

    </nav>
  );
}