import React, { useEffect, useState } from 'react';
import { ProductCard } from './ProductCard';
interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  image: string;
  category: string;
  fit: string;
  size: string[];
  material: string;
  shape: string;
  length: string;
  sleeve: string;
  discountPercent?: number;
  style?: string;
  occasion?: string;
  availability?: string;
}
interface ProductGridProps {
  activeFilters: Record<string, string[]>;
  searchQuery: string;
}
export const ProductGrid = ({
  activeFilters,
  searchQuery
}: ProductGridProps) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  // Mock data for demonstration
  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const mockProducts: Product[] = [{
        id: '1',
        name: 'Floral Green Midi Dress',
        brand: 'seashels',
        price: 89.99,
        discountPercent: 20,
        image: 'https://images.unsplash.com/photo-1612336307429-8a898d10e223?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        category: 'dresses',
        fit: 'slim-fit',
        size: ['xs', 's', 'm', 'l'],
        material: 'cotton',
        shape: 'a-line',
        length: 'midi',
        sleeve: 'short',
        style: 'casual',
        occasion: 'everyday',
        availability: 'in-stock'
      }, {
        id: '2',
        name: 'Silk Wrap Maxi Dress',
        brand: 'luxury-line',
        price: 149.99,
        discountPercent: 0,
        image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
        category: 'dresses',
        fit: 'regular-fit',
        size: ['s', 'm', 'l', 'xl'],
        material: 'silk',
        shape: 'wrap',
        length: 'maxi',
        sleeve: 'sleeveless',
        style: 'elegant',
        occasion: 'evening',
        availability: 'in-stock'
      }, {
        id: '3',
        name: 'Linen Shirt Dress',
        brand: 'coastal-chic',
        price: 79.99,
        discountPercent: 15,
        image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
        category: 'dresses',
        fit: 'oversized',
        size: ['s', 'm', 'l'],
        material: 'linen',
        shape: 'straight',
        length: 'midi',
        sleeve: 'long',
        style: 'casual',
        occasion: 'vacation',
        availability: 'in-stock'
      }, {
        id: '4',
        name: 'Floral Print Bodycon Dress',
        brand: 'ocean-breeze',
        price: 69.99,
        discountPercent: 30,
        image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
        category: 'dresses',
        fit: 'slim-fit',
        size: ['xs', 's', 'm'],
        material: 'polyester',
        shape: 'bodycon',
        length: 'mini',
        sleeve: 'sleeveless',
        style: 'formal',
        occasion: 'party',
        availability: 'limited-edition'
      }, {
        id: '5',
        name: 'Cotton Summer Dress',
        brand: 'sand-dunes',
        price: 59.99,
        discountPercent: 0,
        image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
        category: 'dresses',
        fit: 'relaxed',
        size: ['s', 'm', 'l', 'xl'],
        material: 'cotton',
        shape: 'flared',
        length: 'mini',
        sleeve: 'short',
        style: 'bohemian',
        occasion: 'beach',
        availability: 'last-pieces'
      }, {
        id: '6',
        name: 'Wool Winter Dress',
        brand: 'seashels',
        price: 129.99,
        discountPercent: 55,
        image: 'https://images.unsplash.com/photo-1551803091-e20673f15770?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
        category: 'dresses',
        fit: 'regular-fit',
        size: ['s', 'm', 'l'],
        material: 'wool',
        shape: 'a-line',
        length: 'midi',
        sleeve: 'long',
        style: 'formal',
        occasion: 'office',
        availability: 'pre-order'
      }];
      setProducts(mockProducts);
      setLoading(false);
    }, 500);
  }, []);
  // Filter products based on active filters and search query
  const filteredProducts = products.filter(product => {
    // Check if product matches search query
    if (searchQuery && !product.name.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    // Check if product matches all active filters
    for (const [category, values] of Object.entries(activeFilters)) {
      if (values.length === 0) continue;
      switch (category) {
        case 'fit':
          if (!values.includes(product.fit)) return false;
          break;
        case 'size':
          if (!values.some(size => product.size.includes(size))) return false;
          break;
        case 'brand':
          if (!values.includes(product.brand)) return false;
          break;
        case 'price':
          const matchesPrice = values.some(priceRange => {
            if (priceRange === 'under-50') return product.price < 50;
            if (priceRange === '50-100') return product.price >= 50 && product.price <= 100;
            if (priceRange === '100-200') return product.price > 100 && product.price <= 200;
            if (priceRange === 'over-200') return product.price > 200;
            return false;
          });
          if (!matchesPrice) return false;
          break;
        case 'discount':
          const discountPercent = product.discountPercent || 0;
          const matchesDiscount = values.some(discountRange => {
            if (discountRange === 'no-discount') return discountPercent === 0;
            if (discountRange === '10-20') return discountPercent >= 10 && discountPercent < 20;
            if (discountRange === '20-30') return discountPercent >= 20 && discountPercent < 30;
            if (discountRange === '30-50') return discountPercent >= 30 && discountPercent < 50;
            if (discountRange === 'over-50') return discountPercent >= 50;
            return false;
          });
          if (!matchesDiscount) return false;
          break;
        case 'material':
          if (!values.includes(product.material)) return false;
          break;
        case 'shape':
          if (!values.includes(product.shape)) return false;
          break;
        case 'length':
          if (!values.includes(product.length)) return false;
          break;
        case 'sleeve':
          if (!values.includes(product.sleeve)) return false;
          break;
        case 'style':
          if (!product.style || !values.includes(product.style)) return false;
          break;
        case 'occasion':
          if (!product.occasion || !values.includes(product.occasion)) return false;
          break;
        case 'availability':
          if (!product.availability || !values.includes(product.availability)) return false;
          break;
        default:
          break;
      }
    }
    return true;
  });
  if (loading) {
    return <div className="mt-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-10 gap-x-6">
          {[...Array(6)].map((_, index) => <div key={index} className="animate-pulse">
              <div className="bg-gray-200 rounded-md aspect-[3/4] w-full"></div>
              <div className="mt-4 h-4 bg-gray-200 rounded w-3/4"></div>
              <div className="mt-2 h-4 bg-gray-200 rounded w-1/2"></div>
            </div>)}
        </div>
      </div>;
  }
  if (filteredProducts.length === 0) {
    return <div className="mt-12 text-center py-12 bg-gray-50 rounded-lg">
        <h3 className="text-lg font-medium text-gray-900">No products found</h3>
        <p className="mt-2 text-sm text-gray-500 max-w-md mx-auto">
          Try changing your filters or search term to find what you're looking
          for.
        </p>
        <button onClick={() => {}} className="mt-4 px-5 py-2 bg-gray-900 text-white text-sm font-medium rounded-md hover:bg-black transition-colors duration-200">
          View all products
        </button>
      </div>;
  }
  return <div className="mt-6">
      <div className="mb-5 flex items-center justify-between">
        <p className="text-sm text-gray-500">
          <span className="font-medium text-gray-900">
            {filteredProducts.length}
          </span>{' '}
          {filteredProducts.length === 1 ? 'product' : 'products'}
        </p>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <span>View as:</span>
          <button className="p-1.5 rounded-md bg-gray-900 text-white">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="7" height="7" />
              <rect x="14" y="3" width="7" height="7" />
              <rect x="14" y="14" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" />
            </svg>
          </button>
          <button className="p-1.5 rounded-md hover:bg-gray-100">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="21" y1="6" x2="3" y2="6" />
              <line x1="21" y1="12" x2="3" y2="12" />
              <line x1="21" y1="18" x2="3" y2="18" />
            </svg>
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-12 gap-x-8">
        {filteredProducts.map(product => <ProductCard key={product.id} product={product} />)}
      </div>
    </div>;
};