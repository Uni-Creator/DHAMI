import { useEffect, useState, useCallback } from "react";
import Lenis from "lenis";
import RestaurantScene from "../scene/RestaurantScene";
import Navbar from "../components/Navbar";
import HeroOverlay from "../components/HeroOverlay";
import AboutSection from "../components/AboutSection";
import MenuSection from "../components/MenuSection";
import ChefSection from "../components/ChefSection";
import GallerySection from "../components/GallerySection";
import TestimonialsSection from "../components/TestimonialsSection";
import AwardsMarquee from "../components/AwardsMarquee";
import ReservationSection from "../components/ReservationSection";
import Footer from "../components/Footer";
import LoadingScreen from "../components/LoadingScreen";
import CustomCursor from "../components/CustomCursor";
import ScrollProgress from "../components/ScrollProgress";

const Index = () => {
  const [loaded, setLoaded] = useState(false);

  const onLoadComplete = useCallback(() => setLoaded(true), []);

  // Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId: number;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-background">
      {!loaded && <LoadingScreen onComplete={onLoadComplete} />}
      <CustomCursor />
      <ScrollProgress />

      {/* 3D Canvas */}
      <RestaurantScene />

      {/* UI Layer */}
      <div className="relative z-10">
        <Navbar />
        <HeroOverlay />
        <div className="relative bg-background/95 backdrop-blur-none md:backdrop-blur-sm">
          <AboutSection />
          <AwardsMarquee />
          <MenuSection />
          <ChefSection />
          <GallerySection />
          <TestimonialsSection />
          <ReservationSection />
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default Index;
