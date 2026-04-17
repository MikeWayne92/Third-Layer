"use client";

import { ProductCard } from "./ProductCard";

interface Product {
  id: string;
  name: string;
  category: string;
  difficulty: string;
  image: string;
  price: number;
}

interface FeaturedProductsProps {
  products: Product[];
}

export function FeaturedProducts({ products }: FeaturedProductsProps) {
  return (
    <section className="w-full bg-[#132A13] py-16 px-6">
      <div className="max-w-[1200px] mx-auto">
        <h2 className="text-4xl font-pirulen text-[#ADB5BD] mb-4 tracking-wider text-center">
          FEATURED DESIGNS
        </h2>
        <p className="text-[#ADB5BD] text-center mb-12 opacity-70 max-w-2xl mx-auto">
          Handpicked STL files optimized for clean, reliable 3D printing results.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
}
