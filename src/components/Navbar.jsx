import { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const hoverEffect = (e, hover) => {
    e.target.style.color = hover ? "#ffdd00" : "white";
  };

  return (
    <nav className="navbar">
      <h1 className="logo">
        <Link to="/" onMouseEnter={(e) => hoverEffect(e, true)} onMouseLeave={(e) => hoverEffect(e, false)}>
          SportSphere
        </Link>
      </h1>

      {/* Desktop Links */}
      <div className="nav-links desktop-only">
        <Link to="/" onMouseEnter={(e) => hoverEffect(e, true)} onMouseLeave={(e) => hoverEffect(e, false)}>Home</Link>
        <Link to="/highlights" onMouseEnter={(e) => hoverEffect(e, true)} onMouseLeave={(e) => hoverEffect(e, false)}>Highlights</Link>
      </div>

      {/* Hamburger (always on the right) */}
      <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
        &#9776;
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="mobile-menu">
          <Link to="/" onClick={() => setIsOpen(false)} onMouseEnter={(e) => hoverEffect(e, true)} onMouseLeave={(e) => hoverEffect(e, false)}>Home</Link>
          <Link to="/highlights" onClick={() => setIsOpen(false)} onMouseEnter={(e) => hoverEffect(e, true)} onMouseLeave={(e) => hoverEffect(e, false)}>Highlights</Link>
        </div>
      )}

      {/* Styles */}
      <style>
        {`
          .navbar {
            background-color: #0044cc;
            color: white;
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1rem 5vw;
            position: sticky;
            top: 0;
            z-index: 1000;
            box-shadow: 0 2px 8px rgba(0,0,0,0.15);
            flex-wrap: wrap; /* allow mobile menu to push content down */
          }

          .logo a {
            color: white;
            text-decoration: none;
            font-size: 1.6rem;
            font-weight: bold;
          }

          .nav-links a {
            color: white;
            text-decoration: none;
            margin-left: 1.5rem;
            font-weight: bold;
          }

          .hamburger {
            display: none;
            font-size: 1.8rem;
            cursor: pointer;
          }

          .mobile-menu {
            width: 100%;
            display: flex;
            flex-direction: column;
            padding: 0.5rem 0;
          }

          .mobile-menu a {
            color: white;
            text-decoration: none;
            font-weight: bold;
            padding: 0.5rem 0;
          }

          @media (max-width: 768px) {
            .desktop-only {
              display: none;
            }

            .hamburger {
              display: block;
              order: 2; /* stay on the right */
            }

            .logo {
              order: 1;
            }

            .mobile-menu {
              order: 3; /* push below navbar content */
              background-color: #0044cc;
            }
          }
        `}
      </style>
    </nav>
  );
};

export default Navbar;
