"use client";

import Link from "next/link";
import { Button } from "./Button";

export function Hero() {
  return (
    <section className="w-full bg-[#132A13] py-24 md:py-32 px-6">
      <div className="max-w-[1200px] mx-auto text-center">
        <h1 className="text-5xl md:text-6xl font-pirulen text-[#ADB5BD] mb-6 tracking-wider">
          ENGINEERED FOR CLEAN PRINTS
        </h1>

        <p className="text-lg md:text-xl text-[#ADB5BD] opacity-80 mb-10 max-w-3xl mx-auto leading-relaxed">
          Precision-built STL files for reliable results. Digital files designed
          for makers who care about detail.
        </p>

        <Link href="/shop">
          <Button>BROWSE COLLECTION</Button>
        </Link>
      </div>
    </section>
  );
}
