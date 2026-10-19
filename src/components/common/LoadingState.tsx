import React from 'react';

export const LoadingState: React.FC<{ count?: number }> = ({ count = 6 }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="bg-white border border-stone-200 rounded-xl overflow-hidden p-4">
          <div className="w-full aspect-[4/3] bg-stone-200 rounded-lg mb-4" />
          <div className="h-4 bg-stone-200 rounded w-1/3 mb-2" />
          <div className="h-5 bg-stone-200 rounded w-3/4 mb-3" />
          <div className="flex items-center justify-between pt-2 border-t border-stone-100">
            <div className="h-5 bg-stone-200 rounded w-20" />
            <div className="h-4 bg-stone-200 rounded w-16" />
          </div>
        </div>
      ))}
    </div>
  );
};
