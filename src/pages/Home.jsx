import { useEffect, useState } from "react";
function Home(){
  const [filme, setFilme] = useState([]);
  const [busca, setBusca] = useState("");
  useEffect(() => {
    fetch("https://api.tvmaze.com/shows")
      .then(res => res.json())
      .then(dados => setFilme(dados));
  }, []);
  const filtrados = filme.filter(filme=>
    filme.name.toLowerCase().includes(busca.toLowerCase())
  );
  return(
    <div>
      <h2>Filme</h2>
      <input
      placeholder="Buscar Filme"
      value={busca}
      onChange={(e)=>setBusca(e.target.value)}
      />
      <ul>
        {filtrados.map(user => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
}
export default Home;