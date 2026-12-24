import { useState } from "react";
import { useApp } from "../context/AppContext";
import MedicalNotice from "../components/MedicalNotice";
import { mealsFor } from "../data/meals";

export default function Meals() {
  const { profile } = useApp();
  const [search, setSearch] = useState("");
  const list = mealsFor(profile).filter((meal) =>
    meal.name.toLowerCase().includes(search.trim().toLowerCase()),
  );

  return (
    <div className="innerpage">
      <div className="pagehead">
        <h1>Egyptian meals</h1>
        <p className="muted">
          Recipes vary, so always check the ingredients for allergens.
        </p>
      </div>
      <MedicalNotice conditions={profile.conditions || []} />
      <input
        placeholder="Search meals"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div style={{ marginTop: 16 }}>
        {list.map((meal) => (
          <article className="panel" key={meal.id}>
            <h3>{meal.name}</h3>
            <p className="muted">
              Contains: {meal.allergens.join(", ") || "no listed allergens"}
            </p>
          </article>
        ))}
      </div>
      {list.length === 0 && <p>No meals match your search and preferences.</p>}
    </div>
  );
}
