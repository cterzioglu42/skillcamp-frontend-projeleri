import { useState } from "react";
import SearchForm from "./SearchForm.jsx";
import BookList from "./BookList.jsx";
import BookModal from "./BookModal.jsx";

export default function App() {
  const [books, setBooks] = useState([]);
  const [status, setStatus] = useState("");
  const [selected, setSelected] = useState(null);

  const search = async (query) => {
    setStatus("Aranıyor...");
    setBooks([]);
    try {
      const fields = "key,title,author_name,cover_i,first_publish_year,number_of_pages_median,publisher,language";
      const res = await fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=24&fields=${fields}`);
      if (!res.ok) throw new Error(res.status);
      const data = await res.json();
      setBooks(data.docs);
      setStatus(data.docs.length ? "" : "Sonuç bulunamadı.");
    } catch {
      setStatus("Arama yapılamadı.");
    }
  };

  return (
    <main>
      <h1>Kitap Arama</h1>
      <SearchForm onSearch={search} />
      <p>{status}</p>
      <BookList books={books} onDetail={setSelected} />
      {selected && <BookModal book={selected} onClose={() => setSelected(null)} />}
    </main>
  );
}
