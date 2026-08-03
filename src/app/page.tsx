import Hero from "@/components/home/Hero";
import ServicesGrid from "@/components/home/ServicesGrid";
import Process from "@/components/home/Process";
import FeaturedWork from "@/components/home/FeaturedWork";
import Testimonials from "@/components/home/Testimonials";
import PricingTeaser from "@/components/home/PricingTeaser";
import CTASection from "@/components/home/CTASection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesGrid />
      <Process />
      <FeaturedWork />
      <Testimonials />
      <PricingTeaser />
      <CTASection />
    </>
  );
}
