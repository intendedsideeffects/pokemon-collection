import { useState, useEffect } from "react";
import { pokemons } from "./data/pokemons";
import { typeColors } from "./data/typeColors";
import PokemonCard from "./components/PokemonCard";
import "./App.css";

export default function App() {
  const [selectedType, setSelectedType] = useState("All");

  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem("pokemon-favorites");
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [showFavorites, setShowFavorites] = useState(false);
  const [sortBy, setSortBy] = useState("default");

  useEffect(() => {
    localStorage.setItem("pokemon-favorites", JSON.stringify(favorites));
  }, [favorites]);

  const types = ["All", ...new Set(pokemons.map((p) => p.type))];

  function toggleFavorite(id) {
    setFavorites((prev) =>
      prev.includes(id)
        ? prev.filter((favoriteId) => favoriteId !== id)
        : [...prev, id],
    );
  }

  const filteredPokemons = pokemons.filter(
    (p) =>
      (selectedType === "All" || p.type === selectedType) &&
      (!showFavorites || favorites.includes(p.id)),
  );

  const sortedPokemons = [...filteredPokemons].sort((a, b) => {
    if (sortBy === "hp") return b.hp - a.hp;
    if (sortBy === "attack") return b.attack - a.attack;
    if (sortBy === "name") return a.name.localeCompare(b.name);
    return 0;
  });

  return (
    <main>
      {/* MASTHEAD */}

      <div className="masthead">
        <span lang="ja">ポケモン図鑑</span>
        <span>Character collection / Vol. 01</span>
      </div>

      {/* HERO */}

      <header className="hero">
        <div className="hero-content">
          <p className="hero-eyebrow">THE ORIGINAL COLLECTION</p>

          <h1 lang="ja">ポケットモンスター</h1>

          <p className="hero-subtitle">POKÉMON INDEX.</p>

          <div className="hero-bottom">
            <span>{pokemons.length} CHARACTERS</span>
            <span>{types.length - 1} TYPES</span>
          </div>
        </div>

        <div className="hero-graphic" aria-hidden="true">
          <svg viewBox="0 0 300 300">
            <circle
              cx="150"
              cy="150"
              r="130"
              fill="none"
              stroke="currentColor"
              strokeWidth="18"
            />

            <line
              x1="20"
              y1="150"
              x2="280"
              y2="150"
              stroke="currentColor"
              strokeWidth="18"
            />

            <circle
              cx="150"
              cy="150"
              r="43"
              fill="var(--red)"
              stroke="currentColor"
              strokeWidth="18"
            />
          </svg>

          <span lang="ja">ポケットモンスター</span>
        </div>
      </header>

      {/* COLLECTION CONTROLS */}

      <section className="controls">
        <div className="section-heading">
          <h2>01 / COLLECTION</h2>
          <span lang="ja">コレクション</span>
        </div>

        {/* TYPE FILTERS AND COLOR LEGEND */}

        <div className="type-filters">
          {types.map((type) => (
            <button
              key={type}
              className={`type-filter ${selectedType === type ? "active" : ""}`}
              style={{
                "--filter-color": typeColors[type] || "#202020",
              }}
              onClick={() => setSelectedType(type)}
              aria-pressed={selectedType === type}
            >
              {type !== "All" && (
                <span className="type-swatch" aria-hidden="true" />
              )}

              {type}
            </button>
          ))}
        </div>

        {/* TOOLBAR */}

        <div className="toolbar">
          <span className="result-count">
            {String(sortedPokemons.length).padStart(2, "0")}
            {" / "}
            {pokemons.length} CHARACTERS
          </span>

          <div className="toolbar-actions">
            <select
              aria-label="Sort Pokemon"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="default">Default order</option>
              <option value="hp">Highest HP</option>
              <option value="attack">Highest Attack</option>
              <option value="name">Name A–Z</option>
            </select>

            <button
              className={`favorites-filter ${showFavorites ? "active" : ""}`}
              onClick={() => setShowFavorites((prev) => !prev)}
              aria-pressed={showFavorites}
              aria-label={`Show favorites (${favorites.length})`}
            >
              {showFavorites ? "♥" : "♡"} {favorites.length}
            </button>
          </div>
        </div>
      </section>

      {/* POKEMON COLLECTION */}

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

      {/* EMPTY STATE */}

      {sortedPokemons.length === 0 && (
        <div className="empty-state">NO CHARACTERS FOUND.</div>
      )}

      {/* FOOTER */}

      <footer className="footer">
        <span>POKÉMON INDEX / VOL. 01</span>
        <span lang="ja">ポケモン図鑑</span>
        <span>ARTWORK VIA POKEAPI</span>
      </footer>
    </main>
  );
}
