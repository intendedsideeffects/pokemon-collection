import StatBar from "./StatBar";
import { typeColors } from "../data/typeColors";
import { japaneseNames } from "../data/japaneseNames";

export default function PokemonCard({ pokemon, isFavorite, onToggleFavorite }) {
  const color = typeColors[pokemon.type] || "#D5C9B5";
  const number = String(pokemon.id).padStart(3, "0");

  return (
    <article className="pokemon-card" style={{ "--type-color": color }}>
      <div className="card-header">
        <span className="pokemon-id">FIG. / {number}</span>

        <button
          className="favorite-button"
          onClick={onToggleFavorite}
          aria-label={`Favorite ${pokemon.name}`}
          aria-pressed={isFavorite}
        >
          {isFavorite ? "♥" : "♡"}
        </button>
      </div>

      <div className="pokemon-image">
        <span className="background-number" aria-hidden="true">
          {number}
        </span>

        <img
          src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`}
          alt={pokemon.name}
          loading="lazy"
        />
      </div>

      <div className="pokemon-info">
        <h2>{pokemon.name}</h2>

        <span className="japanese-name" lang="ja">
          {japaneseNames[pokemon.id]}
        </span>
      </div>

      <div className="pokemon-type">
        <span>TYPE</span>
        <strong>{pokemon.type}</strong>
      </div>

      <div className="pokemon-stats">
        <StatBar label="HP" value={pokemon.hp} />
        <StatBar label="ATK" value={pokemon.attack} />
      </div>

      <div className="stat-axis">
        <span>0</span>
        <span>80</span>
        <span>160</span>
      </div>
    </article>
  );
}
