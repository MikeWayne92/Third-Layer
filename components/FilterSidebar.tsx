"use client";

import React, { useState } from "react";
import { useMousePosition } from "./MousePositionProvider";
import { GlassOverlay } from "./GlassOverlay";

interface FilterSidebarProps {
  onFilterChange: (filters: FilterState) => void;
}

export interface FilterState {
  categories: string[];
  difficulties: string[];
}

const CATEGORIES = ["Mechanical", "Functional", "Decorative", "Utility", "Other"];
const DIFFICULTIES = ["Beginner", "Intermediate", "Advanced"];

export function FilterSidebar({ onFilterChange }: FilterSidebarProps) {
  const [filters, setFilters] = useState<FilterState>({
    categories: [],
    difficulties: [],
  });
  const { x, y } = useMousePosition();

  const handleCategoryToggle = (category: string) => {
    const newCategories = filters.categories.includes(category)
      ? filters.categories.filter((c) => c !== category)
      : [...filters.categories, category];

    const newFilters = { ...filters, categories: newCategories };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleDifficultyToggle = (difficulty: string) => {
    const newDifficulties = filters.difficulties.includes(difficulty)
      ? filters.difficulties.filter((d) => d !== difficulty)
      : [...filters.difficulties, difficulty];

    const newFilters = { ...filters, difficulties: newDifficulties };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleReset = () => {
    const newFilters = { categories: [], difficulties: [] };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  return (
    <GlassOverlay
      mouseX={x}
      mouseY={y}
      intensity={0.05}
      className="glass rounded-lg p-6"
    >
      <h3 className="font-pirulen text-[#ADB5BD] text-sm tracking-wider mb-6">
        FILTERS
      </h3>

      {/* Categories */}
      <div className="mb-8">
        <h4 className="font-pirulen text-[#ADB5BD] text-xs tracking-wider mb-3">
          CATEGORY
        </h4>
        <div className="space-y-3">
          {CATEGORIES.map((category) => (
            <label key={category} className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.categories.includes(category)}
                onChange={() => handleCategoryToggle(category)}
                className="w-4 h-4 accent-[#ADB5BD]"
              />
              <span className="text-[#ADB5BD] text-sm">{category}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Difficulty */}
      <div className="mb-8 pb-8 border-b border-[rgba(173,181,189,0.15)]">
        <h4 className="font-pirulen text-[#ADB5BD] text-xs tracking-wider mb-3">
          DIFFICULTY
        </h4>
        <div className="space-y-3">
          {DIFFICULTIES.map((difficulty) => (
            <label
              key={difficulty}
              className="flex items-center gap-3 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={filters.difficulties.includes(difficulty)}
                onChange={() => handleDifficultyToggle(difficulty)}
                className="w-4 h-4 accent-[#ADB5BD]"
              />
              <span className="text-[#ADB5BD] text-sm">{difficulty}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Reset Button */}
      <button
        onClick={handleReset}
        className="w-full px-4 py-2 text-sm text-[#ADB5BD] border border-[#495057] rounded hover:bg-[#495057] hover:bg-opacity-20 transition-all duration-200"
      >
        RESET FILTERS
      </button>
    </GlassOverlay>
  );
}
