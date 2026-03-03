import type { Dinosaur } from './types/Dinosaur';
import { DinoCard } from './components/DinoCard';

// Temporary Mock Data with high-quality images
const DINO_DATA: Dinosaur[] = [
    {
        id: 1,
        name: 'Tyrannosaurus Rex',
        diet: 'Carnivore',
        period: 'Cretaceous',
        length: '12m',
        description: 'The king of dinosaurs, famous for its massive skull and powerful bite.',
        image: 'https://images.unsplash.com/photo-1559181567-c3190ca9959b?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 2,
        name: 'Triceratops',
        diet: 'Herbivore',
        period: 'Cretaceous',
        length: '9m',
        description: 'A massive three-horned dinosaur with a large bony frill.',
        image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=800'
    }
];

function App() {
  return (
    <div className="min-h-screen p-5" style={{ background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)' }}>
      <header className="text-center mb-8">
        <h1 className="text-white text-5xl font-bold mb-2">Prehistoria</h1>
        <p className="text-blue-100 italic">Exploring the giants of the past</p>
      </header>

      <div className="flex flex-wrap justify-content-center gap-5">
        {DINO_DATA.map(dino => (
          <DinoCard key={dino.id} dino={dino} />
        ))}
      </div>
    </div>
  );
}

export default App;