import React, { useState } from 'react';
import { FilterSystem } from './components/FilterSystem';
import { CategorySidebar } from './components/CategorySidebar';
import { ProductGrid } from './components/ProductGrid';
import { SearchBar } from './components/SearchBar';
export function App() {
  const [activeFilters, setActiveFilters] = useState<Record<string, string[]>>({});
  const [searchQuery, setSearchQuery] = useState<string>('');
  const handleFilterChange = (category: string, value: string, isActive: boolean) => {
    setActiveFilters(prev => {
      const currentFilters = prev[category] || [];
      if (isActive) {
        return {
          ...prev,
          [category]: [...currentFilters, value]
        };
      } else {
        return {
          ...prev,
          [category]: currentFilters.filter(item => item !== value)
        };
      }
    });
  };
  const clearFilter = (category: string, value?: string) => {
    setActiveFilters(prev => {
      if (value) {
        return {
          ...prev,
          [category]: prev[category].filter(item => item !== value)
        };
      }
      const newFilters = {
        ...prev
      };
      delete newFilters[category];
      return newFilters;
    });
  };
  const clearAllFilters = () => {
    setActiveFilters({});
    setSearchQuery('');
  };
  return <div className="min-h-screen bg-white">
      <header className="border-b border-gray-200 py-4 px-6 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl font-bold text-gray-900">Seashels</h1>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <SearchBar query={searchQuery} setQuery={setSearchQuery} activeFilters={activeFilters} clearFilter={clearFilter} />
        <div className="mt-8 grid grid-cols-1 gap-x-10 gap-y-10 lg:grid-cols-4">
          <CategorySidebar />
          <div className="lg:col-span-3">
            <FilterSystem activeFilters={activeFilters} onFilterChange={handleFilterChange} clearAllFilters={clearAllFilters} />
            <ProductGrid activeFilters={activeFilters} searchQuery={searchQuery} />
          </div>
        </div>
      </main>
    </div>;
}