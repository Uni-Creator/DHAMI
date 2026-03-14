import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const reviews = [
  {
    name: "Rakshit D",
    text: "We had been there with family. The Nalli Ghosh Biryani that we ordered was tasty. The ambience and food in whole was good.",
    stars: 5,
    title: "Amazing Time",
  },
  {
    name: "Sagar Salimath",
    text: "This place sevres best non-veg and veg starters, the biryani was very delicious. The golden prawns were on point.",
    stars: 5,
    title: "Delicious Starters",
  },
  {
    name: "Payal Gumte",
    text: "Amazing Mutton Biriyani and loved the prawns chilli garlic. Mutton was tender and flavourful. Highly recommended!",
    stars: 5,
    title: "Highly Recommended",
  },
  {
    name: "Omkar Acharekar",
    text: "Very authentic Punjabi butter chicken and daal-makhni, prompt staff and quick service. Overall highly suggested.",
    stars: 5,
    title: "Authentic & Quick",
  },
];

const TestimonialsSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!sectionRef.current) return;
    gsap.fromTo(
      sectionRef.current.querySelectorAll(".anim-item"),
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      }
    );
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setActive((a) => (a + 1) % reviews.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section ref={sectionRef} className="section-padding relative z-10">
      <div className="mx-auto max-w-4xl">
        <div className="mb-16 text-center">
          <p className="anim-item font-body text-xs uppercase tracking-[0.3em] text-gold">
            Guest Voices
          </p>
          <h2 className="anim-item mt-4 font-heading text-4xl font-semibold text-foreground md:text-5xl">
            What They <span className="text-gold-gradient">Say</span>
          </h2>
          <div className="anim-item gold-line mx-auto mt-6 w-24" />
        </div>

        {/* Carousel */}
        <div className="anim-item glass-card relative overflow-hidden p-8 md:p-12">
          <div className="absolute right-8 top-8 font-heading text-6xl text-gold/10">❝</div>
          <div className="relative min-h-[200px]">
            {reviews.map((review, i) => (
              <div
                key={i}
                className={`absolute inset-0 flex flex-col gap-4 transition-all duration-700 ${
                  i === active ? "translate-x-0 opacity-100" : i < active ? "-translate-x-full opacity-0" : "translate-x-full opacity-0"
                }`}
              >
                <div className="flex gap-1">
                  {Array.from({ length: review.stars }).map((_, s) => (
                    <span key={s} className="text-gold">★</span>
                  ))}
                </div>
                <h3 className="font-heading text-xl text-foreground">{review.title}</h3>
                <p className="font-body leading-relaxed text-muted-foreground italic">
                  "{review.text}"
                </p>
                <p className="mt-2 font-heading text-sm text-gold-light">
                  — {review.name}
                </p>
              </div>
            ))}
          </div>

          {/* Dots */}
          <div className="mt-8 flex justify-center gap-3">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === active ? "w-8 bg-gold" : "w-2 bg-gold/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
