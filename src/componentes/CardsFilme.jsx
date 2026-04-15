function CardsFilme({ show }) {
  const imagemSrc = show.image ? show.image.medium : "https://via.placeholder.com/210x295?text=Sem+Imagem";
  const nota = show.rating?.average ? show.rating.average : "Sem nota";

  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", margin: "10px", width: "220px", textAlign: "center" }}>
      <img src={imagemSrc} alt={`Pôster de ${show.name}`} style={{ width: "100%", height: "auto" }} />
      <h3>{show.name}</h3>
    </div>
  );
}

export default CardsFilme;