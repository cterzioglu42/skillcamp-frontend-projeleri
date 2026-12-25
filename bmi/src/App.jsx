import { useEffect, useState } from "react";
import { NavLink, Route, Routes } from "react-router-dom";
import BmiForm from "./BmiForm.jsx";
import BmiResult from "./BmiResult.jsx";
import BmiInfo from "./BmiInfo.jsx";

export default function App() {
  const [record, setRecord] = useState(() => JSON.parse(localStorage.getItem("bmi")));

  useEffect(() => {
    if (record) localStorage.setItem("bmi", JSON.stringify(record));
    else localStorage.removeItem("bmi");
  }, [record]);

  return (
    <>
      <nav>
        <NavLink to="/">BMI Hesapla</NavLink>
        <NavLink to="/nedir">BMI Nedir?</NavLink>
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<BmiForm record={record} onCalculate={setRecord} />} />
          <Route path="/sonuc" element={<BmiResult record={record} onReset={() => setRecord(null)} />} />
          <Route path="/nedir" element={<BmiInfo />} />
        </Routes>
      </main>
    </>
  );
}
