import Button from "./Button.jsx";

export default function Cart({ items, onRemove }) {
  if (!items.length) return <p>Sepetiniz boş.</p>;
  const total = items.reduce((sum, p) => sum + p.price, 0);

  return (
    <div className="card">
      {items.map((p, i) => (
        <div className="row line" key={i}>
          <span>{p.title}</span>
          <strong>${p.price}</strong>
          <Button onClick={() => onRemove(i)}>Çıkar</Button>
        </div>
      ))}
      <h3>Toplam: ${total.toFixed(2)}</h3>
    </div>
  );
}
