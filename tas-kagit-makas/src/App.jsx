import { useState } from "react";

const CHOICES = {
  tas: { label: "Taş", icon: "✊", beats: "makas" },
  kagit: { label: "Kağıt", icon: "✋", beats: "tas" },
  makas: { label: "Makas", icon: "✌️", beats: "kagit" },
};

export default function App() {
  const [score, setScore] = useState(0);
  const [history, setHistory] = useState([]);
  const winner = score >= 3 ? "Siz kazandınız!" : score <= -3 ? "Bilgisayar kazandı!" : null;

  const play = (mine) => {
    const keys = Object.keys(CHOICES);
    const theirs = keys[Math.floor(Math.random() * keys.length)];
    const point = mine === theirs ? 0 : CHOICES[mine].beats === theirs ? 1 : -1;
    setScore(score + point);
    setHistory([{ round: history.length + 1, mine, theirs, point }, ...history]);
  };

  return (
    <main className="game">
      <h1>Taş Kağıt Makas</h1>
      <h2>Skor: {score}</h2>
      {winner ? (
        <>
          <h3>{winner}</h3>
          <button onClick={() => { setScore(0); setHistory([]); }}>Yeniden oyna</button>
        </>
      ) : (
        <div className="row center">
          {Object.entries(CHOICES).map(([key, c]) => (
            <button key={key} className="choice" onClick={() => play(key)}>{c.icon}<br />{c.label}</button>
          ))}
        </div>
      )}
      <h3>Tur geçmişi</h3>
      <ul className="history">
        {history.map((h) => (
          <li key={h.round}>
            {h.round}. tur: Siz {CHOICES[h.mine].label}, bilgisayar {CHOICES[h.theirs].label} → {h.point > 0 ? "Siz" : h.point < 0 ? "Bilgisayar" : "Berabere"}
          </li>
        ))}
      </ul>
    </main>
  );
}
