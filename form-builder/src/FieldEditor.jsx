import Field from "./Field.jsx";

export default function FieldEditor({ field, onChange, onRemove }) {
  return (
    <div className="card field">
      <input aria-label="Etiket" value={field.label} onChange={(e) => onChange({ label: e.target.value })} />
      {field.type === "dropdown" ? (
        <input aria-label="Seçenekler" value={field.options} onChange={(e) => onChange({ options: e.target.value })} />
      ) : (
        <input aria-label="Yer tutucu" placeholder="Yer tutucu metin" value={field.placeholder} onChange={(e) => onChange({ placeholder: e.target.value })} />
      )}
      <Field field={field} />
      <button onClick={onRemove}>Sil</button>
    </div>
  );
}
