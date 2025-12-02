import { Link } from 'react-router-dom';

interface Pokemon {
  id: number;
  name: string;
}

interface ListItemProps {
  pokemon: Pokemon;
}

const ListItem = ({ pokemon }: ListItemProps) => {
  const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png`;
  
  return (
    <Link
      to={`/pokemon/${pokemon.id}`}
      className="group relative overflow-hidden rounded-xl bg-card border border-border shadow-card hover:shadow-hover transition-all duration-300 hover:scale-105"
    >
      <div className="aspect-square p-4 flex flex-col items-center justify-center bg-gradient-to-br from-muted/50 to-muted/20">
        <div className="relative w-full h-32 flex items-center justify-center">
          <img
            src={imageUrl}
            alt={pokemon.name}
            className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110"
            loading="lazy"
          />
        </div>
        
        <div className="mt-2 text-center w-full">
          <span className="text-xs font-semibold text-muted-foreground">
            #{String(pokemon.id).padStart(3, '0')}
          </span>
          <h3 className="text-sm font-bold text-card-foreground capitalize mt-1 line-clamp-1">
            {pokemon.name}
          </h3>
        </div>
      </div>
    </Link>
  );
};

export default ListItem;
