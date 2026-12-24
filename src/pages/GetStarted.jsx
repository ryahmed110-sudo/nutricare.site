import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import MedicalNotice from "../components/MedicalNotice";
import "./GetStarted.css";

const titles = [
  "What is your goal?",
  "Tell us about your lifestyle",
  "Any health conditions?",
  "Food preferences & allergies",
  "Review your profile",
];

const goals = [
  "Balanced eating",
  "Weight loss",
  "Build muscle",
  "Sports performance",
];
const activities = ["Low", "Moderate", "High"];
const diets = ["Any", "Vegetarian", "Plant-based"];
const conditionsList = ["Diabetes", "Heart disease", "High blood pressure"];
const allergensList = ["Wheat", "Milk", "Egg", "Fish", "Sesame", "Tree nuts"];

export default function GetStarted() {
  const { profile, updateProfile } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState(profile);

  const setField = (key, value) => setDraft((d) => ({ ...d, [key]: value }));

  const toggle = (key, value) =>
    setDraft((d) => {
      const list = d[key] || [];
      return {
        ...d,
        [key]: list.includes(value)
          ? list.filter((v) => v !== value)
          : [...list, value],
      };
    });

  function handleSubmit(e) {
    e.preventDefault();
    if (step < 4) {
      setStep(step + 1);
      return;
    }
    updateProfile({
      ...draft,
      name: (draft.name || "").trim() || "Guest",
      age: Number(draft.age),
      weight: Number(draft.weight),
      height: Number(draft.height),
    });
    navigate("/meals");
  }

  function handleBack() {
    if (step === 0) navigate("/");
    else setStep(step - 1);
  }

  const radios = (options, key) => (
    <div className="goal-options">
      {options.map((o) => (
        <label className="goal-choice" key={o}>
          <input
            type="radio"
            name={key}
            checked={draft[key] === o}
            onChange={() => setField(key, o)}
          />
          {o}
        </label>
      ))}
    </div>
  );

  const checks = (options, key) => (
    <div className="checkgrid">
      {options.map((o) => (
        <label className="check" key={o}>
          <input
            type="checkbox"
            checked={(draft[key] || []).includes(o)}
            onChange={() => toggle(key, o)}
          />
          {o}
        </label>
      ))}
    </div>
  );

  const field = (label, key, type = "number") => (
    <label>
      {label}
      <input
        type={type}
        min={type === "number" ? 1 : undefined}
        required={type === "number"}
        value={draft[key] ?? ""}
        onChange={(e) => setField(key, e.target.value)}
      />
    </label>
  );

  const review = [
    ["Name", draft.name || "Guest"],
    ["Age", draft.age],
    ["Weight", `${draft.weight} kg`],
    ["Height", `${draft.height} cm`],
    ["Goal", draft.goal],
    ["Activity", draft.activity],
    ["Diet", draft.diet],
    ["Conditions", (draft.conditions || []).join(", ") || "None"],
    ["Allergies", (draft.allergies || []).join(", ") || "None"],
  ];

  return (
    <div className="innerpage">
      <div className="wizard">
        <div className="kicker">Personalize your experience</div>

        <div className="progress">
          {titles.map((t, i) => (
            <span key={t} className={i <= step ? "done" : ""} />
          ))}
        </div>

        <form className="card wizard-panel" onSubmit={handleSubmit}>
          <div className="pagehead">
            <h1>{titles[step]}</h1>
          </div>

          {step === 0 && radios(goals, "goal")}

          {step === 1 && (
            <>
              <div className="wizard-grid">
                {field("Name", "name", "text")}
                {field("Age", "age")}
                {field("Weight (kg)", "weight")}
                {field("Height (cm)", "height")}
              </div>
              <h3>Activity level</h3>
              {radios(activities, "activity")}
            </>
          )}

          {step === 2 && (
            <>
              {checks(conditionsList, "conditions")}
              <MedicalNotice conditions={draft.conditions || []} />
            </>
          )}

          {step === 3 && (
            <>
              <h3>Diet</h3>
              {radios(diets, "diet")}
              <h3>Allergies</h3>
              {checks(allergensList, "allergies")}
            </>
          )}

          {step === 4 && (
            <div className="review">
              {review.map(([label, value]) => (
                <p key={label}>
                  <strong>{label}:</strong> {value}
                </p>
              ))}
            </div>
          )}

          <div className="wizard-actions">
            <button type="button" className="btn" onClick={handleBack}>
              Back
            </button>
            <button type="submit" className="btn">
              {step < 4 ? "Continue" : "See my meals"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
