import React, { useState } from 'react';
import { FilterDropdown } from './FilterDropdown';
import { SlidersIcon, ChevronDownIcon } from 'lucide-react';
interface FilterSystemProps {
  activeFilters: Record<string, string[]>;
  onFilterChange: (category: string, value: string, isActive: boolean) => void;
  clearAllFilters: () => void;
}
export const FilterSystem = ({
  activeFilters,
  onFilterChange,
  clearAllFilters
}: FilterSystemProps) => {
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  // Filter options
  const sortOptions = [{
    value: 'recommended',
    label: 'Recommended'
  }, {
    value: 'newest',
    label: 'Newest arrivals'
  }, {
    value: 'price-low-high',
    label: 'Price: Low to high'
  }, {
    value: 'price-high-low',
    label: 'Price: High to low'
  }, {
    value: 'rating',
    label: 'Customer rating'
  }];
  const discountOptions = [{
    value: 'no-discount',
    label: 'No discount'
  }, {
    value: '10-20',
    label: '10% - 20% off'
  }, {
    value: '20-30',
    label: '20% - 30% off'
  }, {
    value: '30-50',
    label: '30% - 50% off'
  }, {
    value: 'over-50',
    label: 'Over 50% off'
  }];
  const fitOptions = [{
    value: 'regular-fit',
    label: 'Regular fit'
  }, {
    value: 'slim-fit',
    label: 'Slim fit'
  }, {
    value: 'oversized',
    label: 'Oversized'
  }, {
    value: 'relaxed',
    label: 'Relaxed'
  }];
  const sizeOptions = [{
    value: 'xs',
    label: 'XS'
  }, {
    value: 's',
    label: 'S'
  }, {
    value: 'm',
    label: 'M'
  }, {
    value: 'l',
    label: 'L'
  }, {
    value: 'xl',
    label: 'XL'
  }];
  const brandOptions = [{
    value: 'seashels',
    label: 'Seashels'
  }, {
    value: 'luxury-line',
    label: 'Luxury Line'
  }, {
    value: 'coastal-chic',
    label: 'Coastal Chic'
  }, {
    value: 'ocean-breeze',
    label: 'Ocean Breeze'
  }, {
    value: 'sand-dunes',
    label: 'Sand Dunes'
  }];
  const priceOptions = [{
    value: 'under-50',
    label: 'Under $50'
  }, {
    value: '50-100',
    label: '$50 - $100'
  }, {
    value: '100-200',
    label: '$100 - $200'
  }, {
    value: 'over-200',
    label: 'Over $200'
  }];
  const materialOptions = [{
    value: 'cotton',
    label: 'Cotton'
  }, {
    value: 'silk',
    label: 'Silk'
  }, {
    value: 'linen',
    label: 'Linen'
  }, {
    value: 'polyester',
    label: 'Polyester'
  }, {
    value: 'wool',
    label: 'Wool'
  }];
  const shapeOptions = [{
    value: 'a-line',
    label: 'A-line'
  }, {
    value: 'straight',
    label: 'Straight'
  }, {
    value: 'flared',
    label: 'Flared'
  }, {
    value: 'bodycon',
    label: 'Bodycon'
  }, {
    value: 'wrap',
    label: 'Wrap'
  }];
  const lengthOptions = [{
    value: 'mini',
    label: 'Mini'
  }, {
    value: 'midi',
    label: 'Midi'
  }, {
    value: 'maxi',
    label: 'Maxi'
  }, {
    value: 'ankle',
    label: 'Ankle'
  }, {
    value: 'floor',
    label: 'Floor length'
  }];
  const sleeveOptions = [{
    value: 'sleeveless',
    label: 'Sleeveless'
  }, {
    value: 'short',
    label: 'Short sleeves'
  }, {
    value: '3-4',
    label: '3/4 sleeves'
  }, {
    value: 'long',
    label: 'Long sleeves'
  }, {
    value: 'cap',
    label: 'Cap sleeves'
  }];
  // New filter options
  const styleOptions = [{
    value: 'casual',
    label: 'Casual'
  }, {
    value: 'formal',
    label: 'Formal'
  }, {
    value: 'elegant',
    label: 'Elegant'
  }, {
    value: 'bohemian',
    label: 'Bohemian'
  }, {
    value: 'sporty',
    label: 'Sporty'
  }, {
    value: 'vintage',
    label: 'Vintage'
  }, {
    value: 'minimalist',
    label: 'Minimalist'
  }];
  const occasionOptions = [{
    value: 'everyday',
    label: 'Everyday'
  }, {
    value: 'party',
    label: 'Party'
  }, {
    value: 'wedding',
    label: 'Wedding'
  }, {
    value: 'beach',
    label: 'Beach'
  }, {
    value: 'office',
    label: 'Office'
  }, {
    value: 'vacation',
    label: 'Vacation'
  }, {
    value: 'evening',
    label: 'Evening'
  }, {
    value: 'cocktail',
    label: 'Cocktail'
  }];
  const availabilityOptions = [{
    value: 'in-stock',
    label: 'In Stock'
  }, {
    value: 'pre-order',
    label: 'Pre-Order'
  }, {
    value: 'limited-edition',
    label: 'Limited Edition'
  }, {
    value: 'coming-soon',
    label: 'Coming Soon'
  }, {
    value: 'last-pieces',
    label: 'Last Pieces'
  }];
  // Count active filters
  const activeFilterCount = Object.values(activeFilters).reduce((count, filterValues) => count + filterValues.length, 0);
  return <div className="mb-8">
      {/* Desktop filters */}
      <div className="hidden sm:block">
        <div className="flex flex-wrap gap-2 mb-4">
          <FilterDropdown label="Sort by" options={sortOptions} activeValues={activeFilters['sort'] || []} onChange={(value, isActive) => onFilterChange('sort', value, isActive)} singleSelect />
          <FilterDropdown label="Discount" options={discountOptions} activeValues={activeFilters['discount'] || []} onChange={(value, isActive) => onFilterChange('discount', value, isActive)} highlight />
          <FilterDropdown label="Style" options={styleOptions} activeValues={activeFilters['style'] || []} onChange={(value, isActive) => onFilterChange('style', value, isActive)} />
          <FilterDropdown label="Occasion" options={occasionOptions} activeValues={activeFilters['occasion'] || []} onChange={(value, isActive) => onFilterChange('occasion', value, isActive)} />
          <FilterDropdown label="Fit" options={fitOptions} activeValues={activeFilters['fit'] || []} onChange={(value, isActive) => onFilterChange('fit', value, isActive)} />
          <FilterDropdown label="Size" options={sizeOptions} activeValues={activeFilters['size'] || []} onChange={(value, isActive) => onFilterChange('size', value, isActive)} />
        </div>
        <div className="flex flex-wrap gap-2 mb-6">
          <FilterDropdown label="Brand" options={brandOptions} activeValues={activeFilters['brand'] || []} onChange={(value, isActive) => onFilterChange('brand', value, isActive)} />
          <FilterDropdown label="Price" options={priceOptions} activeValues={activeFilters['price'] || []} onChange={(value, isActive) => onFilterChange('price', value, isActive)} />
          <FilterDropdown label="Material" options={materialOptions} activeValues={activeFilters['material'] || []} onChange={(value, isActive) => onFilterChange('material', value, isActive)} />
          <FilterDropdown label="Availability" options={availabilityOptions} activeValues={activeFilters['availability'] || []} onChange={(value, isActive) => onFilterChange('availability', value, isActive)} />
          <FilterDropdown label="Shape" options={shapeOptions} activeValues={activeFilters['shape'] || []} onChange={(value, isActive) => onFilterChange('shape', value, isActive)} />
          <FilterDropdown label="Length" options={lengthOptions} activeValues={activeFilters['length'] || []} onChange={(value, isActive) => onFilterChange('length', value, isActive)} />
          <FilterDropdown label="Sleeve length" options={sleeveOptions} activeValues={activeFilters['sleeve'] || []} onChange={(value, isActive) => onFilterChange('sleeve', value, isActive)} />
          {activeFilterCount > 0 ? <button className="flex items-center px-5 py-2.5 rounded-md bg-gray-100 text-sm font-medium text-gray-700 hover:bg-gray-200 transition-colors duration-200" onClick={clearAllFilters}>
              Clear all filters
              <span className="ml-1.5 bg-white text-gray-800 rounded-full w-5 h-5 flex items-center justify-center text-xs shadow-sm">
                {activeFilterCount}
              </span>
            </button> : <button className="flex items-center px-5 py-2.5 border border-gray-200 rounded-md bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors duration-200" onClick={clearAllFilters}>
              <SlidersIcon className="mr-2 h-4 w-4" />
              All filters
            </button>}
        </div>
      </div>
      {/* Mobile filters */}
      <div className="sm:hidden">
        <div className="flex justify-between">
          <button className="flex items-center px-4 py-2.5 border border-gray-300 rounded-md bg-white text-sm font-medium text-gray-700 shadow-sm" onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}>
            <SlidersIcon className="mr-2 h-4 w-4" />
            Filters
            {activeFilterCount > 0 && <span className="ml-1.5 text-xs bg-gray-900 text-white rounded-full w-5 h-5 flex items-center justify-center">
                {activeFilterCount}
              </span>}
            <ChevronDownIcon className="ml-1 h-4 w-4" />
          </button>
          <FilterDropdown label="Sort by" options={sortOptions} activeValues={activeFilters['sort'] || []} onChange={(value, isActive) => onFilterChange('sort', value, isActive)} singleSelect />
        </div>
        {mobileFiltersOpen && <div className="mt-4 border border-gray-200 rounded-md p-4 bg-white shadow-lg">
            <div className="grid grid-cols-2 gap-4">
              <FilterDropdown label="Discount" options={discountOptions} activeValues={activeFilters['discount'] || []} onChange={(value, isActive) => onFilterChange('discount', value, isActive)} fullWidth highlight />
              <FilterDropdown label="Style" options={styleOptions} activeValues={activeFilters['style'] || []} onChange={(value, isActive) => onFilterChange('style', value, isActive)} fullWidth />
              <FilterDropdown label="Occasion" options={occasionOptions} activeValues={activeFilters['occasion'] || []} onChange={(value, isActive) => onFilterChange('occasion', value, isActive)} fullWidth />
              <FilterDropdown label="Fit" options={fitOptions} activeValues={activeFilters['fit'] || []} onChange={(value, isActive) => onFilterChange('fit', value, isActive)} fullWidth />
              <FilterDropdown label="Size" options={sizeOptions} activeValues={activeFilters['size'] || []} onChange={(value, isActive) => onFilterChange('size', value, isActive)} fullWidth />
              <FilterDropdown label="Price" options={priceOptions} activeValues={activeFilters['price'] || []} onChange={(value, isActive) => onFilterChange('price', value, isActive)} fullWidth />
              <FilterDropdown label="Material" options={materialOptions} activeValues={activeFilters['material'] || []} onChange={(value, isActive) => onFilterChange('material', value, isActive)} fullWidth />
              <FilterDropdown label="Brand" options={brandOptions} activeValues={activeFilters['brand'] || []} onChange={(value, isActive) => onFilterChange('brand', value, isActive)} fullWidth />
              <FilterDropdown label="Availability" options={availabilityOptions} activeValues={activeFilters['availability'] || []} onChange={(value, isActive) => onFilterChange('availability', value, isActive)} fullWidth />
            </div>
            <div className="mt-6 flex justify-center">
              <button className="w-full px-4 py-2.5 bg-gray-900 text-white rounded-md text-sm font-medium hover:bg-black transition-colors duration-200" onClick={() => {
            clearAllFilters();
            setMobileFiltersOpen(false);
          }}>
                {activeFilterCount > 0 ? 'Clear all filters' : 'Close'}
              </button>
            </div>
          </div>}
      </div>
    </div>;
};