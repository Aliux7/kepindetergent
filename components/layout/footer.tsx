"use client";

import Link from "next/link";
import { Mail, Phone, MapPin, ShoppingBag } from "lucide-react";
import Image from "next/image";

export default function Footer() {
  return (
    <footer 
      className="bg-gray-200 text-black pt-16 pb-10 px-4 sm:px-6 lg:px-20 xl:px-32"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12 items-start">
        {/* Contact & Brand Section */}
        <div className="space-y-8">
          {/* Brand */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Image
                src="/logo.png"
                alt=""
                width={120}
                height={32}
                className=""
              />
            </div>
            <p className="text-sm text-black/60 leading-relaxed max-w-xs">
              Kebersihan premium yang dirancang dengan presisi sejak 2025.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-base tracking-widest uppercase text-black mb-4 font-medium">
              Tentang Kami
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3 text-black/70 hover:text-black transition-colors">
                <MapPin className="w-5 h-5 shrink-0 mt-0.5" />
                <span>
                  Jl. Raya Jelidro, Desa/Kelurahan Sambikerep, <br /> Kec.
                  Sambikerep, Kota Surabaya, Provinsi Jawa Timur
                </span>
              </li>
              <li className="flex items-start gap-3 text-black/70 hover:text-black transition-colors">
                <Phone className="w-5 h-5 shrink-0 mt-0.5" />
                <a href="https://api.whatsapp.com/send?phone=6285117031653">
                  +6285117031653
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="rounded-lg overflow-hidden shadow-lg h-64 md:h-72">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3957.770485270158!2d112.65701067499978!3d-7.266939592739973!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd7fe79e042d0df%3A0x3349ed3308d7be5a!2sJl.%20Raya%20Jelidro%2C%20Surabaya%2C%20Jawa%20Timur!5e0!3m2!1sen!2sid!4v1768420689248!5m2!1sen!2sid"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>

      <div className="border-t border-black/20 pt-8">
        <div className="flex flex-col md:flex-row justify-center items-center gap-4 text-sm text-black/60">
          <p>&copy; 2025-2026 Kepin. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
