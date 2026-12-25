import { Link, useParams } from "react-router-dom";
import posts from "./posts.js";

export default function Post() {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);
  if (!post) return <p>Yazı bulunamadı. <Link to="/blog">Blog'a dön</Link></p>;

  return (
    <article className="card">
      <h2>{post.title}</h2>
      {post.body.map((text, i) => <p key={i}>{text}</p>)}
      <Link to="/blog">← Tüm yazılar</Link>
    </article>
  );
}
