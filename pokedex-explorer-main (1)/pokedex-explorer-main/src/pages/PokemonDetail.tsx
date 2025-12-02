import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Section from '@/components/Section';

interface PokemonDetails {
  id: number;
  name: string;
  types: string[];
  abilities: string[];
  height: number;
  weight: number;
  stats: {
    name: string;
    value: number;
  }[];
}

const TYPE_COLORS: { [key: string]: string } = {
  normal: 'bg-gray-400',
  fire: 'bg-orange-500',
  water: 'bg-blue-500',
  electric: 'bg-yellow-400',
  grass: 'bg-green-500',
  ice: 'bg-cyan-400',
  fighting: 'bg-red-600',
  poison: 'bg-purple-500',
  ground: 'bg-yellow-600',
  flying: 'bg-indigo-400',
  psychic: 'bg-pink-500',
  bug: 'bg-lime-500',
  rock: 'bg-yellow-700',
  ghost: 'bg-purple-700',
  dragon: 'bg-indigo-700',
  dark: 'bg-gray-800',
  steel: 'bg-gray-500',
  fairy: 'bg-pink-400',
};

const PokemonDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [pokemon, setPokemon] = useState<PokemonDetails | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      fetchPokemonDetails(id);
    }
  }, [id]);

  const fetchPokemonDetails = async (pokemonId: string) => {
    try {
      setLoading(true);
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonId}`);
      const data = await response.json();

      const details: PokemonDetails = {
        id: data.id,
        name: data.name,
        types: data.types.map((t: any) => t.type.name),
        abilities: data.abilities.map((a: any) => a.ability.name),
        height: data.height / 10, // Convert to meters
        weight: data.weight / 10, // Convert to kg
        stats: data.stats.map((s: any) => ({
          name: s.stat.name,
          value: s.base_stat,
        })),
      };

      setPokemon(details);
    } catch (error) {
      console.error('Erro ao buscar detalhes do pokémon:', error);
    } finally {
      setLoading(false);
    }
  };

  const imageUrl = id ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png` : '';

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <Section className="pt-8">
          <Button
            onClick={() => navigate('/')}
            variant="outline"
            className="mb-6 gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar para a lista
          </Button>

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="h-12 w-12 animate-spin text-primary" />
            </div>
          ) : pokemon ? (
            <div className="max-w-4xl mx-auto">
              <div className="bg-card border border-border rounded-2xl shadow-card overflow-hidden">
                {/* Header */}
                <div className="bg-gradient-hero p-8 text-center">
                  <div className="inline-flex items-center justify-center w-48 h-48 bg-white/20 backdrop-blur-sm rounded-full mb-4 border-4 border-white/30">
                    <img
                      src={imageUrl}
                      alt={pokemon.name}
                      className="w-40 h-40 object-contain"
                    />
                  </div>
                  <h1 className="text-4xl font-bold text-white capitalize mb-2">
                    {pokemon.name}
                  </h1>
                  <p className="text-white/80 text-lg font-semibold">
                    #{String(pokemon.id).padStart(3, '0')}
                  </p>
                </div>

                {/* Content */}
                <div className="p-8 space-y-8">
                  {/* Types */}
                  <div>
                    <h2 className="text-xl font-bold mb-3 text-card-foreground">Tipos</h2>
                    <div className="flex gap-2">
                      {pokemon.types.map((type) => (
                        <span
                          key={type}
                          className={`px-4 py-2 rounded-full text-white font-semibold capitalize ${
                            TYPE_COLORS[type] || 'bg-gray-400'
                          }`}
                        >
                          {type}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Physical Info */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-muted/50 rounded-xl p-4 text-center">
                      <p className="text-sm text-muted-foreground mb-1">Altura</p>
                      <p className="text-2xl font-bold text-card-foreground">
                        {pokemon.height} m
                      </p>
                    </div>
                    <div className="bg-muted/50 rounded-xl p-4 text-center">
                      <p className="text-sm text-muted-foreground mb-1">Peso</p>
                      <p className="text-2xl font-bold text-card-foreground">
                        {pokemon.weight} kg
                      </p>
                    </div>
                  </div>

                  {/* Abilities */}
                  <div>
                    <h2 className="text-xl font-bold mb-3 text-card-foreground">Habilidades</h2>
                    <div className="flex flex-wrap gap-2">
                      {pokemon.abilities.map((ability) => (
                        <span
                          key={ability}
                          className="px-4 py-2 bg-secondary/20 border border-secondary/30 rounded-lg text-card-foreground capitalize font-medium"
                        >
                          {ability.replace('-', ' ')}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Stats */}
                  <div>
                    <h2 className="text-xl font-bold mb-4 text-card-foreground">Estatísticas Base</h2>
                    <div className="space-y-3">
                      {pokemon.stats.map((stat) => (
                        <div key={stat.name}>
                          <div className="flex justify-between mb-1">
                            <span className="text-sm font-medium capitalize text-card-foreground">
                              {stat.name.replace('-', ' ')}
                            </span>
                            <span className="text-sm font-bold text-primary">
                              {stat.value}
                            </span>
                          </div>
                          <div className="w-full bg-muted rounded-full h-2.5 overflow-hidden">
                            <div
                              className="bg-gradient-primary h-full rounded-full transition-all duration-500"
                              style={{ width: `${Math.min((stat.value / 255) * 100, 100)}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-xl text-muted-foreground">Pokémon não encontrado</p>
            </div>
          )}
        </Section>
      </main>

      <Footer />
    </div>
  );
};

export default PokemonDetail;
