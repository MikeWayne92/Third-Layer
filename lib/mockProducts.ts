export interface Product {
  id: string;
  name: string;
  category: "Mechanical" | "Functional" | "Decorative" | "Utility" | "Other";
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  image: string;
  price: number;
  description: string;
  printSpecs: {
    material: string;
    difficulty: string;
    settings: string;
  };
}

export const mockProducts: Product[] = [
  {
    id: "gear-connector-v1",
    name: "Gear Connector v1.0",
    category: "Mechanical",
    difficulty: "Beginner",
    image: "/products/gear-connector.jpg",
    price: 2.99,
    description:
      "Precision-engineered gear connector for modular mechanical assemblies. Clean tolerances for reliable interlocking.",
    printSpecs: {
      material: "PLA, PETG",
      difficulty: "Beginner",
      settings: "0.2mm layer height, 100% infill recommended",
    },
  },
  {
    id: "cable-organizer-pro",
    name: "Cable Organizer Pro",
    category: "Functional",
    difficulty: "Beginner",
    image: "/products/cable-organizer.jpg",
    price: 1.99,
    description:
      "Minimalist desk cable management system with snap-fit design. No support needed.",
    printSpecs: {
      material: "PLA",
      difficulty: "Beginner",
      settings: "0.2mm layer height, 20% infill",
    },
  },
  {
    id: "hexagon-shelf-set",
    name: "Hexagon Shelf System",
    category: "Decorative",
    difficulty: "Beginner",
    image: "/products/hexagon-shelf.jpg",
    price: 4.99,
    description:
      "Modular hexagonal shelving system for minimalist home organization. Stackable design.",
    printSpecs: {
      material: "PLA, ABS",
      difficulty: "Beginner",
      settings: "0.2mm layer height, 15% infill",
    },
  },
  {
    id: "precision-bearing-cage",
    name: "Precision Bearing Cage",
    category: "Mechanical",
    difficulty: "Intermediate",
    image: "/products/bearing-cage.jpg",
    price: 3.49,
    description:
      "High-precision bearing cage with tight tolerances for smooth rotation. Ideal for rotating assemblies.",
    printSpecs: {
      material: "PETG",
      difficulty: "Intermediate",
      settings: "0.15mm layer height, 80% infill",
    },
  },
  {
    id: "modular-phone-stand",
    name: "Modular Phone Stand",
    category: "Functional",
    difficulty: "Beginner",
    image: "/products/phone-stand.jpg",
    price: 1.49,
    description:
      "Adjustable phone stand with magnetic base. Multiple angle configurations for comfortable viewing.",
    printSpecs: {
      material: "PLA",
      difficulty: "Beginner",
      settings: "0.2mm layer height, 30% infill",
    },
  },
  {
    id: "mechanical-clock-gears",
    name: "Mechanical Clock Gears Set",
    category: "Mechanical",
    difficulty: "Advanced",
    image: "/products/clock-gears.jpg",
    price: 7.99,
    description:
      "Complete set of precision gears for building a functional mechanical clock. All parts included.",
    printSpecs: {
      material: "PETG, Nylon",
      difficulty: "Advanced",
      settings: "0.1mm layer height, 100% infill required",
    },
  },
  {
    id: "desk-organizer-deluxe",
    name: "Desk Organizer Deluxe",
    category: "Functional",
    difficulty: "Intermediate",
    image: "/products/desk-organizer.jpg",
    price: 5.99,
    description:
      "Multi-compartment desk organizer with geometric design. Requires minimal support material.",
    printSpecs: {
      material: "PLA",
      difficulty: "Intermediate",
      settings: "0.2mm layer height, 25% infill",
    },
  },
  {
    id: "geometric-planter",
    name: "Geometric Planter",
    category: "Decorative",
    difficulty: "Beginner",
    image: "/products/geometric-planter.jpg",
    price: 2.49,
    description:
      "Modern geometric planter with drainage holes. Perfect for small succulents and tabletop gardens.",
    printSpecs: {
      material: "PLA",
      difficulty: "Beginner",
      settings: "0.2mm layer height, 10% infill",
    },
  },
  {
    id: "articulated-dragon",
    name: "Articulated Dragon Toy",
    category: "Decorative",
    difficulty: "Intermediate",
    image: "/products/articulated-dragon.jpg",
    price: 3.99,
    description:
      "Fully articulated dragon figure with smooth joints. Fidget toy or collectible model.",
    printSpecs: {
      material: "PLA, TPU",
      difficulty: "Intermediate",
      settings: "0.2mm layer height, 100% infill for joints",
    },
  },
  {
    id: "camera-mount-universal",
    name: "Universal Camera Mount",
    category: "Functional",
    difficulty: "Intermediate",
    image: "/products/camera-mount.jpg",
    price: 4.49,
    description:
      "Adjustable camera mount for tripods and rigs. Fits most standard camera connectors.",
    printSpecs: {
      material: "PETG",
      difficulty: "Intermediate",
      settings: "0.2mm layer height, 60% infill",
    },
  },
  {
    id: "puzzle-box-challenge",
    name: "Puzzle Box Challenge",
    category: "Utility",
    difficulty: "Advanced",
    image: "/products/puzzle-box.jpg",
    price: 6.99,
    description:
      "Complex sliding puzzle box with multiple solutions. Requires precise printing for smooth operation.",
    printSpecs: {
      material: "PETG",
      difficulty: "Advanced",
      settings: "0.15mm layer height, 100% infill",
    },
  },
  {
    id: "mini-tool-holder",
    name: "Mini Tool Holder",
    category: "Utility",
    difficulty: "Beginner",
    image: "/products/tool-holder.jpg",
    price: 1.99,
    description:
      "Compact tool holder for workspace organization. Customizable compartments for various tools.",
    printSpecs: {
      material: "PLA",
      difficulty: "Beginner",
      settings: "0.2mm layer height, 20% infill",
    },
  },
];

export function getFeaturedProducts(count: number = 4): Product[] {
  return mockProducts.slice(0, count);
}

export function getProductById(id: string): Product | undefined {
  return mockProducts.find((product) => product.id === id);
}

export function filterProducts(
  products: Product[],
  filters: { categories?: string[]; difficulties?: string[] }
): Product[] {
  return products.filter((product) => {
    const categoryMatch =
      !filters.categories || filters.categories.length === 0
        ? true
        : filters.categories.includes(product.category);

    const difficultyMatch =
      !filters.difficulties || filters.difficulties.length === 0
        ? true
        : filters.difficulties.includes(product.difficulty);

    return categoryMatch && difficultyMatch;
  });
}
