import { useState } from "react";
import { pokemons } from "./data/pokemons";
import { typeColors } from "./data/typeColors";
import PokemonCard from "./components/PokemonCard";
import "./App.css";

export default function App() {
  const [selectedType, setSelectedType] = useState("All");

  const types = ["All", ...new Set(pokemons.map((p) => p.type))];

  const filteredPokemons = pokemons.filter(
    (pokemon) => selectedType === "All" || pokemon.type === selectedType,
  );

  return (
    <main>
      <div className="masthead">
        <span lang="ja">ポケモン図鑑</span>
        <span>CHARACTER COLLECTION / VOL. 01</span>
      </div>

      <header className="hero">
        <h1 lang="ja">ポケットモンスター</h1>
        <p>POKÉMON INDEX.</p>
      </header>

      <section className="controls">
        <div className="section-heading">
          <h2>01 / COLLECTION</h2>
          <span lang="ja">コレクション</span>
        </div>

        <div className="type-filters">
          {types.map((type) => (
            <button
              key={type}
              className={
                selectedType === type ? "type-filter active" : "type-filter"
              }
              style={{
                "--filter-color": typeColors[type] || "#191917",
              }}
              onClick={() => setSelectedType(type)}
              aria-pressed={selectedType === type}
            >
              {type}
            </button>
          ))}
        </div>

        <p className="result-count">
          {filteredPokemons.length} / {pokemons.length} CHARACTERS
        </p>
      </section>

      <div className="pokemon-grid">
        {filteredPokemons.map((pokemon) => (
          <PokemonCard key={pokemon.id} pokemon={pokemon} />
        ))}
      </div>

      <footer className="footer">
        <span>POKÉMON INDEX / VOL. 01</span>
        <span lang="ja">ポケモン図鑑</span>
        <span>ARTWORK VIA POKEAPI</span>
      </footer>
    </main>
  );
}
