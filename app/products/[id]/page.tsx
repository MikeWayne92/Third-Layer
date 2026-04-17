"use client";

import Image from "next/image";
import Link from "next/link";
import { getProductById, mockProducts } from "@/lib/mockProducts";
import { Button } from "@/components/Button";
import { ProductCard } from "@/components/ProductCard";

interface ProductPageProps {
  params: {
    id: string;
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = getProductById(params.id);

  if (!product) {
    return (
      <div className="bg-[#132A13] py-12 px-6 min-h-[calc(100vh-280px)]">
        <div className="max-w-[1200px] mx-auto text-center">
          <h1 className="text-4xl font-pirulen text-[#ADB5BD] mb-6 tracking-wider">
            PRODUCT NOT FOUND
          </h1>
          <p className="text-[#ADB5BD] opacity-70 mb-8">
            The product you're looking for doesn't exist.
          </p>
          <Link href="/shop">
            <Button>BACK TO SHOP</Button>
          </Link>
        </div>
      </div>
    );
  }

  // Get related products (same category, exclude current)
  const relatedProducts = mockProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <div className="bg-[#132A13] py-8 px-6 min-h-[calc(100vh-280px)]">
      <div className="max-w-[1200px] mx-auto">
        {/* Breadcrumb */}
        <div className="mb-8 flex items-center gap-2 text-sm text-[#ADB5BD] opacity-70">
          <Link href="/" className="hover:opacity-100 transition-opacity">
            Home
          </Link>
          <span>/</span>
          <Link href="/shop" className="hover:opacity-100 transition-opacity">
            Shop
          </Link>
          <span>/</span>
          <span>{product.name}</span>
        </div>

        {/* Main Product Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          {/* Image */}
          <div className="flex items-center justify-center bg-[#0a1a0b] rounded-lg overflow-hidden h-96 lg:h-full min-h-96">
            <Image
              src={product.image}
              alt={product.name}
              width={500}
              height={500}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Details */}
          <div className="flex flex-col justify-between">
            <div>
              <p className="text-xs text-[#ADB5BD] opacity-70 mb-3 uppercase tracking-wider">
                {product.category}
              </p>
              <h1 className="text-4xl font-pirulen text-[#ADB5BD] mb-6 tracking-wider uppercase">
                {product.name}
              </h1>
              <p className="text-lg text-[#ADB5BD] mb-8 leading-relaxed">
                {product.description}
              </p>

              {/* Price */}
              <div className="mb-8 pb-8 border-b border-[rgba(173,181,189,0.15)]">
                <p className="text-3xl font-semibold text-[#ADB5BD]">
                  ${product.price}
                </p>
              </div>

              {/* Print Specs */}
              <div className="mb-8">
                <h3 className="font-pirulen text-[#ADB5BD] text-sm tracking-wider mb-4">
                  PRINT SPECIFICATIONS
                </h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-xs text-[#ADB5BD] opacity-70 mb-1">
                      RECOMMENDED MATERIAL
                    </p>
                    <p className="text-[#ADB5BD]">{product.printSpecs.material}</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#ADB5BD] opacity-70 mb-1">
                      DIFFICULTY LEVEL
                    </p>
                    <p className="text-[#ADB5BD]">
                      {product.printSpecs.difficulty}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#ADB5BD] opacity-70 mb-1">
                      PRINT SETTINGS
                    </p>
                    <p className="text-[#ADB5BD]">{product.printSpecs.settings}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA */}
            <Button className="w-full md:w-auto">DOWNLOAD FILE</Button>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-3xl font-pirulen text-[#ADB5BD] mb-6 tracking-wider">
              RELATED DESIGNS
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} {...relatedProduct} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
