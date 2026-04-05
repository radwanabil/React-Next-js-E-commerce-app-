'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

interface FilterBarProps {
  categories: Array<{ id: number; name: string }>;
  currentFilters: {
    title?: string;
    category?: string;
    priceMin?: number;
    priceMax?: number;
  };
}

export default function FilterBar({ categories, currentFilters }: FilterBarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [title, setTitle] = useState(currentFilters.title || '');
  const [selectedCategory, setSelectedCategory] = useState(currentFilters.category || '');
  const [priceMin, setPriceMin] = useState(currentFilters.priceMin?.toString() || '');
  const [priceMax, setPriceMax] = useState(currentFilters.priceMax?.toString() || '');

  const handleFilter = (e: React.FormEvent) => {
    e.preventDefault();

    const params = new URLSearchParams();
    if (title) params.set('title', title);
    if (selectedCategory) params.set('category', selectedCategory);
    if (priceMin) params.set('priceMin', priceMin);
    if (priceMax) params.set('priceMax', priceMax);

    // Preserve offset if it exists
    const currentOffset = searchParams.get('offset');
    if (currentOffset) params.set('offset', currentOffset);

    router.push(`/?${params.toString()}`);
  };

  const handleReset = () => {
    setTitle('');
    setSelectedCategory('');
    setPriceMin('');
    setPriceMax('');
    router.push('/');
  };

  return (
    <form onSubmit={handleFilter} className="bg-white p-6 md:p-8 rounded-2xl mb-8 shadow-xl border border-gray-100 sticky top-0 z-40">
      <h2 className="text-xl md:text-2xl font-bold mb-6 text-gray-800 flex items-center gap-2">
        <span className="text-2xl md:text-3xl">🔍</span> Advanced Filters
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
        {/* Title Filter */}
        <div>
          <label className="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider">Search Title</label>
          <input
            type="text"
            placeholder="Search by name..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all duration-200 hover:border-gray-300"
          />
        </div>

        {/* Category Filter */}
        <div>
          <label className="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider">Category</label>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all duration-200 hover:border-gray-300 cursor-pointer"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        {/* Price Min Filter */}
        <div>
          <label className="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider">Min Price ($)</label>
          <input
            type="number"
            placeholder="0"
            value={priceMin}
            onChange={(e) => setPriceMin(e.target.value)}
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all duration-200 hover:border-gray-300"
            min="0"
            step="10"
          />
        </div>

        {/* Price Max Filter */}
        <div>
          <label className="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider">Max Price ($)</label>
          <input
            type="number"
            placeholder="10000"
            value={priceMax}
            onChange={(e) => setPriceMax(e.target.value)}
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all duration-200 hover:border-gray-300"
            min="0"
            step="10"
          />
        </div>

        {/* Buttons */}
        <div className="flex gap-3 items-end">
          <button
            type="submit"
            className="flex-1 bg-indigo-600 text-white px-4 py-3 rounded-xl hover:bg-indigo-700 transition-all duration-200 font-semibold shadow-md transform hover:-translate-y-0.5"
          >
            Filter
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="flex-1 bg-white text-gray-700 border border-gray-200 px-4 py-3 rounded-xl hover:bg-gray-50 hover:text-gray-900 transition-all duration-200 font-semibold shadow-sm transform hover:-translate-y-0.5"
          >
            Reset
          </button>
        </div>
      </div>
    </form>
  );
}
