import { useEffect, useState } from "react";
import { useApp } from "../context/AppContext";
import MedicalNotice from "../components/MedicalNotice";
import { mealsFor } from "../data/meals";

const days = [
  "Saturday",
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
];

export default function MealPlan() {
  const { profile } = useApp();
  const options = mealsFor(profile);
  const conditions = profile.conditions || [];
  const [plan, setPlan] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("nutricare-plan")) || {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("nutricare-plan", JSON.stringify(plan));
    } catch {
      // storage not available
    }
  }, [plan]);

  const autoFill = () =>
    setPlan(
      Object.fromEntries(
        days.map((d, i) => [d, options[i % options.length]?.id || ""]),
      ),
    );

  return (
    <div className="innerpage">
      <div className="pagehead">
        <h1>Weekly meal plan</h1>
        <p className="muted">Choose one main meal for each day.</p>
      </div>
      <MedicalNotice conditions={conditions} />
      {conditions.length === 0 && (
        <button type="button" className="btn" onClick={autoFill}>
          Fill my week
        </button>
      )}{" "}
      <button
        type="button"
        className="btn secondary"
        onClick={() => setPlan({})}
      >
        Clear
      </button>
      <div className="panel" style={{ marginTop: 16 }}>
        {days.map((day) => (
          <label
            key={day}
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: 12,
              margin: "8px 0",
            }}
          >
            {day}
            <select
              value={options.some((o) => o.id === plan[day]) ? plan[day] : ""}
              onChange={(e) => setPlan({ ...plan, [day]: e.target.value })}
            >
              <option value="">Choose a meal</option>
              {options.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.name}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
    </div>
  );
}
