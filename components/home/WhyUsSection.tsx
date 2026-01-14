import { Award, CheckCircle, Layers3, Leaf } from "lucide-react";

const WhyUsSection = () => {
  return (
    <section className="px-4 sm:px-6 lg:px-20 xl:px-32 py-24 md:py-32 bg-white">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-light text-foreground mb-4 text-balance">
          Kenapa KEPIN?
        </h2>
        <p className="text-lg text-muted-foreground font-light max-w-xl mx-auto">
          Perpaduan bahan alami, performa tinggi, dan kualitas premium
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 xl:gap-8">
        <div className="text-center border-0 hover:border p-10 border-emerald-500 bg-linear-to-br from-emerald-300 via-emerald-100 to-emerald-100">
          <div className="flex justify-center mb-4">
            <Leaf className="w-10 h-10 text-emerald-800" />
          </div>
          <div className="text-4xl font-light text-emerald-800 mb-3">100%</div>
          <h4 className="text-base font-light text-emerald-800 mb-2">
            Bahan Alami
          </h4>
          <p className="text-sm text-emerald-700 font-light">
            Formula aman untuk seluruh keluarga
          </p>
        </div>

        <div className="text-center border-0 hover:border p-10 border-violet-500 bg-linear-to-br from-violet-300 via-violet-100 to-violet-100">
          <div className="flex justify-center mb-4">
            <Layers3 className="w-10 h-10 text-violet-800" />
          </div>
          <div className="text-4xl font-light text-violet-800 mb-3">3</div>
          <h4 className="text-base font-light text-violet-800 mb-2">
            Lini Produk
          </h4>
          <p className="text-sm text-violet-700 font-light">
            Rangkaian lengkap untuk berbagai kebutuhan
          </p>
        </div>

        <div className="text-center border-0 hover:border p-10 border-sky-500 bg-linear-to-br from-sky-300 via-sky-100 to-violet-100">
          <div className="flex justify-center mb-4">
            <CheckCircle className="w-10 h-10 text-sky-800" />
          </div>
          <div className="text-4xl font-light text-sky-800 mb-3">Terbukti</div>
          <h4 className="text-base font-light text-sky-800 mb-2">Efektif</h4>
          <p className="text-sm text-sky-700 font-light">
            Dipercaya oleh ribuan keluarga
          </p>
        </div>

        <div className="text-center border-0 hover:border p-10 border-rose-500 bg-linear-to-br from-rose-300 via-rose-100 to-violet-100">
          <div className="flex justify-center mb-4">
            <Award className="w-10 h-10 text-rose-800" />
          </div>
          <div className="text-4xl font-light text-rose-800 mb-3">Premium</div>
          <h4 className="text-base font-light text-rose-800 mb-2">Kualitas</h4>
          <p className="text-sm text-rose-700 font-light">
            Melalui proses pengujian dan perhatian terbaik
          </p>
        </div>
      </div>
    </section>
  );
};

export default WhyUsSection;
