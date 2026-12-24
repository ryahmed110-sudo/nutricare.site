import { Link } from "react-router-dom";
import heroPhoto from "../assets/hero.jpg";
import "./Landing.css";

const steps = [
  {
    num: "01",
    title: "Tell us about yourself",
    text: "Set your nutrition goal, lifestyle, health conditions and food preferences.",
  },
  {
    num: "02",
    title: "Discover your options",
    text: "Explore familiar meals and see their ingredients, sample nutrients and review status.",
  },
  {
    num: "03",
    title: "Build your food plan",
    text: "Choose meals, compare nutrition and organize your week in one place.",
  },
];

const goals = [
  {
    icon: "↘",
    title: "Weight management",
    text: "Explore lighter meal options.",
  },
  { icon: "↗", title: "Fitness & muscle", text: "Explore protein-rich meals." },
  { icon: "◇", title: "Diabetes", text: "Medical review required." },
  { icon: "♡", title: "Heart health", text: "Medical review required." },
  { icon: "≋", title: "Blood pressure", text: "Medical review required." },
];

export default function Landing() {
  return (
    <>
      <section className="landinghero">
        <div className="wrap hero-layout">
          <div>
            <div className="kicker">Your health. Your food. Your way.</div>
            <h1>
              Eat well.
              <br />
              Live <em>better.</em>
            </h1>
            <p className="lead">
              A smarter way to plan your meals around your lifestyle, health
              needs and the Egyptian food you already love.
            </p>
            <div className="ctas">
              <Link to="/get-started" className="btn">
                Create my meal plan →
              </Link>
              <Link to="/meals" className="btn secondary">
                Explore Egyptian meals
              </Link>
            </div>
            <div className="hero-proof">
              <span>Personalized preferences</span>
              <span>Egyptian favorites</span>
              <span>Weekly planning</span>
            </div>
          </div>

          <div className="hero-photo">
            <img
              src={heroPhoto}
              alt="Illustrative grilled chicken and vegetable bowl"
            />
            <div className="photo-note">
              <span className="noteicon">✳</span>
              <div>
                <strong>Make food work for you.</strong>
                <small>Nutrition, preferences & lifestyle</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="ribbon">
        <div className="wrap">
          <span>✦ Goal-based recommendations</span>
          <span>✦ Ingredient & allergen awareness</span>
          <span>✦ Daily & weekly meal planning</span>
          <span>✦ Egyptian recipe library</span>
        </div>
      </div>

      <section className="wrap section">
        <div className="section-title">
          <div className="kicker">Simple by design</div>
          <h2>Three steps to better meal planning</h2>
          <p>
            Discover a personalized experience, without having to change
            everything about the way you eat.
          </p>
        </div>
        <div className="steps-grid">
          {steps.map((s) => (
            <article className="stepcard" key={s.num}>
              <div className="stepnum">{s.num}</div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="goal-zone">
        <div className="wrap section">
          <div className="section-title">
            <div className="kicker">Built around you</div>
            <h2>Different needs. One place.</h2>
            <p>
              Explore how the prototype accounts for wellness goals and flags
              medical conditions for review.
            </p>
          </div>
          <div className="goal-grid">
            {goals.map((g) => (
              <article className="goalcard" key={g.title}>
                <div className="goalicon">{g.icon}</div>
                <h3>{g.title}</h3>
                <p>{g.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="endcta">
        <h2>Your next meal starts here.</h2>
        <p>Try the interactive prototype with a fictional profile.</p>
        <Link to="/get-started" className="btn">
          Get started →
        </Link>
      </section>
    </>
  );
}
