import { Link, useNavigate } from "react-router-dom";
import Button from "./Button.jsx";
import { categoryOf } from "./bmi.js";

export default function BmiResult({ record, onReset }) {
  const navigate = useNavigate();
  if (!record) return <p>Henüz hesaplama yok. <Link to="/">Hesapla</Link></p>;

  const category = categoryOf(record.value);
  return (
    <div className="card">
      <h2>BMI: {record.value.toFixed(1)} ({category.name})</h2>
      <h3>Önerilen beslenme listesi</h3>
      <ul>{category.diet.map((item) => <li key={item}>{item}</li>)}</ul>
      <Button onClick={() => { onReset(); navigate("/"); }}>Yeniden hesapla</Button>
    </div>
  );
}
