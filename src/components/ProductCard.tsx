import React from 'react';
import { HeartIcon, ShoppingBagIcon } from 'lucide-react';
interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  image: string;
  discountPercent?: number;
}
interface ProductCardProps {
  product: Product;
}
export const ProductCard = ({
  product
}: ProductCardProps) => {
  // Calculate discounted price if applicable
  const hasDiscount = product.discountPercent && product.discountPercent > 0;
  const discountedPrice = hasDiscount ? product.price * (1 - product.discountPercent / 100) : product.price;
  return <div className="group relative">
      <div className="aspect-[3/4] w-full overflow-hidden rounded-md bg-gray-100 group-hover:opacity-95 transition-opacity duration-300">
        <img src={product.image} alt={product.name} className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105" />
        {/* Discount tag */}
        {hasDiscount && <div className="absolute top-2 left-2">
            <span className="bg-rose-600 text-white px-2 py-1 text-xs font-medium rounded-sm">
              {product.discountPercent}% OFF
            </span>
          </div>}
        {/* Wishlist button */}
        <div className="absolute top-2 right-2">
          <button type="button" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/80 backdrop-blur-sm hover:bg-white transition-all duration-200 shadow-sm">
            <HeartIcon className="h-5 w-5 text-gray-600 hover:text-rose-500 transition-colors duration-200" />
          </button>
        </div>
        {/* Quick add button that appears on hover */}
        <div className="absolute bottom-4 inset-x-0 flex justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button type="button" className="flex items-center justify-center gap-2 bg-white/90 backdrop-blur-sm hover:bg-white px-4 py-2 rounded-md text-sm font-medium text-gray-900 shadow-md transition-all duration-200 hover:shadow-lg">
            <ShoppingBagIcon className="h-4 w-4" />
            Quick Add
          </button>
        </div>
      </div>
      <div className="mt-4 flex justify-between">
        <div>
          <h3 className="text-sm font-medium text-gray-900">
            <a href="#" className="hover:underline">
              <span aria-hidden="true" className="absolute inset-0" />
              {product.name}
            </a>
          </h3>
          <p className="mt-1 text-sm text-gray-500 capitalize">
            {product.brand.replace(/-/g, ' ')}
          </p>
        </div>
        <div className="text-right">
          {hasDiscount ? <div className="flex flex-col items-end">
              <p className="text-sm font-medium text-rose-600">
                ${discountedPrice.toFixed(2)}
              </p>
              <p className="text-xs text-gray-500 line-through">
                ${product.price.toFixed(2)}
              </p>
            </div> : <p className="text-sm font-medium text-gray-900">
              ${product.price.toFixed(2)}
            </p>}
        </div>
      </div>
    </div>;
};