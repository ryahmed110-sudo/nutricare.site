import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import heroPhoto from "../assets/hero.jpg";
import "./AuthPage.css";

export default function AuthPage({ mode }) {
  const isSignIn = mode === "signin";
  const { profile, signIn } = useApp();
  const navigate = useNavigate();
  const [name, setName] = useState(
    profile.name === "Guest" ? "" : profile.name,
  );

  function handleSubmit(e) {
    e.preventDefault(); // يمنع الصفحة من الـ reload
    signIn(name);
    navigate("/get-started");
  }

  return (
    <div className="auth-layout">
      <div className="auth-side">
        <h2>Your wellness journey begins here.</h2>
        <p>
          Discover familiar meals and build a plan that reflects your
          preferences.
        </p>
        <img src={heroPhoto} alt="" />
      </div>

      <div className="auth-main">
        <div className="kicker">Demo account</div>
        <h1>{isSignIn ? "Welcome back" : "Create your demo account"}</h1>
        <p className="muted">
          No real credentials required. Use a fictional display name.
        </p>

        <form onSubmit={handleSubmit}>
          <label className="auth-field">
            Display name
            <input
              required
              maxLength={30}
              placeholder="e.g. Alex"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <button className="btn" type="submit">
            {isSignIn ? "Continue to demo" : "Create demo profile"} →
          </button>
        </form>

        <p className="muted switch">
          {isSignIn ? "New here? " : "Already exploring? "}
          <Link to={isSignIn ? "/signup" : "/signin"}>
            {isSignIn ? "Create a demo account" : "Sign in to demo"}
          </Link>
        </p>

        <Link to="/get-started" className="plain guest">
          Continue as guest
        </Link>
      </div>
    </div>
  );
}
