import { useState } from "react";
import { pokemons } from "./data/pokemons";
import PokemonCard from "./components/PokemonCard";
import "./App.css";

export default function App() {
  // State
  const [selectedType, setSelectedType] = useState("All");
  const [favorites, setFavorites] = useState([]);
  const [showFavorites, setShowFavorites] = useState(false);
  const [sortBy, setSortBy] = useState("default");

  // Get unique Pokemon types
  const types = ["All", ...new Set(pokemons.map((p) => p.type))];

  // Toggle favorites
  function toggleFavorite(id) {
    setFavorites((prev) =>
      prev.includes(id)
        ? prev.filter((favoriteId) => favoriteId !== id)
        : [...prev, id],
    );
  }

  // Filter Pokemon
  const filteredPokemons = pokemons.filter(
    (p) =>
      (selectedType === "All" || p.type === selectedType) &&
      (!showFavorites || favorites.includes(p.id)),
  );

  // Sort Pokemon
  const sortedPokemons = [...filteredPokemons].sort((a, b) => {
    if (sortBy === "hp") return b.hp - a.hp;
    if (sortBy === "attack") return b.attack - a.attack;
    if (sortBy === "name") return a.name.localeCompare(b.name);
    return 0;
  });

  return (
    <main>
      <h1>Pokémon Collection</h1>
      <p>Explore the Pokémon universe.</p>

      {/* Type filter */}
      <select
        value={selectedType}
        onChange={(e) => setSelectedType(e.target.value)}
      >
        {types.map((type) => (
          <option key={type} value={type}>
            {type === "All" ? "All types" : type}
          </option>
        ))}
      </select>

      {/* Sorting */}
      <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
        <option value="default">Default order</option>
        <option value="hp">Highest HP</option>
        <option value="attack">Highest Attack</option>
        <option value="name">Name A–Z</option>
      </select>

      {/* Favorites filter */}
      <button onClick={() => setShowFavorites(!showFavorites)}>
        {showFavorites ? "Show all" : "Show favorites"} ({favorites.length})
      </button>

      {/* Pokemon count */}
      <p>{sortedPokemons.length} Pokémon</p>

      {/* Pokemon grid */}
      <div className="pokemon-grid">
        {sortedPokemons.map((pokemon) => (
          <PokemonCard
            key={pokemon.id}
            pokemon={pokemon}
            isFavorite={favorites.includes(pokemon.id)}
            onToggleFavorite={() => toggleFavorite(pokemon.id)}
          />
        ))}
      </div>
    </main>
  );
}
