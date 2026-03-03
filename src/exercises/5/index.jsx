import { useState, useEffect } from "react";
import BackButton from "../../components/BackButton";
import "./index.css";
import cardBack from "../../assets/card-back.png";

// Exercise 5: Pokémon Memory Card Game
// Flip two cards at a time. If they match, remove them. If not, flip back after a delay.

const TOTAL_PAIRS = 12;

// source: https://www.geeksforgeeks.org/dsa/shuffle-a-given-array-using-fisher-yates-shuffle-algorithm/
function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function Exercise5() {
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [disabled, setDisabled] = useState(false);
  const [loading, setLoading] = useState(true);
  const [moves, setMoves] = useState(0);

  useEffect(() => {
    initGame();
  }, []);

  async function initGame() {
    setLoading(true);
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setDisabled(false);

    try {
      // Pick random Pokémon IDs
      const ids = [];
      while (ids.length < TOTAL_PAIRS) {
        const id = Math.floor(Math.random() * 150) + 1;
        if (!ids.includes(id)) ids.push(id);
      }

      const pokemonData = await Promise.all(
        ids.map(async (id) => {
          const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
          const data = await res.json();
          return {
            pokemonId: data.id,
            name: data.name,
            image:
              data.sprites.other["official-artwork"].front_default ||
              data.sprites.front_default,
          };
        }),
      );

      // Create pairs and shuffle
      const pairs = pokemonData.flatMap((p, i) => [
        { ...p, uniqueId: `${p.pokemonId}-a` },
        { ...p, uniqueId: `${p.pokemonId}-b` },
      ]);

      setCards(shuffle(pairs));
    } catch (err) {
      console.error("Failed to fetch Pokémon:", err);
    } finally {
      setLoading(false);
    }
  }

  function handleFlip(uniqueId) {
    if (disabled) return;
    if (flipped.includes(uniqueId)) return;
    if (matched.includes(uniqueId)) return;

    const newFlipped = [...flipped, uniqueId];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setMoves((m) => m + 1);
      setDisabled(true);

      const [firstId, secondId] = newFlipped;
      const firstCard = cards.find((c) => c.uniqueId === firstId);
      const secondCard = cards.find((c) => c.uniqueId === secondId);

      if (firstCard.pokemonId === secondCard.pokemonId) {
        // Match found
        setTimeout(() => {
          setMatched((prev) => [...prev, firstId, secondId]);
          setFlipped([]);
          setDisabled(false);
        }, 700);
      } else {
        // No match - flip back after delay
        setTimeout(() => {
          setFlipped([]);
          setDisabled(false);
        }, 700);
      }
    }
  }

  const isGameComplete = matched.length === cards.length && cards.length > 0;

  if (loading) {
    return (
      <div className="exercise5">
        <BackButton />
        <h1>Exercise 5: Pokémon Memory Card Game</h1>
        <p className="memory-loading">Loading Pokémon cards...</p>
      </div>
    );
  }

  return (
    <div className="exercise5">
      <BackButton />
      <h1>Exercise 5: Pokémon Memory Card Game</h1>
      <div className="memory-info">
        <span>Moves: {moves}</span>
        <span>
          Matched: {matched.length / 2} / {TOTAL_PAIRS}
        </span>
        <button className="memory-reset" onClick={initGame}>
          New Game
        </button>
      </div>
      {isGameComplete && (
        <p className="memory-congrats">
          Congratulations! You matched all pairs in {moves} moves!
        </p>
      )}
      <div className="memory-grid">
        {cards.map((card) => {
          const isFlipped = flipped.includes(card.uniqueId);
          const isMatched = matched.includes(card.uniqueId);
          return (
            <div
              key={card.uniqueId}
              className={`memory-card ${isFlipped ? "flipped" : ""} ${isMatched ? "matched" : ""}`}
              onClick={() => handleFlip(card.uniqueId)}
            >
              <div className="memory-card-inner">
                <div className="memory-card-back">
                  <img
                    src={cardBack}
                    alt="Poké card back"
                    width={100}
                    height={100}
                  />
                </div>
                <div className="memory-card-front">
                  <img src={card.image} alt={card.name} />
                  <p>{card.name}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Exercise5;
