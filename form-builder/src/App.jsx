import { useState } from "react";
import Toolbox from "./Toolbox.jsx";
import FieldEditor from "./FieldEditor.jsx";
import Preview from "./Preview.jsx";
import { createField } from "./fields.js";

export default function App() {
  const [fields, setFields] = useState([]);
  const [preview, setPreview] = useState(false);

  const add = (type) => setFields((list) => [...list, createField(type)]);
  const update = (id, changes) => setFields(fields.map((f) => (f.id === id ? { ...f, ...changes } : f)));
  const remove = (id) => setFields(fields.filter((f) => f.id !== id));
  const drop = (e) => {
    e.preventDefault();
    const type = e.dataTransfer.getData("field-type");
    if (type) add(type);
  };

  if (preview) return <Preview fields={fields} onBack={() => setPreview(false)} />;

  return (
    <main className="layout">
      <Toolbox onAdd={add} />
      <section className="card canvas" onDragOver={(e) => e.preventDefault()} onDrop={drop}>
        {fields.length === 0 && <p>Bileşenleri buraya sürükleyip bırakın.</p>}
        {fields.map((field) => (
          <FieldEditor key={field.id} field={field} onChange={(changes) => update(field.id, changes)} onRemove={() => remove(field.id)} />
        ))}
        <button onClick={() => setPreview(true)} disabled={!fields.length}>Preview Form</button>
      </section>
    </main>
  );
}
