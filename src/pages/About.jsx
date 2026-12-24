import { Link } from "react-router-dom";
import "./Landing.css";

export default function About() {
  return (
    <section className="wrap section">
      <div className="section-title">
        <h2>About NutriCare</h2>
        <p>
          NutriCare is an educational prototype that helps you plan meals around
          your goals, preferences and the Egyptian food you already love.
        </p>
      </div>
      <div className="steps-grid">
        <article className="stepcard">
          <h3>Familiar food</h3>
          <p>
            Start from Egyptian meals and see their listed ingredients and
            sample nutrients.
          </p>
        </article>
        <article className="stepcard">
          <h3>Your preferences</h3>
          <p>
            Choose a goal, a diet preference and the food allergies you want
            flagged.
          </p>
        </article>
        <article className="stepcard">
          <h3>Clear limits</h3>
          <p>
            This is not medical advice. Health conditions need review by a
            professional.
          </p>
        </article>
      </div>
      <div className="section-title">
        <Link to="/get-started" className="btn">
          Create my meal plan
        </Link>
      </div>
    </section>
  );
}
