import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const signatureDishes = [
  { name: "Gold Leaf Wagyu", desc: "48-hour sous vide A5 wagyu, truffle jus, 24k gold leaf" },
  { name: "Amber Sphere", desc: "Saffron consommé sphere, king crab, yuzu gel" },
  { name: "The Midnight Garden", desc: "Dark chocolate soil, edible flowers, passion fruit" },
];

const ChefSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const els = sectionRef.current.querySelectorAll(".anim-item");
    gsap.fromTo(
      els,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      }
    );
  }, []);

  return (
    <section ref={sectionRef} className="section-padding relative z-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <p className="anim-item font-body text-xs uppercase tracking-[0.3em] text-gold">
            The Artisan
          </p>
          <h2 className="anim-item mt-4 font-heading text-4xl font-semibold text-foreground md:text-5xl">
            Chef's <span className="text-gold-gradient">Table</span>
          </h2>
          <div className="anim-item gold-line mx-auto mt-6 w-24" />
        </div>

        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          {/* Chef visual */}
          <div className="anim-item flex items-center justify-center">
            <div className="glass-card relative flex h-96 w-80 flex-col items-center justify-center overflow-hidden rounded-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-gold/10 via-transparent to-gold-dark/5" />
              <div className="relative z-10 flex flex-col items-center gap-4">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gold/10">
                  <span className="font-heading text-5xl text-gold">👨‍🍳</span>
                </div>
                <h3 className="font-heading text-2xl text-foreground">
                  Chef Laurent Dubois
                </h3>
                <p className="font-body text-xs uppercase tracking-widest text-gold">
                  Executive Chef
                </p>
                <div className="gold-line w-16" />
                <p className="px-6 text-center font-body text-sm leading-relaxed text-muted-foreground">
                  Three decades of Michelin-starred mastery. Trained at Le Cordon Bleu, 
                  honed in the kitchens of Paris and Tokyo. Every plate is a canvas.
                </p>
              </div>
            </div>
          </div>

          {/* Signature dishes */}
          <div className="flex flex-col gap-6">
            <h3 className="anim-item font-heading text-2xl text-gold-light">
              Signature Creations
            </h3>
            {signatureDishes.map((dish) => (
              <div
                key={dish.name}
                className="anim-item glass-card-hover flex flex-col gap-2 p-6"
              >
                <h4 className="font-heading text-lg text-foreground">{dish.name}</h4>
                <p className="font-body text-sm text-muted-foreground">{dish.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChefSection;
