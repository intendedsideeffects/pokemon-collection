import { pokemons } from "./data/pokemons";
import PokemonCard from "./components/PokemonCard";
import "./App.css";

export default function App() {
  return (
    <main>
      <h1>Pokémon Collection</h1>
      <p>Explore the Pokémon universe.</p>

      <div className="pokemon-grid">
        {pokemons.map((pokemon) => (
          <PokemonCard key={pokemon.id} pokemon={pokemon} />
        ))}
      </div>
    </main>
  );
}
