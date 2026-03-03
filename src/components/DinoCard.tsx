import React, { useState } from 'react';
import type { Dinosaur } from '../types/Dinosaur';
import { Flame, Leaf, Ruler, Clock } from 'lucide-react';

interface DinoCardProps {
  dino: Dinosaur;
}

export const DinoCard: React.FC<DinoCardProps> = ({ dino }) => {
  const isCarnivore = dino.diet === 'Carnivore';
  const [imageError, setImageError] = useState(false);

  return (
    <div className="w-full max-w-xs bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col h-full">
      {/* Image Container */}
      <div className="relative h-56 bg-gradient-to-br from-slate-200 to-slate-300 overflow-hidden group">
        <img
          src={imageError ? 'https://images.unsplash.com/photo-1606856110002-d0991ce78249?w=600&h=400&fit=crop&q=80' : dino.image}
          alt={dino.name}
          onError={() => setImageError(true)}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        {/* Period Badge */}
        <div className="absolute top-3 right-3 bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
          <Clock size={12} />
          {dino.period}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-grow">
        {/* Title */}
        <h3 className="text-lg font-bold text-slate-900 mb-3 leading-tight">{dino.name}</h3>

        {/* Stats */}
        <div className="space-y-2 mb-4">
          {/* Diet */}
          <div className="flex items-center gap-2 text-sm text-slate-700">
            {isCarnivore ? (
              <Flame size={16} className="text-red-600 flex-shrink-0" />
            ) : (
              <Leaf size={16} className="text-green-600 flex-shrink-0" />
            )}
            <span className="font-medium">{dino.diet}</span>
          </div>

          {/* Length */}
          <div className="flex items-center gap-2 text-sm text-slate-700">
            <Ruler size={16} className="text-blue-600 flex-shrink-0" />
            <span className="font-medium">{dino.length}</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-slate-600 line-clamp-2 mb-4 flex-grow">
          {dino.description}
        </p>

        {/* Action Button */}
        <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-200 active:scale-95">
          Explore
        </button>
      </div>
    </div>
  );
};