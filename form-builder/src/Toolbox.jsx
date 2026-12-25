import { TYPES } from "./fields.js";

export default function Toolbox({ onAdd }) {
  return (
    <aside className="card">
      <h3>Toolbox</h3>
      {Object.entries(TYPES).map(([type, name]) => (
        <button key={type} draggable onDragStart={(e) => e.dataTransfer.setData("field-type", type)} onClick={() => onAdd(type)}>
          {name}
        </button>
      ))}
    </aside>
  );
}
