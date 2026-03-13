import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const galleryImages = [
  { title: "The Main Hall", desc: "Candlelit elegance" },
  { title: "Chef's Table", desc: "Intimate 8-seat experience" },
  { title: "Wine Cellar", desc: "Over 500 curated labels" },
  { title: "Private Dining", desc: "Bespoke events" },
  { title: "The Bar", desc: "Craft cocktails" },
  { title: "Garden Terrace", desc: "Al fresco dining" },
];

const colors = [
  "from-gold/20 to-gold-dark/10",
  "from-primary/20 to-gold/10",
  "from-gold-dark/20 to-background",
  "from-gold/15 to-primary/10",
  "from-gold-light/15 to-gold-dark/10",
  "from-primary/15 to-gold/15",
];

const GallerySection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [lightbox, setLightbox] = useState<number | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const items = sectionRef.current.querySelectorAll(".gallery-item");
    gsap.fromTo(
      items,
      { opacity: 0, scale: 0.9 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.5,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      }
    );
  }, []);

  return (
    <>
      <section id="gallery" ref={sectionRef} className="section-padding relative z-10">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 text-center">
            <p className="font-body text-xs uppercase tracking-[0.3em] text-gold">
              Visual Journey
            </p>
            <h2 className="mt-4 font-heading text-4xl font-semibold text-foreground md:text-5xl">
              Our <span className="text-gold-gradient">Spaces</span>
            </h2>
            <div className="gold-line mx-auto mt-6 w-24" />
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {galleryImages.map((img, i) => (
              <button
                key={img.title}
                onClick={() => setLightbox(i)}
                className="gallery-item glass-card group relative aspect-[4/3] overflow-hidden transition-all duration-500 hover:scale-[1.02]"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${colors[i]}`} />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 opacity-80 transition-opacity group-hover:opacity-100">
                  <div className="font-heading text-3xl text-gold/40">✦</div>
                  <h3 className="font-heading text-lg text-foreground">
                    {img.title}
                  </h3>
                  <p className="font-body text-xs text-muted-foreground">
                    {img.desc}
                  </p>
                </div>
                <div className="pointer-events-none absolute inset-0 border border-gold/0 transition-all duration-500 group-hover:border-gold/20" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background/90 backdrop-blur-md"
          onClick={() => setLightbox(null)}
        >
          <div className="glass-card mx-4 max-w-lg p-12 text-center" onClick={(e) => e.stopPropagation()}>
            <div className="mb-6 font-heading text-5xl text-gold/50">✦</div>
            <h3 className="font-heading text-3xl text-foreground">
              {galleryImages[lightbox].title}
            </h3>
            <p className="mt-3 font-body text-muted-foreground">
              {galleryImages[lightbox].desc}
            </p>
            <button
              onClick={() => setLightbox(null)}
              className="btn-outline-gold mt-8 text-xs"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default GallerySection;
