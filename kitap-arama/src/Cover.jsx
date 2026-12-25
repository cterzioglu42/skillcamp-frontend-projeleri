export default function Cover({ book }) {
  return book.cover_i ? (
    <img className="cover" src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`} alt={book.title} />
  ) : (
    <div className="cover empty">Kapak yok</div>
  );
}
