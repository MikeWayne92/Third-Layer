"use client";

import { useState } from "react";
import { FilterSidebar, FilterState } from "@/components/FilterSidebar";
import { ProductCard } from "@/components/ProductCard";
import { mockProducts, filterProducts } from "@/lib/mockProducts";

export default function ShopPage() {
  const [filters, setFilters] = useState<FilterState>({
    categories: [],
    difficulties: [],
  });

  const filteredProducts = filterProducts(mockProducts, filters);

  return (
    <div className="bg-[#132A13] py-8 px-6 min-h-[calc(100vh-280px)]">
      <div className="max-w-[1200px] mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-pirulen text-[#ADB5BD] mb-3 tracking-wider">
            PRODUCT LIBRARY
          </h1>
          <p className="text-[#ADB5BD] opacity-70">
            Explore our collection of precision-engineered STL files.
          </p>
        </div>

        {/* Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <FilterSidebar onFilterChange={setFilters} />
          </aside>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Results Count */}
            <div className="mb-6">
              <p className="text-[#ADB5BD] opacity-70 text-sm">
                Showing {filteredProducts.length} products
              </p>
            </div>

            {/* Product Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} {...product} />
                ))}
              </div>
            ) : (
              <div className="flex items-center justify-center py-12">
                <p className="text-[#ADB5BD] opacity-50 text-center">
                  No products match your filters. Try adjusting your selection.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
