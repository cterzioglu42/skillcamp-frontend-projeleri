import { useEffect, useState } from "react";
import axios from "axios";
import { NavLink, Route, Routes } from "react-router-dom";
import Catalog from "./Catalog.jsx";
import ProductDetail from "./ProductDetail.jsx";
import Favorites from "./Favorites.jsx";
import Cart from "./Cart.jsx";
import Contact from "./Contact.jsx";

const API = "https://fakestoreapi.com/products/category";

function useStored(key) {
  const [value, setValue] = useState(() => JSON.parse(localStorage.getItem(key)) ?? []);
  useEffect(() => localStorage.setItem(key, JSON.stringify(value)), [key, value]);
  return [value, setValue];
}

export default function App() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading");
  const [favorites, setFavorites] = useStored("favorites");
  const [cart, setCart] = useStored("cart");

  useEffect(() => {
    Promise.all(["men's clothing", "women's clothing"].map((c) => axios.get(`${API}/${encodeURIComponent(c)}`)))
      .then((responses) => {
        setProducts(responses.flatMap((r) => r.data));
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }, []);

  const toggleFavorite = (id) => setFavorites(favorites.includes(id) ? favorites.filter((f) => f !== id) : [...favorites, id]);
  const addToCart = (id) => setCart([...cart, id]);
  const removeFromCart = (index) => setCart(cart.filter((_, i) => i !== index));
  const byId = (id) => products.find((p) => p.id === id);

  return (
    <>
      <nav>
        <NavLink to="/" end>Ürünler</NavLink>
        <NavLink to="/favoriler">Favoriler ({favorites.length})</NavLink>
        <NavLink to="/sepet">Sepet ({cart.length})</NavLink>
        <NavLink to="/iletisim">İletişim</NavLink>
      </nav>
      <main>
        {status === "loading" && <p>Yükleniyor...</p>}
        {status === "error" && <p>Ürünler alınamadı.</p>}
        <Routes>
          <Route path="/" element={<Catalog products={products} />} />
          <Route path="/urun/:id" element={<ProductDetail byId={byId} favorites={favorites} onFavorite={toggleFavorite} onAdd={addToCart} />} />
          <Route path="/favoriler" element={<Favorites products={favorites.map(byId).filter(Boolean)} />} />
          <Route path="/sepet" element={<Cart items={cart.map(byId).filter(Boolean)} onRemove={removeFromCart} />} />
          <Route path="/iletisim" element={<Contact />} />
        </Routes>
      </main>
    </>
  );
}
