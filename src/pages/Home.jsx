import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import MedicalNotice from "../components/MedicalNotice";
import { mealsFor } from "../data/meals";

export default function Home() {
  const { profile } = useApp();

  return (
    <div className="innerpage">
      <div className="pagehead">
        <h1>Welcome, {profile.name}</h1>
        <p className="muted">
          Goal: {profile.goal}. Diet: {profile.diet}.
        </p>
      </div>
      <MedicalNotice conditions={profile.conditions || []} />
      <div className="panel">
        <h3>Meals to explore</h3>
        {mealsFor(profile)
          .slice(0, 3)
          .map((meal) => (
            <p key={meal.id}>{meal.name}</p>
          ))}
      </div>
      <Link to="/meals" className="btn">
        All meals
      </Link>{" "}
      <Link to="/meal-plan" className="btn secondary">
        My week
      </Link>{" "}
      <Link to="/profile" className="btn secondary">
        My profile
      </Link>
    </div>
  );
}
