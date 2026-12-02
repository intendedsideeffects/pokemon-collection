import StatBar from "./StatBar";
import { typeColors } from "../data/typeColors";
import { japaneseNames } from "../data/japaneseNames";

export default function PokemonCard({ pokemon }) {
  const color = typeColors[pokemon.type];
  const number = String(pokemon.id).padStart(3, "0");

  return (
    <article className="pokemon-card" style={{ backgroundColor: color }}>
      <span className="pokemon-id">NO. {number}</span>

      <div className="pokemon-image">
        <img
          src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`}
          alt={pokemon.name}
          loading="lazy"
        />
      </div>

      <div className="pokemon-info">
        <span className="japanese-name" lang="ja">
          {japaneseNames[pokemon.id]}
        </span>

        <h2>{pokemon.name}</h2>
      </div>

      <div className="pokemon-type">
        <span>TYPE</span>
        <strong>{pokemon.type}</strong>
      </div>

      <div className="pokemon-stats">
        <StatBar label="HP" value={pokemon.hp} />
        <StatBar label="ATK" value={pokemon.attack} />

        <div className="stat-axis">
          <span>0</span>
          <span>80</span>
          <span>160</span>
        </div>
      </div>
    </article>
  );
}
