import Link from "next/link";
import React from "react";
import { Button } from "../ui/button";

const HeroSection = () => {
  return (
    <section className="h-screen relative overflow-hidden top-0 right-0 w-full flex justify-end items-start">
      <div className="lg:w-2/3 relative">
        <img
          src="/hero_background.jpg"
          className="relative z-0 h-screen object-cover w-full"
        />

        <div className="absolute inset-0 bg-linear-to-br from-transparent via-white/80 to-transparent lg:bg-linear-to-r lg:from-white lg:via-white/10 lg:to-transparent z-10"></div>
      </div>
      <div className="absolute lg:left-0 w-full h-full px-4 sm:px-6 lg:px-20 xl:px-32 flex flex-col justify-center items-center lg:items-start z-10 bg-linear-to-t from-white via-transparent to-transparent">
        <p className="text-sm text-black/70 tracking-widest font-light uppercase mx-1">
          Pure Essentials
        </p>
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-light leading-tight text-center lg:text-start tracking-tighter text-black text-balance capitalize mb-3">
          Tingkatkan standar <br />
          kebersihan Anda.
        </h1>

        <p className="text-xl text-black/80 leading-relaxed font-light text-center lg:text-start text-pretty max-w-lg mb-3 mx-1">
          Produk pembersih premium yang dirancang dengan presisi. Rasakan
          kemewahan dalam setiap kebersihan.
        </p>

        <div className="flex gap-4 pt-6 mx-1">
          <Link href="/products">
            <Button
              size="lg"
              className="bg-white/50 border border-black hover:bg-black/80 hover:text-white text-black cursor-pointer px-8 rounded-none font-light tracking-wide uppercase text-sm sm:text-base"
            >
              Belanja Sekarang
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
