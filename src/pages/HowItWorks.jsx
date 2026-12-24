import { Link } from "react-router-dom";
import "./Landing.css";

const steps = [
  [
    "Set up your profile",
    "Enter your goal, lifestyle, health conditions, diet and allergies.",
  ],
  [
    "Browse meals",
    "Look at Egyptian meals, their ingredients and sample nutrients, and compare them.",
  ],
  ["Plan your week", "Add the meals you chose to your meal plan."],
];

export default function HowItWorks() {
  return (
    <section className="wrap section">
      <div className="section-title">
        <h2>How it works</h2>
        <p>Three steps from your profile to a weekly plan.</p>
      </div>
      <div className="steps-grid">
        {steps.map(([title, text], i) => (
          <article className="stepcard" key={title}>
            <div className="stepnum">{i + 1}</div>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
      <div className="section-title">
        <Link to="/get-started" className="btn">
          Get started
        </Link>
      </div>
    </section>
  );
}
