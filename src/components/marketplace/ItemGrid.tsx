import React from 'react';
import { Item } from '../../types';
import { ItemCard } from './ItemCard';
import { EmptyState } from '../common/EmptyState';
import { Search } from 'lucide-react';

interface ItemGridProps {
  items: Item[];
  onResetFilters?: () => void;
  className?: string;
}

export const ItemGrid: React.FC<ItemGridProps> = ({
  items,
  onResetFilters,
  className = '',
}) => {
  if (items.length === 0) {
    return (
      <EmptyState
        icon={<Search className="w-6 h-6" />}
        title="No items found"
        description="We couldn't find any items matching your active search and filter criteria. Try expanding your price range or exploring all categories."
        actionLabel={onResetFilters ? 'Clear all filters' : undefined}
        onAction={onResetFilters}
      />
    );
  }

  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 ${className}`}>
      {items.map((item) => (
        <ItemCard key={item.id} item={item} />
      ))}
    </div>
  );
};
