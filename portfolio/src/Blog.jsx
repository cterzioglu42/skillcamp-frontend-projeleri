import { Link } from "react-router-dom";
import posts from "./posts.js";

export default function Blog() {
  return (
    <div className="card">
      <h2>Blog</h2>
      <ul>{posts.map((p) => <li key={p.slug}><Link to={`/blog/${p.slug}`}>{p.title}</Link></li>)}</ul>
    </div>
  );
}
