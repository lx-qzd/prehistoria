import type { Dinosaur } from './types/Dinosaur';
import { DinoCard } from './components/DinoCard';
import { Search, Zap } from 'lucide-react';
import { useState, useEffect } from 'react';

function App() {
  const [dinos, setDinos] = useState<Dinosaur[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDiet, setSelectedDiet] = useState<string | null>(null);

  useEffect(() => {
    const fetchDinos = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://dinosaur-facts-api.shultzlab.com/dinosaurs?limit=20');
        if (!response.ok) throw new Error('Failed to fetch dinosaurs');
        
        const data = await response.json();
        const dinosaurImages = [
          'https://images.unsplash.com/photo-1534081333198-2d4d1f1243ab?w=600&h=400&fit=crop&q=80',
          'https://images.unsplash.com/photo-1606856110002-d0991ce78249?w=600&h=400&fit=crop&q=80',
          'https://images.unsplash.com/photo-1578926314433-62d8a9d26bda?w=600&h=400&fit=crop&q=80',
          'https://images.unsplash.com/photo-1618331379026-2b1cd86e5f0e?w=600&h=400&fit=crop&q=80',
          'https://images.unsplash.com/photo-1595433707802-6b2626ef1c91?w=600&h=400&fit=crop&q=80',
        ];
        
        const formattedData = data.map((item: any, index: number) => ({
          id: index,
          name: item.Name || 'Unknown Dinosaur',
          description: item.Description || "A mysterious creature from the past.",
          diet: item.diet || (index % 2 === 0 ? 'Herbivore' : 'Carnivore'),
          period: item.period || 'Jurassic',
          length: item.length || 'Unknown length',
          image: dinosaurImages[index % dinosaurImages.length]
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

  const filteredDinos = dinos.filter(dino => {
    const matchesSearch = dino.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDiet = selectedDiet ? dino.diet === selectedDiet : true;
    return matchesSearch && matchesDiet;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-lg flex items-center justify-center">
              <Zap className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Prehistoria</h1>
              <p className="text-sm text-slate-600">Discover the titans of ancient Earth</p>
            </div>
          </div>

          {/* Search & Filter Bar */}
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input
                type="text"
                placeholder="Search dinosaurs by name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-slate-100 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-slate-900 placeholder-slate-500"
              />
            </div>

            {/* Diet Filter */}
            <div className="flex flex-wrap gap-2">
              {['All', 'Herbivore', 'Carnivore'].map(diet => (
                <button
                  key={diet}
                  onClick={() => setSelectedDiet(diet === 'All' ? null : diet)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                    (selectedDiet === diet || (diet === 'All' && !selectedDiet))
                      ? 'bg-blue-600 text-white shadow-lg'
                      : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                  }`}
                >
                  {diet}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-12 w-full">
        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="animate-spin text-5xl mb-4">🦕</div>
            <p className="text-slate-600 text-lg font-medium">Excavating fossils...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-lg mb-8">
            <p className="text-red-800 font-semibold">Something went wrong</p>
            <p className="text-red-700 text-sm">{error}</p>
          </div>
        )}

        {/* Results Info */}
        {!loading && filteredDinos.length > 0 && (
          <div className="mb-8 text-slate-600">
            <p className="font-medium">Found {filteredDinos.length} dinosaur{filteredDinos.length !== 1 ? 's' : ''}</p>
          </div>
        )}

        {/* Cards Grid */}
        {!loading && filteredDinos.length > 0 && (
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 justify-items-center">
            {filteredDinos.map(dino => (
              <DinoCard key={dino.id} dino={dino} />
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && filteredDinos.length === 0 && (
          <div className="text-center py-20">
            <p className="text-2xl text-slate-400 mb-2">🦖</p>
            <p className="text-slate-600 text-lg font-medium">No dinosaurs found</p>
            <p className="text-slate-500 text-sm mt-1">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;