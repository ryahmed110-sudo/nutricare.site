import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useApp } from "../context/AppContext";
import "./Navbar.css";

const links = [
  ["/", "Home"],
  ["/meals", "Meals"],
  ["/meal-plan", "Meal plan"],
  ["/compare", "Compare"],
  ["/how-it-works", "How it works"],
  ["/about", "About"],
];

export default function Navbar() {
  const { signedIn, signOut } = useApp();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sitebar">
      <nav className="navwrap">
        <Link to="/" className="sitebrand" onClick={close}>
          <span className="logo">🌿</span>
          <span>
            NutriCare <em>AI</em>
          </span>
        </Link>

        <button
          type="button"
          className="mobile-toggle"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>

        <div className={open ? "site-links open" : "site-links"}>
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end onClick={close}>
              {label}
            </NavLink>
          ))}
        </div>

        <div className="navcta">
          {signedIn ? (
            <button type="button" className="plain" onClick={signOut}>
              Sign out
            </button>
          ) : (
            <Link to="/signin" className="plain" onClick={close}>
              Sign in
            </Link>
          )}
          <Link to="/get-started" className="btn" onClick={close}>
            Get started
          </Link>
        </div>
      </nav>
    </header>
  );
}
