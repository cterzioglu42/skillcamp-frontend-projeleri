import { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";

const SERVER = import.meta.env.VITE_SERVER_URL ?? "http://localhost:4000";

export default function App() {
  const [name, setName] = useState("");
  const [joined, setJoined] = useState(false);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [connected, setConnected] = useState(false);
  const socket = useRef(null);

  useEffect(() => {
    if (!joined) return;
    const s = io(SERVER);
    socket.current = s;
    s.on("connect", () => setConnected(true));
    s.on("disconnect", () => setConnected(false));
    s.on("message", (message) => setMessages((list) => [...list, message]));
    return () => s.disconnect();
  }, [joined]);

  const send = (e) => {
    e.preventDefault();
    if (!text.trim() || !connected) return;
    socket.current.emit("message", { name, text: text.trim() });
    setText("");
  };

  if (!joined) {
    return (
      <main>
        <form className="card row" onSubmit={(e) => { e.preventDefault(); if (name.trim()) setJoined(true); }}>
          <input placeholder="Adınız" value={name} onChange={(e) => setName(e.target.value)} />
          <button type="submit">Sohbete katıl</button>
        </form>
      </main>
    );
  }

  return (
    <main>
      <p>{connected ? "Bağlandı" : "Sunucuya bağlanılıyor..."}</p>
      <div className="card messages">
        {messages.map((m, i) => (
          <p key={i} className={m.name === name ? "own" : ""}><b>{m.name}:</b> {m.text}</p>
        ))}
      </div>
      <form className="row" onSubmit={send}>
        <input placeholder="Mesajınız" value={text} onChange={(e) => setText(e.target.value)} />
        <button type="submit">Gönder</button>
      </form>
    </main>
  );
}
