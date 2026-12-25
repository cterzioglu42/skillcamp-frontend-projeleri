import { useState } from "react";

export default function SearchForm({ onSearch }) {
  const [text, setText] = useState("");

  return (
    <form className="row" onSubmit={(e) => { e.preventDefault(); if (text.trim()) onSearch(text.trim()); }}>
      <input aria-label="Kitap veya yazar" placeholder="Kitap veya yazar adı" value={text} onChange={(e) => setText(e.target.value)} />
      <button type="submit">Ara</button>
    </form>
  );
}
