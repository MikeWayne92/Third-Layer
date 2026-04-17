import { Hero } from "@/components/Hero";
import { FeaturedProducts } from "@/components/FeaturedProducts";
import { getFeaturedProducts } from "@/lib/mockProducts";

export default function Home() {
  const featuredProducts = getFeaturedProducts(4);

  return (
    <div>
      <Hero />
      <FeaturedProducts products={featuredProducts} />
    </div>
  );
}
