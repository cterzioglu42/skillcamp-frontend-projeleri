import { useEffect, useState } from "react";

const SYMBOLS = ["🍎", "🚀", "🐱", "⚽", "🎸", "🌵"];

function deal() {
  const cards = [...SYMBOLS, ...SYMBOLS].map((symbol, id) => ({ id, symbol, removed: false }));
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards;
}

export default function App() {
  const [cards, setCards] = useState(deal);
  const [open, setOpen] = useState([]);
  const [moves, setMoves] = useState(0);
  const [best, setBest] = useState(() => Number(localStorage.getItem("best")) || null);
  const finished = cards.every((c) => c.removed);

  useEffect(() => {
    if (open.length !== 2) return;
    const timer = setTimeout(() => {
      const [a, b] = open.map((id) => cards.find((c) => c.id === id));
      if (a.symbol === b.symbol) setCards((list) => list.map((c) => (open.includes(c.id) ? { ...c, removed: true } : c)));
      setMoves((m) => m + 1);
      setOpen([]);
    }, 800);
    return () => clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (finished && (best === null || moves < best)) {
      setBest(moves);
      localStorage.setItem("best", String(moves));
    }
  }, [finished, moves, best]);

  const flip = (card) => {
    if (card.removed || open.includes(card.id) || open.length === 2) return;
    setOpen([...open, card.id]);
  };

  const restart = () => {
    setCards(deal());
    setOpen([]);
    setMoves(0);
  };

  return (
    <main className="game">
      <h1>Hafıza Oyunu</h1>
      <p>Moves: <b>{moves}</b> | En iyi skor: <b>{best ?? "-"}</b></p>
      <div className="board">
        {cards.map((card) => (
          <button key={card.id} className={card.removed ? "tile removed" : "tile"} onClick={() => flip(card)} aria-label="Kart">
            {open.includes(card.id) ? card.symbol : "?"}
          </button>
        ))}
      </div>
      {finished && <p>Tebrikler! {moves} denemede bitirdiniz.</p>}
      <button onClick={restart}>Restart</button>
    </main>
  );
}
