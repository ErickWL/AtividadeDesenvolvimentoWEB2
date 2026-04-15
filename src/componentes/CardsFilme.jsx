import { Link } from "react-router-dom";
function CardsFilme(){
  return(
    <nav>
      <Link to="/">Home</Link> |
      <Link to="/detalhes/:id">Detalhes</Link> |
    </nav>
  );
}
export default CardsFilme;