import { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Section from '@/components/Section';
import List from '@/components/List';
import ListItem from '@/components/ListItem';
import GenerationFilter from '@/components/GenerationFilter';

interface Pokemon {
  id: number;
  name: string;
}

const PokemonList = () => {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [filteredPokemons, setFilteredPokemons] = useState<Pokemon[]>([]);
  const [selectedGen, setSelectedGen] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAllPokemons();
  }, []);

  useEffect(() => {
    if (selectedGen === null) {
      setFilteredPokemons(pokemons);
    } else {
      filterByGeneration(selectedGen);
    }
  }, [selectedGen, pokemons]);

  const fetchAllPokemons = async () => {
    try {
      setLoading(true);
      const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=493');
      const data = await response.json();
      
      const pokemonList: Pokemon[] = data.results.map((pokemon: any, index: number) => ({
        id: index + 1,
        name: pokemon.name,
      }));
      
      setPokemons(pokemonList);
      setFilteredPokemons(pokemonList);
    } catch (error) {
      console.error('Erro ao buscar pokémons:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterByGeneration = async (gen: number) => {
    try {
      setLoading(true);
      const response = await fetch(`https://pokeapi.co/api/v2/generation/${gen}`);
      const data = await response.json();
      
      const genPokemons: Pokemon[] = data.pokemon_species.map((species: any) => {
        const id = parseInt(species.url.split('/').slice(-2, -1)[0]);
        return {
          id,
          name: species.name,
        };
      }).sort((a: Pokemon, b: Pokemon) => a.id - b.id);
      
      setFilteredPokemons(genPokemons);
    } catch (error) {
      console.error('Erro ao filtrar por geração:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1">
        <Section className="pt-12 pb-6">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold mb-2 bg-gradient-hero bg-clip-text text-transparent">
              Explore o Mundo Pokémon
            </h2>
            <p className="text-muted-foreground">
              Descubra todos os pokémons e suas características
            </p>
          </div>
          
          <div className="mb-8">
            <GenerationFilter
              selectedGen={selectedGen}
              onSelectGen={setSelectedGen}
            />
          </div>
        </Section>

        <Section>
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="h-12 w-12 animate-spin text-primary" />
            </div>
          ) : (
            <>
              <div className="mb-6 text-center">
                <p className="text-sm text-muted-foreground">
                  Mostrando {filteredPokemons.length} pokémons
                </p>
              </div>
              <List>
                {filteredPokemons.map((pokemon) => (
                  <ListItem key={pokemon.id} pokemon={pokemon} />
                ))}
              </List>
            </>
          )}
        </Section>
      </main>

      <Footer />
    </div>
  );
};

export default PokemonList;
