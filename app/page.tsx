import Hero from "@/app/componants/Hero";
import Features from "@/app/componants/Features";
import Testimonials from "@/app/componants/Testimonials";
import Pricing from "@/app/componants/Pricing";
import Footer from "@/app/componants/Footer";

export default function Home() {
  return (
    <div>
      <Hero />
      <Features />
      <Testimonials />
      <Pricing />
      <Footer />
    </div>
  );
}
