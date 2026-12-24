import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import MedicalNotice from "../components/MedicalNotice";

export default function Profile() {
  const { profile } = useApp();
  const rows = [
    ["Name", profile.name],
    ["Age", profile.age],
    ["Weight", `${profile.weight} kg`],
    ["Height", `${profile.height} cm`],
    ["Goal", profile.goal],
    ["Activity", profile.activity],
    ["Diet", profile.diet],
    ["Conditions", (profile.conditions || []).join(", ") || "None"],
    ["Allergies", (profile.allergies || []).join(", ") || "None"],
  ];

  return (
    <div className="innerpage">
      <div className="pagehead">
        <h1>Health profile</h1>
      </div>
      <MedicalNotice conditions={profile.conditions || []} />
      <div className="panel">
        {rows.map(([label, value]) => (
          <p key={label} style={{ marginBottom: 8 }}>
            <strong>{label}:</strong> {value}
          </p>
        ))}
      </div>
      <Link to="/get-started" className="btn">
        Edit profile
      </Link>
    </div>
  );
}
