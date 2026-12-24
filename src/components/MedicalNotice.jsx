export default function MedicalNotice({ conditions }) {
  if (!conditions.length) return null;

  return (
    <div className="notice">
      <strong>Medical review required.</strong> Your demo profile includes{" "}
      {conditions.join(", ")}. The sample catalog has no validated
      disease-specific labels. Results are not approved for these conditions;
      automatic weekly planning is disabled.
    </div>
  );
}
