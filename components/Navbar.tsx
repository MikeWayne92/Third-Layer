"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useMousePosition } from "./MousePositionProvider";
import { GlassOverlay } from "./GlassOverlay";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { x, y } = useMousePosition();

  return (
    <nav className="sticky top-0 z-50 w-full">
      <GlassOverlay
        mouseX={x}
        mouseY={y}
        intensity={0.04}
        className="glass"
      >
        <div className="max-w-[1200px] mx-auto px-6 py-4 flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/assets/Full_Logo.png"
              alt="Third Layer Co Logo"
              width={40}
              height={40}
            />
            <span className="text-[#ADB5BD] font-pirulen text-sm tracking-wider hidden md:inline">
              THIRD LAYER
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-8">
            <Link
              href="/"
              className="text-[#ADB5BD] text-sm font-medium uppercase tracking-wide hover:text-white transition-colors"
            >
              Home
            </Link>
            <Link
              href="/shop"
              className="text-[#ADB5BD] text-sm font-medium uppercase tracking-wide hover:text-white transition-colors"
            >
              Shop
            </Link>
            <Link
              href="/about"
              className="text-[#ADB5BD] text-sm font-medium uppercase tracking-wide hover:text-white transition-colors"
            >
              About
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-[#ADB5BD] p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden px-6 py-4 border-t border-[rgba(173,181,189,0.15)]">
            <Link
              href="/"
              className="block text-[#ADB5BD] text-sm font-medium uppercase tracking-wide py-2 hover:text-white transition-colors"
            >
              Home
            </Link>
            <Link
              href="/shop"
              className="block text-[#ADB5BD] text-sm font-medium uppercase tracking-wide py-2 hover:text-white transition-colors"
            >
              Shop
            </Link>
            <Link
              href="/about"
              className="block text-[#ADB5BD] text-sm font-medium uppercase tracking-wide py-2 hover:text-white transition-colors"
            >
              About
            </Link>
          </div>
        )}
      </GlassOverlay>
    </nav>
  );
}
