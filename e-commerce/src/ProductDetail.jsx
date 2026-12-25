import { useNavigate, useParams } from "react-router-dom";
import Button from "./Button.jsx";

export default function ProductDetail({ byId, favorites, onFavorite, onAdd }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = byId(Number(id));
  if (!product) return null;

  return (
    <div className="card detail">
      <img src={product.image} alt={product.title} />
      <div>
        <h2>{product.title}</h2>
        <p>{product.description}</p>
        <h3>${product.price}</h3>
        <div className="row">
          <Button onClick={() => onFavorite(product.id)}>{favorites.includes(product.id) ? "Favorilerden Çıkar" : "Favorilere Ekle"}</Button>
          <Button onClick={() => onAdd(product.id)}>Sepete Ekle</Button>
          <Button onClick={() => navigate("/")}>Anasayfaya Dön</Button>
        </div>
      </div>
    </div>
  );
}
