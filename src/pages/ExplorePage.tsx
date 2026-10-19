import React, { useState, useMemo, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { ItemGrid } from '../components/marketplace/ItemGrid';
import { FilterSidebar } from '../components/marketplace/FilterSidebar';
import { ItemCategory, ItemFilterOptions, ItemCondition } from '../types';
import { Search, SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import { Button } from '../components/common/Button';

export const ExplorePage: React.FC = () => {
  const { items } = useApp();

  // Parse URL query params if present
  const getInitialFilters = (): ItemFilterOptions => {
    if (typeof window === 'undefined') {
      return {
        searchQuery: '',
        category: 'all',
        maxPrice: 80,
        condition: 'all',
        availability: 'all',
        sortBy: 'recommended',
      };
    }
    const params = new URLSearchParams(window.location.search);
    return {
      searchQuery: params.get('q') || '',
      category: (params.get('category') as ItemCategory) || 'all',
      maxPrice: params.get('maxPrice') ? Number(params.get('maxPrice')) : 80,
      condition: (params.get('condition') as ItemCondition) || 'all',
      availability: (params.get('avail') as any) || 'all',
      sortBy: (params.get('sort') as any) || 'recommended',
    };
  };

  const [filters, setFilters] = useState<ItemFilterOptions>(getInitialFilters);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Sync state if URL changes
  useEffect(() => {
    const handleUrlChange = () => {
      setFilters(getInitialFilters());
    };
    window.addEventListener('popstate', handleUrlChange);
    return () => window.removeEventListener('popstate', handleUrlChange);
  }, []);

  const handleResetFilters = () => {
    setFilters({
      searchQuery: '',
      category: 'all',
      maxPrice: 80,
      condition: 'all',
      availability: 'all',
      sortBy: 'recommended',
    });
  };

  const filteredItems = useMemo(() => {
    return items
      .filter((item) => {
        // Query search
        if (filters.searchQuery.trim()) {
          const q = filters.searchQuery.toLowerCase();
          const matchTitle = item.title.toLowerCase().includes(q);
          const matchDesc = item.description.toLowerCase().includes(q);
          const matchCat = item.categoryLabel.toLowerCase().includes(q);
          const matchLoc = item.location.neighborhood.toLowerCase().includes(q);
          if (!matchTitle && !matchDesc && !matchCat && !matchLoc) return false;
        }

        // Category
        if (filters.category !== 'all' && item.category !== filters.category) {
          return false;
        }

        // Max price
        if (item.dailyPrice > filters.maxPrice) {
          return false;
        }

        // Condition
        if (filters.condition !== 'all' && item.condition !== filters.condition) {
          return false;
        }

        // Availability
        if (filters.availability === 'available_only' && item.status !== 'Available') {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (filters.sortBy === 'price_low') return a.dailyPrice - b.dailyPrice;
        if (filters.sortBy === 'price_high') return b.dailyPrice - a.dailyPrice;
        if (filters.sortBy === 'rating') return b.owner.rating - a.owner.rating;
        if (filters.sortBy === 'newest') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        // default: recommended
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      });
  }, [items, filters]);

  const categoryPresets: { id: ItemCategory | 'all'; label: string }[] = [
    { id: 'all', label: 'All Gear' },
    { id: 'electronics', label: 'Cameras & Tech' },
    { id: 'outdoor', label: 'Camp & Outdoor' },
    { id: 'tools', label: 'Tools & Workshop' },
    { id: 'audio', label: 'Audio & Cinema' },
    { id: 'sports', label: 'Sports & Mobility' },
    { id: 'events', label: 'Events & Hosting' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-stone-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-stone-900">
            Browse All Items
          </h1>
          <p className="text-sm text-stone-500 mt-1">
            Discover peer-owned items ready for pickup across San Francisco and surrounding neighborhoods.
          </p>
        </div>

        {/* Sort & Mobile filter trigger */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
            className="md:hidden flex items-center gap-2 px-3 py-2 bg-white border border-stone-200 rounded-lg text-xs font-medium text-stone-700 cursor-pointer"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Filters</span>
          </button>

          <div className="flex items-center gap-2 bg-white border border-stone-200 rounded-lg px-3 py-1.5 text-xs text-stone-700">
            <ArrowUpDown className="w-3.5 h-3.5 text-stone-400" />
            <span className="font-semibold text-stone-500">Sort:</span>
            <select
              value={filters.sortBy}
              onChange={(e) => setFilters({ ...filters, sortBy: e.target.value as any })}
              className="bg-transparent focus:outline-none cursor-pointer font-medium text-stone-900"
            >
              <option value="recommended">Recommended</option>
              <option value="price_low">Price: Low to High</option>
              <option value="price_high">Price: High to Low</option>
              <option value="rating">Top Rated Owner</option>
              <option value="newest">Recently Listed</option>
            </select>
          </div>
        </div>
      </div>

      {/* Quick Category Segmented Buttons */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {categoryPresets.map((preset) => {
          const isSelected = filters.category === preset.id;
          return (
            <button
              key={preset.id}
              onClick={() => setFilters({ ...filters, category: preset.id })}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
                isSelected
                  ? 'bg-[#143628] text-white shadow-xs font-semibold'
                  : 'bg-white border border-stone-200 text-stone-600 hover:text-stone-900 hover:border-stone-300'
              }`}
            >
              {preset.label}
            </button>
          );
        })}
      </div>

      {/* Main Grid & Sidebar Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* Desktop Sidebar */}
        <div className="hidden md:block md:col-span-4 lg:col-span-3">
          <FilterSidebar
            filters={filters}
            onChange={setFilters}
            onReset={handleResetFilters}
            totalResults={filteredItems.length}
          />
        </div>

        {/* Mobile Filter Collapsible */}
        {mobileFilterOpen && (
          <div className="md:hidden col-span-1">
            <FilterSidebar
              filters={filters}
              onChange={setFilters}
              onReset={handleResetFilters}
              totalResults={filteredItems.length}
            />
          </div>
        )}

        {/* Items Grid */}
        <div className="md:col-span-8 lg:col-span-9 space-y-4">
          {/* Quick search input */}
          <div className="relative">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={filters.searchQuery}
              onChange={(e) => setFilters({ ...filters, searchQuery: e.target.value })}
              placeholder="Search by keywords, model name, or neighborhood..."
              className="w-full pl-10 pr-4 py-2 text-sm bg-white border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#143628]/20 focus:border-[#143628] transition-all"
            />
          </div>

          <ItemGrid items={filteredItems} onResetFilters={handleResetFilters} />
        </div>

      </div>

    </div>
  );
};
