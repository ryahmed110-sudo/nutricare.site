import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="sitefooter">
      <div className="wrap">
        <div className="footergrid">
          <div>
            <h3>NutriCare AI</h3>
            <p>
              Personalized nutrition, familiar Egyptian meals, and a more
              thoughtful way to plan your food. A graduation project prototype.
            </p>
          </div>
          <div>
            <h3>Explore</h3>
            <Link to="/meals">Meal library</Link>
            <Link to="/how-it-works">How it works</Link>
            <Link to="/about">About us</Link>
          </div>
          <div>
            <h3>Your space</h3>
            <Link to="/get-started">Create a plan</Link>
            <Link to="/profile">Health profile</Link>
            <Link to="/compare">Compare meals</Link>
            <Link to="/home">Dashboard</Link>
          </div>
        </div>
        <div className="footerbottom">
          © NutriCare AI · Educational demo. Sample values are not verified
          clinical data. No medical advice or certified disease suitability. Use
          fictional details only.
        </div>
      </div>
    </footer>
  );
}
