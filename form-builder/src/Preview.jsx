import Field from "./Field.jsx";

export default function Preview({ fields, onBack }) {
  return (
    <main>
      <form className="card column" onSubmit={(e) => e.preventDefault()}>
        {fields.map((f) => (
          <label className="column" key={f.id}>
            {f.label}
            <Field field={f} />
          </label>
        ))}
        <button type="button" onClick={onBack}>Düzenlemeye dön</button>
      </form>
    </main>
  );
}
