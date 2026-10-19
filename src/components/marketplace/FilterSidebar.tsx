import React from 'react';
import { ItemCategory, ItemCondition, ItemFilterOptions } from '../../types';
import { CATEGORIES } from '../../data/mockData';
import { RotateCcw, SlidersHorizontal } from 'lucide-react';
import { Button } from '../common/Button';

interface FilterSidebarProps {
  filters: ItemFilterOptions;
  onChange: (newFilters: ItemFilterOptions) => void;
  onReset: () => void;
  totalResults: number;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  filters,
  onChange,
  onReset,
  totalResults,
}) => {
  return (
    <aside className="w-full bg-white border border-stone-200 rounded-xl p-5 space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-stone-100">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-[#143628]" />
          <h3 className="text-sm font-semibold text-stone-900">Filters</h3>
        </div>
        <button
          onClick={onReset}
          className="text-xs text-stone-500 hover:text-stone-900 flex items-center gap-1 cursor-pointer transition-colors"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset</span>
        </button>
      </div>

      {/* Category selection */}
      <div className="space-y-2">
        <label className="text-xs font-semibold text-stone-700 uppercase tracking-wider block">
          Category
        </label>
        <div className="space-y-1">
          <button
            onClick={() => onChange({ ...filters, category: 'all' })}
            className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer flex items-center justify-between ${
              filters.category === 'all'
                ? 'bg-[#143628] text-white'
                : 'text-stone-600 hover:bg-stone-50'
            }`}
          >
            <span>All Categories</span>
          </button>
          {CATEGORIES.map((cat) => {
            const isSelected = filters.category === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => onChange({ ...filters, category: cat.id })}
                className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer flex items-center justify-between ${
                  isSelected
                    ? 'bg-[#143628] text-white'
                    : 'text-stone-600 hover:bg-stone-50'
                }`}
              >
                <span>{cat.name}</span>
                <span className={`text-[11px] tabular-nums ${isSelected ? 'text-emerald-200' : 'text-stone-400'}`}>
                  {cat.itemCount}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Max Daily Price Slider */}
      <div className="space-y-2 pt-2 border-t border-stone-100">
        <div className="flex items-center justify-between">
          <label className="text-xs font-semibold text-stone-700 uppercase tracking-wider">
            Max Daily Rate
          </label>
          <span className="text-xs font-semibold text-stone-900 tabular-nums">
            ${filters.maxPrice}/day
          </span>
        </div>
        <input
          type="range"
          min={15}
          max={100}
          step={5}
          value={filters.maxPrice}
          onChange={(e) => onChange({ ...filters, maxPrice: Number(e.target.value) })}
          className="w-full accent-[#143628] cursor-pointer"
        />
        <div className="flex justify-between text-[11px] text-stone-400 tabular-nums">
          <span>$15</span>
          <span>$50</span>
          <span>$100+</span>
        </div>
      </div>

      {/* Condition Filter */}
      <div className="space-y-2 pt-2 border-t border-stone-100">
        <label className="text-xs font-semibold text-stone-700 uppercase tracking-wider block">
          Condition
        </label>
        <select
          value={filters.condition}
          onChange={(e) => onChange({ ...filters, condition: e.target.value as any })}
          className="w-full px-3 py-1.5 text-xs bg-white border border-stone-200 rounded-lg text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#143628] cursor-pointer"
        >
          <option value="all">Any Condition</option>
          <option value="Like New">Like New</option>
          <option value="Excellent">Excellent</option>
          <option value="Good">Good</option>
        </select>
      </div>

      {/* Availability Filter */}
      <div className="pt-2 border-t border-stone-100">
        <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-stone-700">
          <input
            type="checkbox"
            checked={filters.availability === 'available_only'}
            onChange={(e) =>
              onChange({
                ...filters,
                availability: e.target.checked ? 'available_only' : 'all',
              })
            }
            className="rounded border-stone-300 text-[#143628] focus:ring-[#143628]"
          />
          <span>Only show available items</span>
        </label>
      </div>

      {/* Active Count Result */}
      <div className="pt-4 border-t border-stone-100">
        <p className="text-xs text-stone-500 text-center">
          Showing <strong className="text-stone-900 tabular-nums">{totalResults}</strong> listings
        </p>
      </div>
    </aside>
  );
};
