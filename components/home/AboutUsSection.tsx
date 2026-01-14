import Link from "next/link";
import React from "react";

const AboutUsSection = () => {
  return (
    <section
      id="about-us"
      className=" bg-white px-4 sm:px-6 lg:px-20 xl:px-32 py-32 md:py-40 text-black overflow-hidden text-center"
    >
      <p className="text-sm tracking-widest uppercase text-black/60 mb-4 font-light">
        Tentang Kami
      </p>

      <h2 className="text-5xl sm:text-6xl lg:text-7xl font-light text-black mb-8 text-balance leading-tight">
        Produk kebersihan premium <br className="hidden lg:block" />
        yang dirancang dengan presisi
      </h2>

      <p className="text-xl text-black/80 mb-6  mx-auto font-light text-pretty leading-relaxed">
        Kami percaya bahwa kebersihan bukan sekadar rutinitas, melainkan bagian
        dari gaya hidup. Berdiri sejak 2025, kami berkomitmen untuk menghadirkan
        produk kebersihan berkualitas tinggi yang dibuat dengan standar terbaik,
        formulasi yang aman, dan desain yang elegan. Dengan mengutamakan
        efektivitas, kenyamanan, dan estetika, kami menghadirkan solusi
        kebersihan yang tidak hanya bekerja dengan baik, tetapi juga
        meningkatkan pengalaman Anda dalam merawat ruang dan barang berharga.
      </p>

      <div className="flex items-center justify-center gap-4">
        <Link href="/products">
          <button className="cursor-pointer px-6 py-2 text-sm sm:text-base flex justify-between items-center gap-2 uppercase tracking-wide border border-black text-black hover:bg-black/80 hover:text-white transition rounded-none">
            Belanja Sekarang
          </button>
        </Link>
      </div>
    </section>
  );
};

export default AboutUsSection;
