import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="card">
      <h1>Merhaba, ben Canan.</h1>
      <p>Web geliştirme öğreniyorum. Burada çalışmalarımı ve notlarımı paylaşıyorum.</p>
      <p><Link to="/blog">Blog yazılarına göz atın →</Link></p>
    </div>
  );
}
