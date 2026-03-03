import { useState, useEffect, useRef, useCallback } from "react";
import BackButton from "../../components/BackButton";
import "./index.css";

// Exercise 4: Infinite Scrolling with Pokémon API
// Fetch and display 20 Pokémon at a time using https://pokeapi.co/
// Infinite scroll loads more as the user scrolls to the bottom.

const PAGE_SIZE = 20;

function Exercise4() {
  const [pokemon, setPokemon] = useState([]);
  const [offset, setOffset] = useState(0);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const observerRef = useRef(null);

  const fetchPokemon = useCallback(async () => {
    if (loading || !hasMore) return;
    setLoading(true);

    try {
      const res = await fetch(
        `https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=${PAGE_SIZE}`
      );
      const data = await res.json();

      // Fetch details (image) for each Pokémon
      const detailed = await Promise.all(
        data.results.map(async (p) => {
          const r = await fetch(p.url);
          const d = await r.json();
          return {
            id: d.id,
            name: d.name,
            image: d.sprites.other["official-artwork"].front_default || d.sprites.front_default,
            types: d.types.map((t) => t.type.name),
          };
        })
      );

      setPokemon((prev) => [...prev, ...detailed]);
      setOffset((prev) => prev + PAGE_SIZE);
      setHasMore(data.next !== null);
    } catch (err) {
      console.error("Failed to fetch Pokémon:", err);
    } finally {
      setLoading(false);
    }
  }, [offset, loading, hasMore]);

  // Initial fetch
  useEffect(() => {
    fetchPokemon();
  }, []);

  // Intersection Observer for infinite scroll
  const lastCardRef = useCallback(
    (node) => {
      if (loading) return;
      if (observerRef.current) observerRef.current.disconnect();

      observerRef.current = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting && hasMore) {
            fetchPokemon();
          }
        },
        { threshold: 0.5 }
      );

      if (node) observerRef.current.observe(node);
    },
    [loading, hasMore, fetchPokemon]
  );

  return (
    <div className="exercise4">
      <BackButton />
      <h1>Exercise 4: Infinite Scrolling with Pokémon API</h1>
      <div className="pokemon-grid">
        {pokemon.map((p, index) => {
          const isLast = index === pokemon.length - 1;
          return (
            <div
              className="pokemon-card"
              key={p.id}
              ref={isLast ? lastCardRef : null}
            >
              <img src={p.image} alt={p.name} loading="lazy" />
              <h3>#{p.id} {p.name}</h3>
              <div className="pokemon-types">
                {p.types.map((type) => (
                  <span key={type} className={`type-badge type-${type}`}>
                    {type}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      {loading && <p className="loading-text">Loading more Pokémon...</p>}
      {!hasMore && <p className="loading-text">All Pokémon loaded!</p>}
    </div>
  );
}

export default Exercise4;
