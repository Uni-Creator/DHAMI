import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { num: 4.7, suffix: "★", label: "Google Rating" },
  { num: 400, suffix: "+", label: "Happy Reviews" },
  { num: 100, suffix: "+", label: "Dishes" },
];

const AboutSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const counterRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!sectionRef.current) return;
    const els = sectionRef.current.querySelectorAll(".anim-item");
    gsap.fromTo(
      els,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      }
    );

    // Counter animations
    stats.forEach((stat, i) => {
      const el = counterRefs.current[i];
      if (!el) return;
      const obj = { val: 0 };
      gsap.to(obj, {
        val: stat.num,
        duration: 2,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 85%" },
        onUpdate: () => {
          el.textContent = `${Math.round(obj.val)}${stat.suffix}`;
        },
      });
    });
  }, []);

  return (
    <section id="about" ref={sectionRef} className="section-padding relative z-10">
      <div className="mx-auto grid max-w-6xl gap-16 md:grid-cols-2 md:items-center">
        <div className="flex flex-col gap-6">
          <p className="anim-item font-body text-xs uppercase tracking-[0.3em] text-gold">
            Our Story
          </p>
          <h2 className="anim-item font-heading text-4xl font-semibold leading-tight text-foreground md:text-5xl">
            A Legacy of{" "}
            <span className="text-gold-gradient">Culinary Excellence</span>
          </h2>
          <p className="anim-item font-body leading-relaxed text-muted-foreground">
            At DHAMI RESTAURANT, we invite you to experience the true essence of Indian cuisine. Bringing together a curated selection of vegetarian and non-vegetarian delicacies, our menu is designed to satisfy every craving.
          </p>
          <p className="anim-item font-body leading-relaxed text-muted-foreground">
            Every dish is a narrative — crafted carefully utilizing authentic spices, high-quality ingredients, and traditional cooking methods like our signature tandoor specialties and dum biryanis.
          </p>
          <div className="anim-item mt-4 grid grid-cols-3 gap-4">
            {stats.map((stat, i) => (
              <div key={stat.label} className="text-center">
                <div
                  ref={(el) => { counterRefs.current[i] = el; }}
                  className="font-heading text-2xl font-bold text-gold-light"
                >
                  0
                </div>
                <div className="font-body text-xs uppercase tracking-wider text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="anim-item flex items-center justify-center">
          <div className="glass-card relative flex h-80 w-80 items-center justify-center overflow-hidden rounded-full">
            <div className="absolute inset-0 bg-gradient-to-br from-gold/10 to-transparent" />
            <div className="text-center">
              <div className="font-heading text-6xl text-gold">✦</div>
              <p className="mt-4 font-heading text-lg italic text-foreground/70">
                Kalaburagi
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
