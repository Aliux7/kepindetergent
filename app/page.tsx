import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Leaf, Layers3, CheckCircle, Award, ArrowRight } from "lucide-react";
import HeroSection from "@/components/home/HeroSection";
import CategorySection from "@/components/home/CategorySection";
import WhyUsSection from "@/components/home/WhyUsSection";
import AboutUsSection from "@/components/home/AboutUsSection";

export default function Home() {
  return (
    <div className="bg-white">
      <HeroSection />
      <CategorySection />
      <WhyUsSection />
      <AboutUsSection />
    </div>
  );
}
