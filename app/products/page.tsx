"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const products = [
  {
    id: 1,
    name: "Sabun Cuci Piring - Jeruk Nipis",
    category: "dish-soap",
    size: "5000 ML",
    scent: "Jeruk Nipis (Lime)",
    image: "/product/product_1.jpg",
    color: "from-emerald-50",
  },
  {
    id: 2,
    name: "Sabun Cuci Piring - Jeruk Nipis",
    category: "dish-soap",
    size: "1000 ML",
    scent: "Jeruk Nipis (Lime)",
    image: "/product/product_2.jpg",
    color: "from-emerald-50",
  },
  {
    id: 3,
    name: "Sabun Cuci Piring - Jeruk Nipis",
    category: "dish-soap",
    size: "450 ML",
    scent: "Jeruk Nipis (Lime)",
    image: "/product/product_3.jpg",
    color: "from-emerald-50",
  },
  {
    id: 4,
    name: "Sabun Cuci Tangan - Strawberry",
    category: "hand-wash",
    size: "250 ML",
    scent: "Strawberry",
    image: "/product/product_4.jpg",
    color: "from-rose-50",
  },
  {
    id: 5,
    name: "Sabun Cuci Tangan - Strawberry",
    category: "hand-wash",
    size: "1000 ML",
    scent: "Strawberry",
    image: "/product/product_5.jpg",
    color: "from-rose-50",
  },
  {
    id: 6,
    name: "Sabun Cuci Tangan - Strawberry",
    category: "hand-wash",
    size: "5000 ML",
    scent: "Strawberry",
    image: "/product/product_6.jpg",
    color: "from-rose-50",
  },
  {
    id: 7,
    name: "Detergen Laundry - Sakura",
    category: "laundry-detergent",
    size: "1000 ML",
    scent: "Sakura",
    image: "/product/product_7.jpg",
    color: "from-sky-50",
  },
  {
    id: 8,
    name: "Detergen Laundry - Sakura",
    category: "laundry-detergent",
    size: "5000 ML",
    scent: "Sakura",
    image: "/product/product_8.jpg",
    color: "from-sky-50",
  },
];

const categories = [
  { id: "all", label: "Semua Produk" },
  { id: "dish-soap", label: "Sabun Cuci Piring" },
  { id: "hand-wash", label: "Sabun Cuci Tangan" },
  { id: "laundry-detergent", label: "Deterjen Laundry" },
];

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProducts =
    activeCategory === "all"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <div className="bg-background px-4 sm:px-6 lg:px-20 xl:px-32">
      <section className="pt-24 pb-7 border-b border-gray-200">
        <h1 className="text-5xl md:text-6xl font-light text-foreground mb-4 text-balance">
          Produk Kami
        </h1>
        <p className="text-lg text-muted-foreground font-light text-pretty px-0.5">
          Pilihan kebersihan terbaik dengan sentuhan premium.
        </p>
      </section>

      <section className="py-7 border-b border-gray-200">
        <div className="flex flex-wrap gap-3">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-6 py-2 text-sm font-light rounded-none transition duration-300 border ${
                activeCategory === cat.id
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-transparent text-foreground border-gray-200 hover:border-primary/50"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      <section className="py-7 md:py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group bg-white border border-gray-200 rounded-none overflow-hidden hover:border-primary/30 transition duration-300"
            >
              <div
                className={`relative h-72 bg-linear-to-br ${product.color} to-background flex items-center justify-center overflow-hidden`}
              >
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-contain xl:object-cover scale-101"
                />
              </div>

              <div className="p-6">
                <div className="text-xs text-muted-foreground font-light tracking-wide uppercase mb-2">
                  {product.size}
                </div>
                <h3 className="text-base font-light text-foreground mb-1 line-clamp-2">
                  {product.name}
                </h3>
                <p className="text-sm text-muted-foreground font-light mb-4">
                  {product.scent}
                </p>

                <Link href="https://api.whatsapp.com/send?phone=6285117031653">
                  <Button
                    size="lg"
                    className="w-full bg-white/50 border border-black hover:bg-black/80 hover:text-white text-black cursor-pointer px-8 rounded-none font-light tracking-wide uppercase text-sm sm:text-base"
                  >
                    Belanja Produk
                    <ArrowRight
                      size={14}
                      className="group-hover/btn:translate-x-1 transition"
                    />
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
