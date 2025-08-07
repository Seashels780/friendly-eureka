import React from 'react';
export const CategorySidebar = () => {
  const categories = [{
    id: 'women',
    label: 'Women',
    active: true
  }, {
    id: 'kids',
    label: 'Kids',
    active: false
  }];
  const subcategories = [{
    id: 'clothing',
    label: 'Clothing',
    count: 124
  }, {
    id: 'dresses',
    label: 'Dresses',
    count: 42
  }, {
    id: 'tops',
    label: 'Tops',
    count: 36
  }, {
    id: 'bottoms',
    label: 'Bottoms',
    count: 28
  }, {
    id: 'outerwear',
    label: 'Outerwear',
    count: 14
  }, {
    id: 'accessories',
    label: 'Accessories',
    count: 68
  }, {
    id: 'shoes',
    label: 'Shoes',
    count: 52
  }, {
    id: 'bags',
    label: 'Bags',
    count: 31
  }, {
    id: 'jewelry',
    label: 'Jewelry',
    count: 47
  }];
  return <div className="hidden lg:block">
      <h2 className="sr-only">Categories</h2>
      <div className="space-y-6">
        <div className="space-y-2">
          {categories.map(category => <div key={category.id} className="flex items-center">
              <button className={`text-left w-full py-2 px-1 text-base transition-colors duration-200 ${category.active ? 'text-gray-900 font-medium border-b-2 border-gray-900' : 'text-gray-500 hover:text-gray-800'}`}>
                {category.label}
              </button>
            </div>)}
        </div>
        <div className="border-t border-gray-200 pt-5 space-y-2">
          <h3 className="text-sm font-medium text-gray-900 uppercase tracking-wider mb-3">
            Categories
          </h3>
          {subcategories.map(subcategory => <div key={subcategory.id} className="flex items-center justify-between py-2 group">
              <button className="text-left text-sm text-gray-600 hover:text-gray-900 transition-colors duration-200 group-hover:translate-x-0.5 transform">
                {subcategory.label}
              </button>
              <span className="text-xs text-gray-400 bg-gray-50 px-2 py-1 rounded-full group-hover:bg-gray-100 transition-colors duration-200">
                {subcategory.count}
              </span>
            </div>)}
        </div>
      </div>
    </div>;
};