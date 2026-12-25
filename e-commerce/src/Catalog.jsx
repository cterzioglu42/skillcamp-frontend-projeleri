import { Link } from "react-router-dom";

export default function Catalog({ products }) {
  return (
    <div className="grid">
      {products.map((p) => (
        <Link key={p.id} to={`/urun/${p.id}`} className="card product">
          <img src={p.image} alt={p.title} />
          <p>{p.title}</p>
          <strong>${p.price}</strong>
        </Link>
      ))}
    </div>
  );
}
