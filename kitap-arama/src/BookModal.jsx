import Cover from "./Cover.jsx";

export default function BookModal({ book, onClose }) {
  return (
    <div className="overlay" onClick={onClose}>
      <div className="card modal" role="dialog" onClick={(e) => e.stopPropagation()}>
        <Cover book={book} />
        <h2>{book.title}</h2>
        <p>Yazar: {book.author_name?.join(", ") ?? "-"}</p>
        <p>Sayfa sayısı: {book.number_of_pages_median ?? "-"}</p>
        <p>İlk yayın yılı: {book.first_publish_year ?? "-"}</p>
        <p>Yayınevi: {book.publisher?.[0] ?? "-"}</p>
        <p>Diller: {book.language?.slice(0, 6).join(", ") ?? "-"}</p>
        <button onClick={onClose}>Kapat</button>
      </div>
    </div>
  );
}
