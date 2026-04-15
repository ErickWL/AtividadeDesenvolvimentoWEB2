import { useEffect, useState } from "react";
import CardsFilme from "../componentes/CardsFilme";
function Home(){
  const [filme, setFilme] = useState([]);
  const [busca, setBusca] = useState("");
  useEffect(() => {
    fetch(`https://api.tvmaze.com/search/shows?q=${busca}`)
      .then(res => res.json())
      .then(dados => setFilme(dados));
  }, [busca]);
  const filtrados = filme.filter(filme=>
    filme.show.name.toLowerCase().includes(busca.toLowerCase())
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
        {filtrados.map(item => (
          <CardsFilme 
            key={item.show.id} 
            show={item.show}
            />
        ))}
      </ul>
    </div>
  );
}
export default Home;