import type { Dinosaur } from './types/Dinosaur';
import { DinoCard } from './components/DinoCard';
import { useState } from 'react';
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

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDiet, setSelectedDiet] = useState<string | null>(null);

  const filteredDinos = DINO_DATA.filter(dino => {
    const matchesSearch = dino.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDiet = selectedDiet ? dino.diet === selectedDiet : true;
    return matchesSearch && matchesDiet;
  });
  return (
    <div className="min-h-screen p-5" style={{ background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)' }}>
      <header className="text-center mb-8">
        <h1 className="text-white text-5xl font-bold mb-2">Prehistoria</h1>
        <p className="text-blue-100 italic">Exploring the giants of the past</p>
      </header>
      <div className="max-w-30rem mx-auto mb-8 flex flex-column gap-3">
    {/* Search Input */}
    <div className="relative">
        <input 
            type="text" 
            placeholder="Search dinosaurs (e.g. Rex)..." 
            className="w-full p-3 pl-5 border-round-xl border-none shadow-4 text-blue-900 focus:outline-none"
            onChange={(e) => setSearchTerm(e.target.value)}
        />
        <i className="pi pi-search absolute left-0 ml-3 top-50 translate-y-n50 text-blue-400" />
    </div>

    {/* Filter Buttons */}
    <div className="flex justify-content-center gap-2">
        {['All', 'Carnivore', 'Herbivore'].map(diet => (
            <button 
                key={diet}
                onClick={() => setSelectedDiet(diet === 'All' ? null : diet)}
                className={`px-4 py-2 border-round-lg border-none cursor-pointer transition-all ${
                    (selectedDiet === diet || (diet === 'All' && !selectedDiet))
                    ? 'bg-white text-blue-900 font-bold shadow-4'
                    : 'bg-blue-800 text-blue-100 hover:bg-blue-700'
                }`}
            >
                {diet}
            </button>
        ))}
    </div>
</div>
      <div className="flex flex-wrap justify-content-center gap-5">
       {filteredDinos.map(dino => (
        <DinoCard key={dino.id} dino={dino} />
    ))}
    
    {filteredDinos.length === 0 && (
        <div className="text-white text-center mt-5">
            <p className="text-xl">No prehistoric giants found matching that criteria...</p>
        </div>
    )}
      </div>
    </div>
  );
}

export default App;