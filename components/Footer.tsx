"use client";

import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0f2110] border-t border-[rgba(173,181,189,0.15)] py-8">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="font-pirulen text-[#ADB5BD] text-sm tracking-wider mb-2">
              THIRD LAYER CO.
            </h3>
            <p className="text-[#ADB5BD] text-xs opacity-70">
              Precision-built STL files for clean prints.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-pirulen text-[#ADB5BD] text-xs tracking-wider mb-3">
              NAVIGATION
            </h4>
            <nav className="flex flex-col gap-2">
              <Link
                href="/"
                className="text-[#ADB5BD] text-xs opacity-70 hover:opacity-100 transition-opacity"
              >
                Home
              </Link>
              <Link
                href="/shop"
                className="text-[#ADB5BD] text-xs opacity-70 hover:opacity-100 transition-opacity"
              >
                Shop
              </Link>
              <Link
                href="/about"
                className="text-[#ADB5BD] text-xs opacity-70 hover:opacity-100 transition-opacity"
              >
                About
              </Link>
            </nav>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-pirulen text-[#ADB5BD] text-xs tracking-wider mb-3">
              CONNECT
            </h4>
            <p className="text-[#ADB5BD] text-xs opacity-70">
              Coming soon
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-[rgba(173,181,189,0.15)] pt-6 text-center">
          <p className="text-[#ADB5BD] text-xs opacity-50">
            © {currentYear} Third Layer Co. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
