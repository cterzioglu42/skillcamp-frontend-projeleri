import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "./Button.jsx";
import { calculate } from "./bmi.js";

export default function BmiForm({ record, onCalculate }) {
  const [height, setHeight] = useState(record?.height ?? "");
  const [weight, setWeight] = useState(record?.weight ?? "");
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    onCalculate({ height, weight, value: calculate(Number(height), Number(weight)) });
    navigate("/sonuc");
  };

  return (
    <form className="card row" onSubmit={submit}>
      <label>Boy (cm) <input type="number" min="80" max="250" required value={height} onChange={(e) => setHeight(e.target.value)} /></label>
      <label>Kilo (kg) <input type="number" min="20" max="300" required value={weight} onChange={(e) => setWeight(e.target.value)} /></label>
      <Button type="submit">Hesapla</Button>
    </form>
  );
}
