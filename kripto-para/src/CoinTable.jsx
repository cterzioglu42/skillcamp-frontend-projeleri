export default function CoinTable({ coins }) {
  return (
    <table className="card">
      <thead>
        <tr><th>Para birimi</th><th>Fiyat (USD)</th><th>24s</th></tr>
      </thead>
      <tbody>
        {coins.map((c) => (
          <tr key={c.id}>
            <td><img src={c.image} alt="" /> {c.name} <small>{c.symbol.toUpperCase()}</small></td>
            <td>${c.current_price?.toLocaleString("en-US")}</td>
            <td className={c.price_change_percentage_24h >= 0 ? "up" : "down"}>{c.price_change_percentage_24h?.toFixed(2)}%</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
