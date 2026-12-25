const skills = ["HTML & CSS", "JavaScript", "React", "Node.js", "GraphQL", "Java", "C#"];

export default function About() {
  return (
    <div className="card">
      <h2>Hakkımda</h2>
      <p>Skillcamp üzerinde web geliştirme eğitimleri alıyorum.</p>
      <h3>Çalıştığım konular</h3>
      <ul>{skills.map((s) => <li key={s}>{s}</li>)}</ul>
      <p><a href="https://github.com/cterzioglu42">GitHub profilim</a></p>
    </div>
  );
}
