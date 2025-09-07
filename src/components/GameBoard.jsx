import { useEffect, useState } from "react";
import Card from "./Card";
import "./GameBoard.css";

function shuffle(array) {
  return [...array].sort(() => Math.random() - 0.5);
}

export default function GameBoard({ score, setScore, setBestScore }) {
  const [cards, setCards] = useState([]);
  const [clicked, setClicked] = useState([]);

  useEffect(() => {
    async function fetchPokemon() {
      const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=15");
      const data = await res.json();

      const pokemons = await Promise.all(
        data.results.map(async (p) => {
          const res = await fetch(p.url);
          const pokeData = await res.json();
          return {
            name: pokeData.name,
            image: pokeData.sprites.other["official-artwork"].front_default,
          };
        })
      );

      setCards(shuffle(pokemons));
    }

    fetchPokemon();
  }, []);

  const handleClick = (name) => {
    if (clicked.includes(name)) {

      setScore(0);
      setClicked([]);
    } else {
      const newScore = score + 1;
      setScore(newScore);
      setClicked([...clicked, name]);
      setBestScore((prev) => Math.max(prev, newScore));
    }

    setCards(shuffle(cards));
  };

  return (
    <div className="game-board">
      {cards.map((poke, index) => (
        <Card key={index} poke={poke} handleClick={handleClick} />
      ))}
    </div>
  );
}
