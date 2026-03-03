import type { Dinosaur } from './types/Dinosaur';
import { DinoCard } from './components/DinoCard';
import { useState, useEffect } from 'react';
// Temporary Mock Data with high-quality images
const DINO_DATA: Dinosaur[] = [
    
];

function App() {

  const [dinos, setDinos] = useState<Dinosaur[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDinos = async () => {
        try {
            setLoading(true);
            // Using a public Dinosaur API or a Mock API for this example
            const response = await fetch('https://dinosaur-facts-api.shultzlab.com/dinosaurs');
            
            if (!response.ok) throw new Error('Failed to fetch the giants!');
            
            const data = await response.json();
            
            // Map the API data to our TypeScript interface
            const formattedData = data.slice(0, 12).map((item: any, index: number) => ({
                id: index,
                name: item.name,
                description: item.description || "A mysterious creature from the past.",
                diet: index % 2 === 0 ? 'Herbivore' : 'Carnivore', // Mocking diet if API lacks it
                period: 'Jurassic',
                length: 'Unknown',
                image: `https://images.unsplash.com/photo-1559181567-c3190ca9959b?sig=${index}` // Dynamic blue-ish images
            }));

            setDinos(formattedData);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    fetchDinos();
}, []);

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
{loading && (
    <div className="text-center text-white mt-8">
        <i className="pi pi-spin pi-spinner text-4xl mb-3"></i>
        <p className="text-xl animate-pulse">Unearthing fossils... please wait.</p>
    </div>
)}

{error && (
    <div className="bg-red-100 border-left-4 border-red-500 p-4 mx-auto max-w-20rem border-round">
        <p className="text-red-700 m-0">Error: {error}</p>
    </div>
)}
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