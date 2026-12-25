import { categories } from "./bmi.js";

export default function BmiInfo() {
  return (
    <div className="card">
      <h2>Vücut Kitle Endeksi nedir?</h2>
      <p>Kilonun (kg), boyun (m) karesine bölünmesiyle bulunur. Genel bir göstergedir, tıbbi tanı yerine geçmez.</p>
      <ul>
        {categories.map((c, i) => (
          <li key={c.name}>{c.name}: {i === 0 ? "18.5 altı" : c.max === Infinity ? "30 ve üzeri" : `${categories[i - 1].max} - ${c.max}`}</li>
        ))}
      </ul>
    </div>
  );
}
