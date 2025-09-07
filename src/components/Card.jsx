import "./Card.css";

export default function Card({ poke, handleClick }) {
  return (
    <div className="card" onClick={() => handleClick(poke.name)}>
      <img src={poke.image} alt={poke.name} className="card-img" />
      <p className="card-name">{poke.name}</p>
    </div>
  );
}
