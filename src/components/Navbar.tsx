import { useEffect, useRef, useState } from "react";

const Navbar = () => {
  const navRef = useRef<HTMLElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          if (navRef.current) {
            if (window.scrollY > 50) {
              navRef.current.classList.add("glass-card");
            } else {
              navRef.current.classList.remove("glass-card");
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const sections = ["about", "menu", "gallery", "reservations", "location"];

  return (
    <>
      <nav
        ref={navRef}
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 transition-all duration-500"
      >
        <button
          onClick={() => scrollTo("hero")}
          className="font-heading text-2xl font-bold tracking-widest text-gold-light"
          data-cursor="Home"
        >
          DHAMI
        </button>
        <div className="hidden gap-8 md:flex">
          {sections.map((section) => (
            <button
              key={section}
              onClick={() => scrollTo(section)}
              className="font-body text-sm uppercase tracking-widest text-foreground/70 transition-colors duration-300 hover:text-gold-light"
              data-cursor="View"
            >
              {section}
            </button>
          ))}
        </div>
        <button
          onClick={() => scrollTo("reservations")}
          className="btn-outline-gold hidden text-xs md:block"
          data-cursor="Reserve"
        >
          Reserve
        </button>

        {/* Hamburger */}
        <button
          className="flex flex-col gap-1.5 md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
        >
          <span className={`block h-[2px] w-6 bg-gold-light transition-all duration-300 ${mobileOpen ? "translate-y-[5px] rotate-45" : ""}`} />
          <span className={`block h-[2px] w-6 bg-gold-light transition-all duration-300 ${mobileOpen ? "opacity-0" : ""}`} />
          <span className={`block h-[2px] w-6 bg-gold-light transition-all duration-300 ${mobileOpen ? "-translate-y-[5px] -rotate-45" : ""}`} />
        </button>
      </nav>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 bg-background/95 backdrop-blur-lg transition-all duration-500 md:hidden ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {sections.map((section) => (
          <button
            key={section}
            onClick={() => scrollTo(section)}
            className="font-heading text-3xl uppercase tracking-widest text-foreground/80 transition-colors hover:text-gold-light"
          >
            {section}
          </button>
        ))}
        <button
          onClick={() => scrollTo("reservations")}
          className="btn-primary-gold mt-4"
        >
          Reserve a Table
        </button>
      </div>
    </>
  );
};

export default Navbar;
