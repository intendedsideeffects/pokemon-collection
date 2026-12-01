import StatBar from "./StatBar";

export default function PokemonCard({ pokemon, isFavorite, onToggleFavorite }) {
  return (
    <div className="pokemon-card">
      <span className="pokemon-id">#{String(pokemon.id).padStart(3, "0")}</span>

      <button
        className="favorite-button"
        onClick={onToggleFavorite}
        aria-label={`Favorite ${pokemon.name}`}
        aria-pressed={isFavorite}
      >
        {isFavorite ? "♥" : "♡"}
      </button>

      <img
        src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`}
        alt={pokemon.name}
      />

      <h2>{pokemon.name}</h2>

      <p className="pokemon-type">{pokemon.type}</p>

      <div className="pokemon-stats">
        <StatBar label="HP" value={pokemon.hp} />
        <StatBar label="Attack" value={pokemon.attack} />
      </div>
    </div>
  );
}
