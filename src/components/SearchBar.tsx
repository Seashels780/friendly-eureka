import React, { useEffect, useState, useRef } from 'react';
import { SearchIcon, XIcon, TrendingUpIcon, ClockIcon, TagIcon, ArrowRightIcon, ShoppingBagIcon, FilterIcon, StarIcon } from 'lucide-react';
interface SearchBarProps {
  query: string;
  setQuery: (query: string) => void;
  activeFilters: Record<string, string[]>;
  clearFilter: (category: string, value?: string) => void;
}
// Mock search suggestions data
const popularSearches = ['Summer dresses', 'Floral midi dress', 'Linen tops', 'Beach accessories', 'Maxi dresses'];
const recentSearches = ['Green dress', 'Silk blouse', 'Sandals', 'Jewelry'];
const searchCategories = [{
  name: 'Dresses',
  count: 124
}, {
  name: 'Tops',
  count: 98
}, {
  name: 'Accessories',
  count: 76
}, {
  name: 'Shoes',
  count: 52
}];
// Smart search suggestions based on query
const getSmartSuggestions = (query: string) => {
  // Only return suggestions if query has at least 2 characters
  if (!query || query.length < 2) return null;
  const lowerQuery = query.toLowerCase();
  // Define suggestion categories based on query
  if (lowerQuery.includes('dress') || lowerQuery.includes('dresses')) {
    return {
      title: `"${query}" Araması için Öneriler`,
      styleFilters: [{
        label: 'Maxi',
        value: 'maxi'
      }, {
        label: 'Midi',
        value: 'midi'
      }, {
        label: 'Mini',
        value: 'mini'
      }, {
        label: 'Regular',
        value: 'regular-fit'
      }, {
        label: 'Standard',
        value: 'standard'
      }, {
        label: 'Long',
        value: 'long'
      }],
      relatedSearches: [{
        label: 'Dress',
        category: 'Kategori'
      }, {
        label: 'Evening Dress',
        category: 'Kategori'
      }, {
        label: "Women's Dress",
        category: 'Kategori'
      }, {
        label: 'Kids Dress',
        category: 'Kategori'
      }, {
        label: 'Summer Dress',
        category: 'Kategori'
      }, {
        label: 'White Dress',
        category: 'Kategori'
      }, {
        label: 'Beach Dress',
        category: 'Kategori'
      }, {
        label: "Women's Evening Dress",
        category: 'Kategori'
      }],
      featuredProducts: [{
        id: '1',
        name: 'Floral Green Midi Dress',
        image: 'https://images.unsplash.com/photo-1612336307429-8a898d10e223?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        price: 89.99,
        discountPrice: 71.99,
        store: 'Seashels',
        isHot: true
      }, {
        id: '2',
        name: 'Silk Wrap Maxi Dress',
        image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
        price: 149.99,
        store: 'Luxury Line',
        rating: 4.8
      }, {
        id: '3',
        name: 'Linen Summer Dress',
        image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
        price: 79.99,
        discountPrice: 67.99,
        store: 'Sand Dunes',
        rating: 4.6
      }]
    };
  } else if (lowerQuery.includes('top') || lowerQuery.includes('blouse')) {
    return {
      title: `"${query}" Araması için Öneriler`,
      styleFilters: [{
        label: 'Casual',
        value: 'casual'
      }, {
        label: 'Formal',
        value: 'formal'
      }, {
        label: 'Sleeveless',
        value: 'sleeveless'
      }, {
        label: 'Long Sleeve',
        value: 'long-sleeve'
      }, {
        label: 'Crop',
        value: 'crop'
      }],
      relatedSearches: [{
        label: 'Tops',
        category: 'Kategori'
      }, {
        label: "Women's Tops",
        category: 'Kategori'
      }, {
        label: 'Summer Tops',
        category: 'Kategori'
      }, {
        label: 'Silk Blouse',
        category: 'Kategori'
      }, {
        label: 'Cotton T-shirt',
        category: 'Kategori'
      }],
      featuredProducts: [{
        id: '4',
        name: 'Silk Button-Up Blouse',
        image: 'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
        price: 69.99,
        store: 'Coastal Chic',
        rating: 4.7
      }]
    };
  }
  // Default suggestions for other queries
  return {
    title: `"${query}" Araması için Öneriler`,
    styleFilters: [{
      label: 'Casual',
      value: 'casual'
    }, {
      label: 'Formal',
      value: 'formal'
    }, {
      label: 'New Season',
      value: 'new-season'
    }, {
      label: 'Bestseller',
      value: 'bestseller'
    }],
    relatedSearches: [{
      label: query,
      category: 'Kategori'
    }, {
      label: `Summer ${query}`,
      category: 'Kategori'
    }, {
      label: `Women's ${query}`,
      category: 'Kategori'
    }],
    featuredProducts: []
  };
};
export const SearchBar = ({
  query,
  setQuery,
  activeFilters,
  clearFilter
}: SearchBarProps) => {
  const [focused, setFocused] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [smartSuggestions, setSmartSuggestions] = useState<any>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  // Update smart suggestions when query changes
  useEffect(() => {
    if (query.length >= 2) {
      setSmartSuggestions(getSmartSuggestions(query));
    } else {
      setSmartSuggestions(null);
    }
  }, [query]);
  // Get filter labels for display
  const getFilterLabel = (category: string, value: string) => {
    switch (category) {
      case 'sort':
        return `Sort: ${value.replace(/-/g, ' ')}`;
      case 'fit':
        return `Fit: ${value.replace(/-/g, ' ')}`;
      case 'size':
        return `Size: ${value.toUpperCase()}`;
      case 'brand':
        return `Brand: ${value.replace(/-/g, ' ')}`;
      case 'price':
        return `Price: ${value.replace(/-/g, ' ')}`;
      case 'material':
        return `Material: ${value}`;
      case 'shape':
        return `Shape: ${value.replace(/-/g, ' ')}`;
      case 'length':
        return `Length: ${value}`;
      case 'sleeve':
        return `Sleeve: ${value.replace(/-/g, ' ')}`;
      case 'discount':
        if (value === 'no-discount') return 'No discount';
        if (value === 'over-50') return 'Discount: Over 50%';
        return `Discount: ${value.replace(/-/g, '-')}%`;
      default:
        return `${category}: ${value}`;
    }
  };
  // Count total active filters
  const activeFilterCount = Object.values(activeFilters).reduce((count, filterValues) => count + filterValues.length, 0);
  // Handle click outside to close suggestions
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
        setFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  // Handle search suggestion click
  const handleSuggestionClick = (suggestion: string) => {
    setQuery(suggestion);
    setShowSuggestions(false);
  };
  // Handle search input focus
  const handleFocus = () => {
    setFocused(true);
    setShowSuggestions(true);
  };
  // Handle filter selection from smart suggestions
  const handleFilterSelection = (filter: string, value: string) => {
    // This would normally add the filter to active filters
    // For demo purposes, we'll just set the query
    setQuery(`${query} ${value}`);
    setShowSuggestions(false);
  };
  return <div className="w-full" ref={searchRef}>
      <div className={`relative transition-all duration-300 ${focused ? 'shadow-lg' : 'shadow-sm'}`}>
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <SearchIcon className={`h-5 w-5 transition-colors duration-200 ${focused ? 'text-gray-900' : 'text-gray-400'}`} />
        </div>
        <input type="text" className={`block w-full pl-12 pr-12 py-4 border rounded-xl leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-300 focus:border-gray-300 sm:text-sm transition-all duration-200
            ${focused ? 'border-gray-300 rounded-b-none' : 'border-gray-200'}`} placeholder="Search for dresses, tops, accessories and more..." value={query} onChange={e => setQuery(e.target.value)} onFocus={handleFocus} />
        {query && <button type="button" className="absolute inset-y-0 right-0 pr-4 flex items-center" onClick={() => setQuery('')}>
            <XIcon className="h-5 w-5 text-gray-400 hover:text-gray-600" />
          </button>}
      </div>

      {/* Smart Search suggestions panel */}
      {showSuggestions && <div className="absolute z-20 bg-white border border-t-0 border-gray-300 rounded-b-xl shadow-lg w-full max-w-7xl mx-auto left-0 right-0 transition-all duration-300 transform origin-top">
          <div className="max-h-[85vh] overflow-y-auto">
            {smartSuggestions ? <div className="p-4">
                {/* Smart suggestions header */}
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  {smartSuggestions.title}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {/* Left column - Style filters */}
                  <div>
                    <div className="flex items-center text-sm font-medium text-gray-900 mb-3">
                      <FilterIcon className="mr-2 h-4 w-4" />
                      Style Filters
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {smartSuggestions.styleFilters.map((filter: any, index: number) => <button key={index} className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-full text-sm text-gray-800 transition-colors duration-150" onClick={() => handleFilterSelection('style', filter.value)}>
                            {filter.label}
                          </button>)}
                    </div>
                    {/* Related searches */}
                    <div className="mt-6 space-y-2">
                      <div className="flex items-center text-sm font-medium text-gray-900 mb-3">
                        <TrendingUpIcon className="mr-2 h-4 w-4" />
                        İlgili Sonuçlar
                      </div>
                      {smartSuggestions.relatedSearches.map((search: any, index: number) => <div key={index} className="flex items-center justify-between">
                            <button className="flex-grow text-left py-2 text-sm text-gray-600 hover:text-gray-900 transition-colors duration-150" onClick={() => handleSuggestionClick(search.label)}>
                              <span>{search.label}</span>
                            </button>
                            <span className="text-xs text-gray-400">
                              {search.category}
                            </span>
                          </div>)}
                    </div>
                  </div>
                  {/* Middle & Right columns - Featured products */}
                  <div className="md:col-span-2">
                    {smartSuggestions.featuredProducts.length > 0 && <>
                        <div className="flex items-center justify-between text-sm font-medium text-gray-900 mb-3">
                          <div className="flex items-center">
                            <ShoppingBagIcon className="mr-2 h-4 w-4" />
                            Featured Products
                          </div>
                          <button className="text-sm text-gray-500 hover:text-gray-900 flex items-center" onClick={() => setShowSuggestions(false)}>
                            See all results{' '}
                            <ArrowRightIcon className="ml-1 h-3 w-3" />
                          </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          {smartSuggestions.featuredProducts.map((product: any) => <div key={product.id} className="group relative border border-gray-100 rounded-lg p-2 hover:border-gray-300 hover:shadow-sm transition-all duration-200" onClick={() => setShowSuggestions(false)}>
                                <div className="aspect-[3/4] w-full overflow-hidden rounded-md bg-gray-100 mb-2">
                                  <img src={product.image} alt={product.name} className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105" />
                                  {product.isHot && <div className="absolute top-2 left-2">
                                      <span className="bg-rose-600 text-white px-2 py-0.5 text-xs font-medium rounded-sm">
                                        Hızlı Satış
                                      </span>
                                    </div>}
                                </div>
                                <h4 className="text-sm font-medium text-gray-900 truncate">
                                  {product.name}
                                </h4>
                                <div className="flex justify-between items-center mt-1">
                                  <div className="text-sm">
                                    {product.discountPrice ? <div className="flex items-center gap-1">
                                        <span className="font-medium text-rose-600">
                                          ${product.discountPrice}
                                        </span>
                                        <span className="text-xs text-gray-500 line-through">
                                          ${product.price}
                                        </span>
                                      </div> : <span className="font-medium text-gray-900">
                                        ${product.price}
                                      </span>}
                                  </div>
                                  {product.rating && <div className="flex items-center gap-1">
                                      <StarIcon className="h-3 w-3 text-amber-500 fill-amber-500" />
                                      <span className="text-xs text-gray-500">
                                        {product.rating}
                                      </span>
                                    </div>}
                                </div>
                                <div className="text-xs text-gray-500 mt-1">
                                  {product.store}
                                </div>
                              </div>)}
                        </div>
                      </>}
                    {/* If no featured products, show categories and popular searches */}
                    {smartSuggestions.featuredProducts.length === 0 && <>
                        <div className="flex items-center text-sm font-medium text-gray-900 mb-3">
                          <TagIcon className="mr-2 h-4 w-4" />
                          Categories
                        </div>
                        <div className="grid grid-cols-2 gap-2 mb-6">
                          {searchCategories.map((category, index) => <button key={index} className="flex items-center justify-between px-3 py-3 text-sm text-gray-600 hover:bg-gray-50 rounded-md border border-gray-100 transition-all duration-200 hover:border-gray-200" onClick={() => handleSuggestionClick(category.name)}>
                              <span className="font-medium">
                                {category.name}
                              </span>
                              <span className="text-xs bg-gray-100 px-2 py-1 rounded-full text-gray-500">
                                {category.count}
                              </span>
                            </button>)}
                        </div>
                        <div>
                          <div className="flex items-center text-sm font-medium text-gray-900 mb-3">
                            <TrendingUpIcon className="mr-2 h-4 w-4" />
                            Popular Searches
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            {popularSearches.map((search, index) => <button key={index} className="flex items-center text-left px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-md transition-colors duration-150" onClick={() => handleSuggestionClick(search)}>
                                <span>{search}</span>
                              </button>)}
                          </div>
                        </div>
                      </>}
                  </div>
                </div>
              </div> : <div className="p-4 max-h-96 overflow-y-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Left column */}
                  <div className="space-y-6">
                    {/* Popular searches */}
                    <div>
                      <div className="flex items-center text-sm font-medium text-gray-900 mb-3">
                        <TrendingUpIcon className="mr-2 h-4 w-4" />
                        Popular Searches
                      </div>
                      <div className="grid grid-cols-1 gap-2">
                        {popularSearches.map((search, index) => <button key={index} className="flex items-center text-left px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-md transition-colors duration-150" onClick={() => handleSuggestionClick(search)}>
                            <span>{search}</span>
                          </button>)}
                      </div>
                    </div>
                    {/* Recent searches */}
                    <div>
                      <div className="flex items-center text-sm font-medium text-gray-900 mb-3">
                        <ClockIcon className="mr-2 h-4 w-4" />
                        Recent Searches
                      </div>
                      <div className="grid grid-cols-1 gap-2">
                        {recentSearches.map((search, index) => <div key={index} className="flex items-center justify-between group">
                            <button className="flex-grow text-left px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-md transition-colors duration-150" onClick={() => handleSuggestionClick(search)}>
                              <span>{search}</span>
                            </button>
                            <button className="p-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200" onClick={() => {}}>
                              <XIcon className="h-4 w-4 text-gray-400 hover:text-gray-600" />
                            </button>
                          </div>)}
                      </div>
                    </div>
                  </div>
                  {/* Right column */}
                  <div>
                    <div className="flex items-center text-sm font-medium text-gray-900 mb-3">
                      <TagIcon className="mr-2 h-4 w-4" />
                      Categories
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {searchCategories.map((category, index) => <button key={index} className="flex items-center justify-between px-3 py-3 text-sm text-gray-600 hover:bg-gray-50 rounded-md border border-gray-100 transition-all duration-200 hover:border-gray-200" onClick={() => handleSuggestionClick(category.name)}>
                          <span className="font-medium">{category.name}</span>
                          <span className="text-xs bg-gray-100 px-2 py-1 rounded-full text-gray-500">
                            {category.count}
                          </span>
                        </button>)}
                    </div>
                    <div className="mt-6 text-center">
                      <button className="px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-md hover:bg-black transition-colors duration-200" onClick={() => setShowSuggestions(false)}>
                        View all categories
                      </button>
                    </div>
                  </div>
                </div>
              </div>}
          </div>
          <div className="bg-gray-50 px-4 py-3 text-xs text-gray-500 border-t border-gray-100">
            Press ESC to close or ENTER to search
          </div>
        </div>}

      {/* Active filters */}
      {(activeFilterCount > 0 || query) && <div className="mt-4 flex flex-wrap items-center gap-2">
          {query && <div className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium bg-gray-100 text-gray-800 transition-colors duration-200 hover:bg-gray-200">
              <span>Search: {query}</span>
              <button type="button" className="ml-1.5 inline-flex text-gray-500 hover:text-gray-700" onClick={() => setQuery('')}>
                <XIcon className="h-4 w-4" />
              </button>
            </div>}
          {Object.entries(activeFilters).map(([category, values]) => values.map(value => {
        const isDiscount = category === 'discount';
        return <div key={`${category}-${value}`} className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium transition-colors duration-200
                    ${isDiscount ? 'bg-rose-50 text-rose-800 hover:bg-rose-100' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'}`}>
                  <span>{getFilterLabel(category, value)}</span>
                  <button type="button" className={`ml-1.5 inline-flex ${isDiscount ? 'text-rose-500 hover:text-rose-700' : 'text-gray-500 hover:text-gray-700'}`} onClick={() => clearFilter(category, value)}>
                    <XIcon className="h-4 w-4" />
                  </button>
                </div>;
      }))}
          {activeFilterCount > 0 && <button type="button" className="text-sm text-gray-600 hover:text-gray-900 underline ml-2" onClick={() => Object.keys(activeFilters).forEach(category => clearFilter(category))}>
              Clear all filters
            </button>}
        </div>}
    </div>;
};