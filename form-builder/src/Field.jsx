export default function Field({ field }) {
  if (field.type === "textarea") return <textarea placeholder={field.placeholder} />;
  if (field.type === "dropdown") {
    return (
      <select>
        {field.options.split(",").map((o) => o.trim()).filter(Boolean).map((o, i) => <option key={i}>{o}</option>)}
      </select>
    );
  }
  return <input placeholder={field.placeholder} />;
}
