import React from 'react';
import { Product } from './types';
import ProductGrid from './ProductGrid';

// Mock API: served by the dev server from public/products.json
const PRODUCTS_API_URL = '/products.json';

const ProductCatalog: React.FC = () => {
 
  return (
    <div>
      {/* Start implementation here */}
      <ProductGrid products={[]} />
    </div>
  );
};

export default ProductCatalog;
