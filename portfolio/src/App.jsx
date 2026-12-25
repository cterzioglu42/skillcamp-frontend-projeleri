import { NavLink, Route, Routes } from "react-router-dom";
import Home from "./Home.jsx";
import About from "./About.jsx";
import Blog from "./Blog.jsx";
import Post from "./Post.jsx";

export default function App() {
  return (
    <>
      <nav>
        <NavLink to="/" end>Anasayfa</NavLink>
        <NavLink to="/hakkimda">Hakkımda</NavLink>
        <NavLink to="/blog">Blog</NavLink>
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/hakkimda" element={<About />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<Post />} />
        </Routes>
      </main>
    </>
  );
}
