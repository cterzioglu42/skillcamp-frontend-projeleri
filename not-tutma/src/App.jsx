import { useEffect, useState } from "react";

export default function App() {
  const [notes, setNotes] = useState(() => JSON.parse(localStorage.getItem("notes")) ?? []);
  const [activeId, setActiveId] = useState(null);
  const active = notes.find((n) => n.id === activeId);

  useEffect(() => localStorage.setItem("notes", JSON.stringify(notes)), [notes]);

  const create = () => {
    const note = { id: Date.now(), title: "Yeni not", body: "" };
    setNotes([note, ...notes]);
    setActiveId(note.id);
  };
  const update = (changes) => setNotes(notes.map((n) => (n.id === activeId ? { ...n, ...changes } : n)));
  const remove = (id) => setNotes(notes.filter((n) => n.id !== id));

  return (
    <main className="layout">
      <aside>
        <button onClick={create}>+ Yeni Not</button>
        {notes.map((n) => (
          <div key={n.id} className={n.id === activeId ? "card item selected" : "card item"}>
            <span onClick={() => setActiveId(n.id)}>{n.title || "Başlıksız"}</span>
            <button aria-label="Sil" onClick={() => remove(n.id)}>Sil</button>
          </div>
        ))}
      </aside>
      <section>
        {active ? (
          <>
            <input aria-label="Başlık" value={active.title} onChange={(e) => update({ title: e.target.value })} />
            <textarea aria-label="Not" value={active.body} onChange={(e) => update({ body: e.target.value })} placeholder="Notunuzu yazın..." />
          </>
        ) : (
          <p>Bir not seçin ya da yeni not oluşturun.</p>
        )}
      </section>
    </main>
  );
}
