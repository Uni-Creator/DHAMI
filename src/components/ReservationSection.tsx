import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ReservationSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    contact: "",
    date: "",
    time: "",
    guests: "2",
    notes: "",
  });

  useEffect(() => {
    if (!sectionRef.current) return;
    const els = sectionRef.current.querySelectorAll(".anim-item");
    gsap.fromTo(
      els,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      }
    );
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClasses =
    "w-full rounded-lg border border-border bg-input px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/50 transition-all duration-300";

  return (
    <section id="reservations" ref={sectionRef} className="section-padding relative z-10">
      <div className="mx-auto max-w-2xl">
        <div className="mb-12 text-center">
          <p className="anim-item font-body text-xs uppercase tracking-[0.3em] text-gold">
            Join Us
          </p>
          <h2 className="anim-item mt-4 font-heading text-4xl font-semibold text-foreground md:text-5xl">
            Make a{" "}
            <span className="text-gold-gradient">Reservation</span>
          </h2>
          <div className="anim-item gold-line mx-auto mt-6 w-24" />
        </div>

        {submitted ? (
          <div className="anim-item glass-card flex flex-col items-center gap-6 p-12 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gold/20">
              <span className="font-heading text-2xl text-gold">✓</span>
            </div>
            <h3 className="font-heading text-2xl text-foreground">
              Reservation Confirmed
            </h3>
            <p className="font-body text-muted-foreground">
              Thank you, {form.name}. We look forward to welcoming you on{" "}
              {form.date} at {form.time} for a party of {form.guests}. A confirmation has been sent to {form.contact}.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                setForm({ name: "", contact: "", date: "", time: "", guests: "2", notes: "" });
              }}
              className="btn-outline-gold text-xs"
            >
              Make Another
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="anim-item glass-card flex flex-col gap-5 p-8 md:p-12">
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block font-body text-xs uppercase tracking-wider text-muted-foreground">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={inputClasses}
                />
              </div>
              <div>
                <label className="mb-2 block font-body text-xs uppercase tracking-wider text-muted-foreground">
                  Email / Phone Number
                </label>
                <input
                  type="text"
                  required
                  placeholder="For confirmation"
                  value={form.contact}
                  onChange={(e) => setForm({ ...form, contact: e.target.value })}
                  className={inputClasses}
                />
              </div>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block font-body text-xs uppercase tracking-wider text-muted-foreground">
                  Date
                </label>
                <input
                  type="date"
                  required
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className={inputClasses}
                />
              </div>
              <div>
                <label className="mb-2 block font-body text-xs uppercase tracking-wider text-muted-foreground">
                  Time
                </label>
                <select
                  required
                  value={form.time}
                  onChange={(e) => setForm({ ...form, time: e.target.value })}
                  className={inputClasses}
                >
                  <option value="">Select time</option>
                  {["18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00", "21:30"].map(
                    (t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    )
                  )}
                </select>
              </div>
            </div>
            <div>
              <label className="mb-2 block font-body text-xs uppercase tracking-wider text-muted-foreground">
                Number of Guests
              </label>
              <select
                value={form.guests}
                onChange={(e) => setForm({ ...form, guests: e.target.value })}
                className={inputClasses}
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <option key={n} value={String(n)}>
                    {n} {n === 1 ? "Guest" : "Guests"}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-2 block font-body text-xs uppercase tracking-wider text-muted-foreground">
                Special Requests
              </label>
              <textarea
                rows={3}
                placeholder="Dietary requirements, celebrations..."
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                className={inputClasses + " resize-none"}
              />
            </div>
            <button type="submit" className="btn-primary-gold mt-4">
              Confirm Reservation
            </button>
          </form>
        )}
      </div>
    </section>
  );
};

export default ReservationSection;
