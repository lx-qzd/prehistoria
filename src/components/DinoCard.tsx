import React from 'react';
import type { Dinosaur } from '../types/Dinosaur';
import { Info, Ruler, Leaf, Skull } from 'lucide-react';

interface DinoCardProps {
    dino: Dinosaur;
}

export const DinoCard: React.FC<DinoCardProps> = ({ dino }) => {
    // Determine icon based on diet
    const DietIcon = dino.diet === 'Carnivore' ? Skull : Leaf;

    return (
        <div className="bg-white border-round-xl shadow-4 overflow-hidden transition-all transition-duration-300 hover:shadow-8" style={{ width: '300px' }}>
            {/* Image Section */}
            <div className="relative h-12rem">
                <img src={dino.image} alt={dino.name} className="w-full h-full object-cover" />
                <div className="absolute top-0 right-0 m-2 bg-blue-900 text-white px-3 py-1 border-round-lg text-xs font-bold">
                    {dino.period}
                </div>
            </div>

            {/* Content Section */}
            <div className="p-4">
                <h2 className="text-2xl font-bold text-blue-900 m-0 mb-2">{dino.name}</h2>
                
                <div className="flex align-items-center gap-2 mb-3 text-600 text-sm">
                    <DietIcon size={16} className={dino.diet === 'Carnivore' ? 'text-red-500' : 'text-green-500'} />
                    <span>{dino.diet}</span>
                    <span className="mx-2">|</span>
                    <Ruler size={16} className="text-blue-500" />
                    <span>{dino.length}</span>
                </div>

                <p className="text-700 line-height-3 text-sm mb-4">
                    {dino.description.substring(0, 100)}...
                </p>

                <button className="w-full bg-blue-700 text-white border-none p-3 border-round-lg font-bold cursor-pointer hover:bg-blue-800 transition-colors flex align-items-center justify-content-center gap-2">
                    <Info size={18} />
                    View Details
                </button>
            </div>
        </div>
    );
};