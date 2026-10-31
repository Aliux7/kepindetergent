"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <header
      className={`w-full fixed top-0 z-50 bg-white/10 backdrop-blur-md border-b border-black/5 ${
        isOpen ? "h-full" : ""
      }`}
    >
      <div className="px-4 sm:px-6 lg:px-20 xl:px-32 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logo.png"
            alt="Logo"
            width={120}
            height={32}
            className="object-contain"
            priority
          />
        </Link>

        <nav className="flex items-center gap-4 sm:gap-6 lg:gap-8">
          <Link
            href="/"
            className="hidden lg:block text-sm sm:text-base uppercase tracking-wide text-black/70 hover:text-black transition"
          >
            Beranda
          </Link>

          <Link
            href="/products"
            className="hidden lg:block text-sm sm:text-base uppercase tracking-wide text-black/70 hover:text-black transition"
          >
            Produk
          </Link>

          <Link
            href="#about-us"
            className="hidden lg:block text-sm sm:text-base uppercase tracking-wide text-black/70 hover:text-black transition"
          >
            tentang kami
          </Link>

          <Link href="https://api.whatsapp.com/send?phone=6285117031653">
            <button className="cursor-pointer px-4 sm:px-6 py-2 text-sm sm:text-base flex justify-between items-center gap-2 uppercase tracking-wide border border-black text-black hover:bg-black/80 hover:text-white transition rounded-none">
              <FaWhatsapp className="size-5" />
              Hubungi Kami
            </button>
          </Link>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden py-2 hover:bg-muted rounded-sm transition-colors"
          >
            {isOpen ? <X className="size-7" /> : <Menu className="size-7" />}
          </button>
        </nav>
      </div>
      {isOpen && (
        <div className="lg:hidden border-t border-border ">
          <div className="px-4 space-y-3">
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className="block border-b border-gray-400 p-5 text-sm sm:text-lg text-black transition-colors hover:bg-black/10 active:bg-black/10"
            >
              Beranda
            </Link>
            <Link
              href="/products"
              onClick={() => setIsOpen(false)}
              className="block border-b border-gray-400 p-5 text-sm sm:text-lg text-black transition-colors hover:bg-black/10 active:bg-black/10"
            >
              Produk
            </Link>
            <Link
              href="/#about-us"
              onClick={() => setIsOpen(false)}
              className="block border-b border-gray-400 p-5 text-sm sm:text-lg text-black transition-colors hover:bg-black/10 active:bg-black/10"
            >
              Tentang Kami
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
