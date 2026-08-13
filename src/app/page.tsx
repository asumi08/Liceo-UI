import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import Marquee from "@/components/landing/Marquee";
import About from "@/components/landing/About";
import Footer from "@/components/landing/Footer";
import ShopPreview from "@/components/shop/ShopPreview";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Marquee />
        <About />
        <ShopPreview />
      </main>
      <Footer />
    </>
  );
}
