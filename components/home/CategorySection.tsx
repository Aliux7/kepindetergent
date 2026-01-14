import { ArrowRight } from "lucide-react";
import Link from "next/link"; 

const CategorySection = () => {
  return (
    <section className="bg-white px-4 sm:px-6 lg:px-20 xl:px-32 py-24 md:py-32 border-muted "> 
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-light text-foreground mb-4 text-balance">
            Kategori Produk
          </h2>
          <p className="text-muted-foreground font-light">
            Solusi berkualitas untuk setiap kebutuhan kebersihan
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 lg:gap-8 xl:gap-12">
          <div className="group relative bg-white rounded-none p-0 border-2 hover:border-emerald-500 transition duration-500 hover:shadow-lg hover:-translate-y-1">
            <div className="h-96 md:h-120 bg-linear-to-br from-emerald-100 via-emerald-50 to-background flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>
              <img src="/category_1.png" className="object-cover h-full w-full" />
            </div>
            <div className="p-6 xl:p-8 pt-24 absolute bottom-0 bg-linear-to-t from-emerald-200/90 via-emerald-100/90 to-transparent w-full">
              <h3 className="text-xl text-emerald-800 font-semibold mb-3">
                Sabun Cuci Piring
              </h3>
              <p className="text-sm text-emerald-700 font-light mb-6 leading-relaxed">
                Formula lembut namun efektif dengan aroma jeruk nipis alami
              </p>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 text-emerald-800 hover:gap-3 text-sm sm:text-base font-light hover:text-emerald-600 transition-all duration-300"
              >
                Lihat Produk <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div className="group relative bg-white rounded-none p-0 border-2 hover:border-rose-500 transition duration-500 hover:shadow-lg hover:-translate-y-1">
            <div className="h-96 md:h-120 bg-linear-to-br from-emerald-100 via-emerald-50 to-background flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>
              <img src="/category_2.png" className="object-cover h-full w-full" />
            </div>
            <div className="p-6 xl:p-8 pt-24 absolute bottom-0 bg-linear-to-t from-rose-200/90 via-rose-100/90 to-transparent w-full">
              <h3 className="text-xl text-rose-800 font-semibold mb-3">
                Sabun Cuci Tangan
              </h3>
              <p className="text-sm text-rose-700 font-light mb-6 leading-relaxed">
                Perawatan melembapkan dengan aroma stroberi yang menyenangkan
              </p>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 text-rose-800 hover:gap-3 text-sm sm:text-base font-light hover:text-rose-600 transition-all duration-300"
              >
                Lihat Produk <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div className="group relative bg-white rounded-none p-0 border-2 hover:border-sky-500 transition duration-500 hover:shadow-lg hover:-translate-y-1">
            <div className="h-96 md:h-120 bg-linear-to-br from-emerald-100 via-emerald-50 to-background flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>
              <img src="/category_3.png" className="object-cover h-full w-full" />
            </div>
            <div className="p-6 xl:p-8 pt-24 absolute bottom-0 bg-linear-to-t from-sky-200/90 via-sky-100/90 to-transparent w-full">
              <h3 className="text-xl text-sky-800 font-semibold mb-3">
                Deterjen Laundry
              </h3>
              <p className="text-sm text-sky-700 font-light mb-6 leading-relaxed">
                Pembersih pakaian dengan performa maksimal dan aroma sakura yang
                tahan lama
              </p>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 text-sky-800 hover:gap-3 text-sm sm:text-base font-light hover:text-sky-600 transition-all duration-300"
              >
                Lihat Produk <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div> 
    </section>
  );
};

export default CategorySection;
