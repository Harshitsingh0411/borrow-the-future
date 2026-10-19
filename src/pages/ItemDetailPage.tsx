import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { BookingPanel } from '../components/marketplace/BookingPanel';
import { ItemCard } from '../components/marketplace/ItemCard';
import { Button } from '../components/common/Button';
import { 
  ShieldCheck, 
  MapPin, 
  Star, 
  Calendar, 
  AlertCircle, 
  Check, 
  ArrowLeft, 
  Share2, 
  Heart,
  Clock,
  Sparkles,
  Info
} from 'lucide-react';

interface ItemDetailPageProps {
  itemId: string;
}

export const ItemDetailPage: React.FC<ItemDetailPageProps> = ({ itemId }) => {
  const { items, navigate, isFavorite, toggleFavorite, showToast } = useApp();
  const item = items.find((i) => i.id === itemId) || items[0];

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const favorited = isFavorite(item.id);

  const relatedItems = items
    .filter((i) => i.id !== item.id && (i.category === item.category || i.featured))
    .slice(0, 3);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast('Link copied to clipboard!');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      
      {/* Back button & Action row */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('/explore')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-stone-950 cursor-pointer transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to all items</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={handleShare}
            className="p-2 text-stone-600 hover:text-stone-900 hover:bg-stone-100 rounded-lg transition-colors cursor-pointer"
            title="Share listing"
          >
            <Share2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => toggleFavorite(item.id)}
            className={`p-2 rounded-lg transition-colors cursor-pointer ${
              favorited ? 'text-rose-600 bg-rose-50' : 'text-stone-600 hover:bg-stone-100'
            }`}
            title="Save to favorites"
          >
            <Heart className={`w-4 h-4 ${favorited ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>

      {/* Main Grid: Left Gallery + Details, Right Contiguous Purchase Module */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Column (8 cols) */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* 1. Image Gallery */}
          <div className="space-y-3">
            <div className="w-full aspect-[4/3] bg-stone-100 rounded-2xl overflow-hidden border border-stone-200">
              <img
                src={item.images[selectedImageIndex] || item.images[0]}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            {item.images.length > 1 && (
              <div className="flex gap-2.5 overflow-x-auto pb-1">
                {item.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImageIndex(idx)}
                    className={`w-20 aspect-[4/3] rounded-lg overflow-hidden border-2 transition-all cursor-pointer shrink-0 ${
                      selectedImageIndex === idx ? 'border-[#143628] scale-98' : 'border-stone-200 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* 2. Header and Title */}
          <div className="space-y-3 pb-6 border-b border-stone-200">
            {/* Unboxed Metadata: Category · Neighborhood · Distance */}
            <div className="flex items-center gap-2 text-xs text-stone-500">
              <span className="font-semibold text-stone-800">{item.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{item.location.neighborhood}, {item.location.city}</span>
              {item.location.distanceMiles && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{item.location.distanceMiles} miles away</span>
                </>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight leading-snug">
              {item.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-xs text-stone-600 pt-1">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span className="font-bold text-stone-900">{item.owner.rating}</span>
                <span className="text-stone-500">({item.owner.reviewsCount} owner reviews)</span>
              </div>
              <span aria-hidden="true" className="text-stone-300">·</span>
              <span>Condition: <strong className="text-stone-900">{item.condition}</strong></span>
              <span aria-hidden="true" className="text-stone-300">·</span>
              <span>Min rental: <strong className="text-stone-900">{item.minDays} {item.minDays === 1 ? 'day' : 'days'}</strong></span>
            </div>
          </div>

          {/* 3. Owner Profile Card */}
          <div className="bg-white border border-stone-200 rounded-xl p-5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <img
                src={item.owner.avatar}
                alt={item.owner.name}
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-full object-cover border border-stone-200"
              />
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold text-stone-900">{item.owner.name}</h3>
                  {item.owner.isVerified && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-800 bg-[#E8EFE9] px-2 py-0.5 rounded">
                      <ShieldCheck className="w-3 h-3" />
                      <span>ID Verified</span>
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 text-xs text-stone-500 mt-0.5">
                  <span>Joined {item.owner.memberSince}</span>
                  <span aria-hidden="true">·</span>
                  <span>Replies {item.owner.responseTime}</span>
                </div>
              </div>
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() => showToast(`Direct chat with ${item.owner.name} opens upon demo reservation request.`)}
            >
              Contact Owner
            </Button>
          </div>

          {/* 4. Description */}
          <div className="space-y-3">
            <h2 className="text-base font-bold text-stone-900">About this item</h2>
            <p className="text-sm text-stone-600 leading-relaxed whitespace-pre-line">
              {item.description}
            </p>
          </div>

          {/* 5. Included Accessories */}
          {item.includedAccessories && item.includedAccessories.length > 0 && (
            <div className="space-y-3 pt-4 border-t border-stone-200">
              <h2 className="text-base font-bold text-stone-900">What's included in this kit</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-stone-700">
                {item.includedAccessories.map((acc, i) => (
                  <div key={i} className="flex items-center gap-2 p-2 bg-stone-50 rounded-lg border border-stone-200/80">
                    <Check className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>{acc}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 6. Technical Specifications */}
          {item.specs && Object.keys(item.specs).length > 0 && (
            <div className="space-y-3 pt-4 border-t border-stone-200">
              <h2 className="text-base font-bold text-stone-900">Specifications</h2>
              <div className="grid grid-cols-2 gap-3 text-xs">
                {Object.entries(item.specs).map(([key, val]) => (
                  <div key={key} className="p-3 bg-white border border-stone-200 rounded-lg">
                    <span className="text-stone-500 block text-[11px] uppercase tracking-wider">{key}</span>
                    <span className="font-semibold text-stone-800 mt-0.5 block">{val}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 7. Borrowing Terms & House Rules */}
          <div className="space-y-3 pt-4 border-t border-stone-200">
            <h2 className="text-base font-bold text-stone-900">Owner rules & conditions</h2>
            <ul className="space-y-2 text-xs text-stone-600">
              {item.rules.map((rule, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-stone-400 mt-0.5 font-bold">·</span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 8. Pickup Area & Safety Guidance */}
          <div className="space-y-3 pt-4 border-t border-stone-200">
            <h2 className="text-base font-bold text-stone-900">Pickup area & safety guidelines</h2>
            
            <div className="p-4 bg-stone-50 rounded-xl border border-stone-200 space-y-3 text-xs text-stone-600">
              <div className="flex items-center gap-2 text-stone-800 font-semibold">
                <MapPin className="w-4 h-4 text-[#143628]" />
                <span>Indicative Area: {item.location.neighborhood}, {item.location.city}</span>
              </div>
              <p className="text-stone-500 leading-relaxed">
                Exact meeting address is shared automatically in your dashboard as soon as the owner approves your reservation request.
              </p>
              
              <div className="pt-2 border-t border-stone-200/80 flex items-start gap-2 text-stone-700">
                <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <p>
                  <strong>Community Protection:</strong> This item is eligible for the $2,500 Borrow the Future guarantee. Pre-trip photos and condition sign-off are completed directly on your mobile device at handover.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: Sticky Booking Purchase Module (5 cols) */}
        <div className="lg:col-span-5">
          <BookingPanel item={item} />
        </div>

      </div>

      {/* Related Items Section */}
      {relatedItems.length > 0 && (
        <section className="pt-12 border-t border-stone-200 space-y-6">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-xl font-bold text-stone-900">Similar items in your community</h2>
              <p className="text-xs text-stone-500 mt-0.5">Explore alternatives for upcoming dates.</p>
            </div>
            <button
              onClick={() => navigate('/explore')}
              className="text-xs font-semibold text-[#143628] hover:underline cursor-pointer"
            >
              Browse all listings →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedItems.map((rel) => (
              <ItemCard key={rel.id} item={rel} />
            ))}
          </div>
        </section>
      )}

    </div>
  );
};
