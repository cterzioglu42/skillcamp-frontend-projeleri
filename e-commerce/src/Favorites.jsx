import Catalog from "./Catalog.jsx";

export default function Favorites({ products }) {
  return products.length ? <Catalog products={products} /> : <p>Henüz favori ürün yok.</p>;
}
