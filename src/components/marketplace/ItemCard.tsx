import React, { useState } from 'react';
import { Item } from '../../types';
import { useApp } from '../../context/AppContext';
import { PriceDisplay } from '../common/PriceDisplay';
import { Heart, Star, MapPin, Eye } from 'lucide-react';

interface ItemCardProps {
  item: Item;
  featured?: boolean;
}

export const ItemCard: React.FC<ItemCardProps> = ({ item, featured }) => {
  const { navigate, isFavorite, toggleFavorite } = useApp();
  const [imgError, setImgError] = useState(false);
  const favorited = isFavorite(item.id);

  const handleCardClick = () => {
    navigate(`/item/${item.id}`);
  };

  const handleHeartClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(item.id);
  };

  return (
    <div
      onClick={handleCardClick}
      className="group relative flex flex-col bg-white border border-stone-200/90 rounded-xl overflow-hidden hover:shadow-md hover:border-stone-300 transition-all duration-200 cursor-pointer"
    >
      {/* Image container */}
      <div className="relative w-full aspect-[4/3] bg-stone-100 overflow-hidden">
        {!imgError && item.images && item.images.length > 0 ? (
          <img
            src={item.images[0]}
            alt={item.title}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-103"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-stone-100 text-stone-400">
            <span className="text-xs uppercase font-medium tracking-wider">{item.categoryLabel}</span>
            <span className="text-sm font-semibold text-stone-700 text-center mt-1 line-clamp-2">{item.title}</span>
          </div>
        )}

        {/* Favorite button */}
        <button
          onClick={handleHeartClick}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all cursor-pointer ${
            favorited
              ? 'bg-white text-rose-600 shadow-xs'
              : 'bg-black/30 hover:bg-black/50 text-white'
          }`}
          aria-label={favorited ? 'Remove from favorites' : 'Save to favorites'}
        >
          <Heart className={`w-4 h-4 ${favorited ? 'fill-current' : ''}`} />
        </button>

        {/* Status text tag (single subtle text badge, no colored pill spam) */}
        {item.status !== 'Available' ? (
          <div className="absolute bottom-3 left-3 px-2 py-1 bg-stone-900/80 backdrop-blur-xs text-white text-xs font-medium rounded">
            {item.status}
          </div>
        ) : item.weeklyDiscountPct ? (
          <div className="absolute bottom-3 left-3 px-2 py-0.5 bg-stone-900/75 backdrop-blur-xs text-white text-xs font-medium rounded">
            {item.weeklyDiscountPct}% off 7+ days
          </div>
        ) : null}
      </div>

      {/* Card Details */}
      <div className="flex flex-col flex-1 p-4">
        {/* Unboxed Metadata: Category · Location · Distance */}
        <div className="flex items-center gap-1.5 text-xs text-stone-500 mb-1.5">
          <span className="font-medium text-stone-700">{item.categoryLabel}</span>
          <span aria-hidden="true" className="text-stone-300">·</span>
          <span>{item.location.neighborhood}</span>
          {item.location.distanceMiles && (
            <>
              <span aria-hidden="true" className="text-stone-300">·</span>
              <span>{item.location.distanceMiles} mi</span>
            </>
          )}
        </div>

        {/* Item Title */}
        <h3 className="text-sm font-semibold text-stone-900 group-hover:text-[#143628] transition-colors line-clamp-1 mb-2">
          {item.title}
        </h3>

        {/* Owner rating & item condition */}
        <div className="flex items-center justify-between text-xs text-stone-500 mb-3 pt-1 border-t border-stone-100">
          <div className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span className="font-semibold text-stone-800">{item.owner.rating}</span>
            <span className="text-stone-400">({item.owner.reviewsCount})</span>
          </div>
          <span className="text-stone-600">{item.condition}</span>
        </div>

        {/* Price & Action Row */}
        <div className="mt-auto flex items-center justify-between pt-2">
          <PriceDisplay amount={item.dailyPrice} period="day" size="md" />
          <span className="text-xs font-semibold text-[#143628] group-hover:underline flex items-center gap-1">
            View Details
          </span>
        </div>
      </div>
    </div>
  );
};
