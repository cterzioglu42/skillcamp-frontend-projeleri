import { useState } from "react";
import Button from "./Button.jsx";

export default function Contact() {
  const [sent, setSent] = useState(false);
  if (sent) return <p>Mesajınız için teşekkürler. (Demo: mesaj bir yere gönderilmez.)</p>;

  return (
    <form className="card column" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
      <input required placeholder="Adınız" />
      <input required type="email" placeholder="E-posta" />
      <textarea required placeholder="Mesajınız" rows="4" />
      <Button type="submit">Gönder</Button>
    </form>
  );
}
