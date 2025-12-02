import { Button } from '@/components/ui/button';

interface GenerationFilterProps {
  selectedGen: number | null;
  onSelectGen: (gen: number | null) => void;
}

const generations = [
  { id: null, label: 'Todos' },
  { id: 1, label: 'Gen 1' },
  { id: 2, label: 'Gen 2' },
  { id: 3, label: 'Gen 3' },
  { id: 4, label: 'Gen 4' },
];

const GenerationFilter = ({ selectedGen, onSelectGen }: GenerationFilterProps) => {
  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {generations.map((gen) => (
        <Button
          key={gen.id ?? 'all'}
          onClick={() => onSelectGen(gen.id)}
          variant={selectedGen === gen.id ? 'default' : 'outline'}
          className={`
            min-w-[80px] font-semibold transition-all
            ${selectedGen === gen.id 
              ? 'bg-gradient-primary text-primary-foreground shadow-md' 
              : 'hover:border-primary/50'
            }
          `}
        >
          {gen.label}
        </Button>
      ))}
    </div>
  );
};

export default GenerationFilter;
