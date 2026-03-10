import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const HeroOverlay = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const btnsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    // Parallax layers at different speeds
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 1,
      },
    });

    if (titleRef.current) tl.to(titleRef.current, { y: -80, ease: "none" }, 0);
    if (subtitleRef.current) tl.to(subtitleRef.current, { y: -40, ease: "none" }, 0);
    if (btnsRef.current) tl.to(btnsRef.current, { y: -20, ease: "none" }, 0);

    // Entrance animation
    const entranceTl = gsap.timeline({ delay: 1.5 });
    if (titleRef.current) {
      entranceTl.fromTo(titleRef.current, { opacity: 0, y: 40, scale: 0.95 }, { opacity: 1, y: 0, scale: 1, duration: 1.2, ease: "power3.out" });
    }
    if (subtitleRef.current) {
      entranceTl.fromTo(subtitleRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }, "-=0.6");
    }
    if (btnsRef.current) {
      entranceTl.fromTo(btnsRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, "-=0.4");
    }
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-screen items-center justify-center"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/40 via-background/20 to-background" />

      <div className="relative z-10 flex flex-col items-center gap-8 px-6 text-center">
        <div className="gold-line w-16 opacity-60" />
        <p className="font-body text-xs uppercase tracking-[0.4em] text-muted-foreground">
          Authentic Indian Cuisine
        </p>
        <h1
          ref={titleRef}
          className="font-heading text-6xl font-bold leading-tight tracking-wide sm:text-7xl md:text-8xl lg:text-9xl"
        >
          <span className="text-gold-gradient">DHAMI</span>
        </h1>
        <p
          ref={subtitleRef}
          className="max-w-lg font-body text-base leading-relaxed text-foreground/70 md:text-lg"
        >
          A sensory journey through the rich, diverse flavors of India. Experience the best vegetarian and non-vegetarian delicacies in a beautiful ambiance.
        </p>
        <div ref={btnsRef} className="mt-4 flex flex-wrap justify-center gap-4">
          <button
            onClick={() => scrollTo("reservations")}
            className="btn-primary-gold"
            data-cursor="Reserve"
          >
            Reserve a Table
          </button>
          <button
            onClick={() => scrollTo("menu")}
            className="btn-outline-gold"
            data-cursor="Explore"
          >
            View Menu
          </button>
        </div>
        <div className="gold-line mt-8 w-16 opacity-60" />
      </div>

      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroOverlay;
