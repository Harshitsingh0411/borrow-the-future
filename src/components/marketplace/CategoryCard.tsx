import React from 'react';
import { CategoryInfo } from '../../types';
import { useApp } from '../../context/AppContext';
import { Camera, Compass, Wrench, Tv, Bike, PartyPopper } from 'lucide-react';

interface CategoryCardProps {
  category: CategoryInfo;
}

const iconMap: Record<string, React.ReactNode> = {
  Camera: <Camera className="w-5 h-5" />,
  Compass: <Compass className="w-5 h-5" />,
  Wrench: <Wrench className="w-5 h-5" />,
  Tv: <Tv className="w-5 h-5" />,
  Bike: <Bike className="w-5 h-5" />,
  PartyPopper: <PartyPopper className="w-5 h-5" />,
};

export const CategoryCard: React.FC<CategoryCardProps> = ({ category }) => {
  const { navigate } = useApp();

  const handleClick = () => {
    navigate(`/explore?category=${category.id}`);
  };

  return (
    <button
      onClick={handleClick}
      className="group flex flex-col items-start p-5 bg-white border border-stone-200/90 rounded-xl hover:border-stone-300 hover:shadow-sm transition-all duration-150 text-left cursor-pointer w-full"
    >
      <div className="w-10 h-10 rounded-lg bg-[#E8EFE9] text-[#143628] flex items-center justify-center mb-3.5 group-hover:scale-105 transition-transform">
        {iconMap[category.icon] || <Wrench className="w-5 h-5" />}
      </div>
      
      <h3 className="text-sm font-semibold text-stone-900 group-hover:text-[#143628] transition-colors mb-1">
        {category.name}
      </h3>
      
      <p className="text-xs text-stone-500 line-clamp-2 leading-relaxed mb-3">
        {category.description}
      </p>

      {/* Unboxed Metadata: Item Count & Top Item */}
      <div className="mt-auto pt-2 border-t border-stone-100 w-full flex items-center justify-between text-xs text-stone-500">
        <span className="tabular-nums font-medium text-stone-700">{category.itemCount} items</span>
        <span className="text-[11px] text-stone-400 truncate max-w-[120px]">{category.popularItem}</span>
      </div>
    </button>
  );
};
