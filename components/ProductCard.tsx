"use client";

import Image from "next/image";
import Link from "next/link";
import { useMousePosition } from "./MousePositionProvider";
import { GlassOverlay } from "./GlassOverlay";

interface ProductCardProps {
  id: string;
  name: string;
  category: string;
  difficulty: string;
  image: string;
  price: number;
}

export function ProductCard({
  id,
  name,
  category,
  difficulty,
  image,
  price,
}: ProductCardProps) {
  const { x, y } = useMousePosition();

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner":
        return "bg-green-900 text-green-200";
      case "Intermediate":
        return "bg-yellow-900 text-yellow-200";
      case "Advanced":
        return "bg-red-900 text-red-200";
      default:
        return "bg-[#495057] text-[#ADB5BD]";
    }
  };

  return (
    <Link href={`/products/${id}`}>
      <div className="group cursor-pointer h-full">
        <GlassOverlay
          mouseX={x}
          mouseY={y}
          intensity={0.05}
          className="glass rounded-lg overflow-hidden h-full flex flex-col transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
        >
          {/* Image Container */}
          <div className="relative h-48 bg-[#0a1a0b] overflow-hidden">
            <Image
              src={image}
              alt={name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>

          {/* Content */}
          <div className="flex-1 p-5 flex flex-col justify-between">
            <div>
              <p className="text-xs text-[#ADB5BD] opacity-70 mb-2 uppercase tracking-wider">
                {category}
              </p>
              <h3 className="text-lg font-pirulen text-[#ADB5BD] mb-3 uppercase tracking-wider line-clamp-2">
                {name}
              </h3>
            </div>

            {/* Footer */}
            <div className="flex justify-between items-center pt-4 border-t border-[rgba(173,181,189,0.15)]">
              <span
                className={`text-xs px-2 py-1 rounded ${getDifficultyColor(difficulty)}`}
              >
                {difficulty}
              </span>
              <span className="text-[#ADB5BD] font-semibold">${price}</span>
            </div>
          </div>
        </GlassOverlay>
      </div>
    </Link>
  );
}
