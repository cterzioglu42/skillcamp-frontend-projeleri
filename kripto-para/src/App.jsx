import { useEffect, useState } from "react";
import axios from "axios";
import Search from "./Search.jsx";
import CoinTable from "./CoinTable.jsx";

const URL = "https://api.coingecko.com/api/v3/coins/markets";

export default function App() {
  const [coins, setCoins] = useState([]);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("Yükleniyor...");

  useEffect(() => {
    const load = () =>
      axios
        .get(URL, { params: { vs_currency: "usd", order: "market_cap_desc", per_page: 100 } })
        .then(({ data }) => {
          setCoins(data);
          setStatus(`Son güncelleme: ${new Date().toLocaleTimeString("tr-TR")}`);
        })
        .catch(() => setStatus("Fiyatlar şu an alınamadı, birazdan tekrar denenecek."));

    load();
    const timer = setInterval(load, 60000);
    return () => clearInterval(timer);
  }, []);

  const q = query.trim().toLowerCase();
  const filtered = coins.filter((c) => c.name.toLowerCase().includes(q) || c.symbol.toLowerCase().includes(q));

  return (
    <main>
      <h1>Kripto Para Takip</h1>
      <Search value={query} onChange={setQuery} />
      <p>{status}</p>
      <CoinTable coins={filtered} />
    </main>
  );
}
