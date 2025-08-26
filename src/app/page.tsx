import FeaturedBooks from "@/components/Featuredbooks";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import MostReadBooks from "@/components/MostReadbooks";
import { Testimonials } from "@/components/Testimonial";
import Image from "next/image";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 bg-gray-100 dark:bg-gray-900">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
       <HeroSection />
       <FeaturedBooks />
       <MostReadBooks />
       <Testimonials />
       <Footer />
      </main>
    </div>
  );
}

