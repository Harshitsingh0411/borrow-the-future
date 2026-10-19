import React, { useState } from 'react';
import { Search, MapPin, Layers, ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../../data/mockData';
import { ItemCategory } from '../../types';
import { useApp } from '../../context/AppContext';

interface SearchBarProps {
  initialQuery?: string;
  initialCategory?: string;
  initialLocation?: string;
  onSearch?: (query: string, category: string, location: string) => void;
  className?: string;
  isCompact?: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  initialQuery = '',
  initialCategory = 'all',
  initialLocation = 'San Francisco, CA',
  onSearch,
  className = '',
  isCompact = false,
}) => {
  const { navigate } = useApp();
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [location, setLocation] = useState(initialLocation);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(query, category, location);
    } else {
      const params = new URLSearchParams();
      if (query.trim()) params.set('q', query.trim());
      if (category && category !== 'all') params.set('category', category);
      if (location.trim()) params.set('loc', location.trim());
      navigate(`/explore?${params.toString()}`);
    }
  };

  if (isCompact) {
    return (
      <form
        onSubmit={handleSubmit}
        className={`flex items-center gap-2 bg-white border border-stone-200 rounded-lg p-1.5 focus-within:border-stone-400 focus-within:ring-2 focus-within:ring-[#143628]/10 transition-all ${className}`}
      >
        <Search className="w-4 h-4 text-stone-400 ml-2 shrink-0" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search items (e.g. camera, projector, drill)..."
          className="w-full text-xs text-stone-900 bg-transparent focus:outline-none placeholder:text-stone-400"
        />
        <button
          type="submit"
          className="px-3 py-1 bg-[#143628] hover:bg-[#0f291e] text-white text-xs font-medium rounded-md shrink-0 transition-colors cursor-pointer"
        >
          Search
        </button>
      </form>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`bg-white rounded-2xl shadow-lg border border-stone-200/80 p-2 sm:p-2.5 transition-all ${className}`}
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-0 items-center">
        
        {/* Input 1: Item Query */}
        <div className="md:col-span-5 flex items-center px-3.5 py-2.5 md:border-r md:border-stone-200">
          <Search className="w-5 h-5 text-stone-400 mr-3 shrink-0" />
          <div className="flex-1 min-w-0">
            <label className="block text-[11px] font-semibold text-stone-700 uppercase tracking-wider">
              What do you need?
            </label>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cameras, camping gear, tools..."
              className="w-full text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none bg-transparent"
            />
          </div>
        </div>

        {/* Input 2: Category Selector */}
        <div className="md:col-span-3 flex items-center px-3.5 py-2.5 md:border-r md:border-stone-200">
          <Layers className="w-5 h-5 text-stone-400 mr-3 shrink-0" />
          <div className="flex-1 min-w-0">
            <label className="block text-[11px] font-semibold text-stone-700 uppercase tracking-wider">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full text-sm text-stone-900 bg-transparent focus:outline-none cursor-pointer pr-4 truncate"
            >
              <option value="all">All Categories</option>
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Input 3: Location */}
        <div className="md:col-span-4 flex items-center justify-between px-3.5 py-2">
          <div className="flex items-center min-w-0 mr-2">
            <MapPin className="w-5 h-5 text-stone-400 mr-3 shrink-0" />
            <div className="flex-1 min-w-0">
              <label className="block text-[11px] font-semibold text-stone-700 uppercase tracking-wider">
                Neighborhood
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="City or neighborhood"
                className="w-full text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none bg-transparent truncate"
              />
            </div>
          </div>

          {/* Primary Action Button */}
          <button
            type="submit"
            className="flex items-center justify-center gap-2 px-5 py-3 bg-[#143628] hover:bg-[#0f291e] active:bg-[#0a1c14] text-white text-sm font-semibold rounded-xl shadow-xs transition-colors shrink-0 cursor-pointer"
          >
            <span>Search</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </form>
  );
};
