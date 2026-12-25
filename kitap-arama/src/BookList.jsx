import Cover from "./Cover.jsx";

export default function BookList({ books, onDetail }) {
  return (
    <div className="grid">
      {books.map((book) => (
        <div className="card book" key={book.key}>
          <Cover book={book} />
          <p><b>{book.title}</b><br />{book.author_name?.[0]}</p>
          <button onClick={() => onDetail(book)}>Detay</button>
        </div>
      ))}
    </div>
  );
}
