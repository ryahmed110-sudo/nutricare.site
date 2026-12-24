import { useState } from "react";
import { useApp } from "../context/AppContext";
import MedicalNotice from "../components/MedicalNotice";
import { mealsFor } from "../data/meals";

export default function Compare() {
  const { profile } = useApp();
  const options = mealsFor(profile);
  const [ids, setIds] = useState([options[0]?.id, options[1]?.id]);

  return (
    <div className="innerpage">
      <div className="pagehead">
        <h1>Compare meals</h1>
        <p className="muted">Compare diet type and allergens.</p>
      </div>
      <MedicalNotice conditions={profile.conditions || []} />
      {ids.map((id, i) => {
        const meal = options.find((o) => o.id === id);
        return (
          <div className="panel" key={i}>
            <select
              value={id || ""}
              onChange={(e) =>
                setIds(ids.map((x, j) => (j === i ? e.target.value : x)))
              }
            >
              {options.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.name}
                </option>
              ))}
            </select>
            {meal && (
              <>
                <p>Suitable diet: {meal.diet}</p>
                <p>
                  Contains: {meal.allergens.join(", ") || "no listed allergens"}
                </p>
              </>
            )}
          </div>
        );
      })}
    </div>
  );
}
