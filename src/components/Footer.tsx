import { MapPin, Clock, Phone, Mail, Instagram, Facebook, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative z-10 border-t border-border/10 bg-black/40 backdrop-blur-xl">
      {/* Decorative gradient line at top */}
      <div className="absolute left-0 right-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      
      <div className="section-padding mx-auto max-w-7xl px-4 py-24 sm:px-6">
        
        {/* Main Location & Info Section Grid */}
        <div id="location" className="mb-24 scroll-mt-24 grid gap-8 lg:grid-cols-12">
          
          {/* Info Cards (Hours & Contact) */}
          <div className="flex flex-col gap-6 lg:col-span-4 xl:col-span-5">
            {/* Header for Location Section */}
            <div className="mb-4">
              <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-gold/20 bg-gold/5 px-4 py-1.5 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 shadow-[0_0_8px_rgba(212,175,55,0.8)] rounded-full bg-gold animate-pulse"></span>
                <span className="font-body text-xs font-bold uppercase tracking-[0.2em] text-gold">
                  Visit Us
                </span>
              </div>
              <h2 className="font-heading text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                Location & <span className="bg-gradient-to-br from-gold via-gold-light to-amber-600 bg-clip-text text-transparent drop-shadow-sm">Hours</span>
              </h2>
            </div>

            {/* Hours Card */}
            <div className="group relative overflow-hidden rounded-3xl border border-white/5 bg-white/[0.02] p-8 backdrop-blur-md transition-all duration-500 hover:border-gold/20 hover:bg-white/[0.04] hover:shadow-[0_8px_32px_-8px_rgba(212,175,55,0.1)]">
              <div className="pointer-events-none absolute -right-10 -top-10 opacity-5 transition-opacity duration-500 group-hover:opacity-10">
                <Clock className="h-40 w-40 text-gold" />
              </div>
              <div className="mb-6 inline-flex rounded-2xl bg-gold/10 p-3.5 text-gold ring-1 ring-gold/20">
                <Clock className="h-6 w-6" />
              </div>
              <h4 className="mb-6 font-heading text-2xl font-semibold tracking-wide text-white">Opening Hours</h4>
              <div className="flex flex-col gap-4 font-body text-[15px] text-muted-foreground">
                <div className="flex items-center justify-between border-b border-white/5 pb-3 transition-colors group-hover:border-gold/10">
                  <span className="text-white/70">Tuesday – Thursday</span>
                  <span className="font-medium tracking-wide text-gold-light">18:00 – 23:00</span>
                </div>
                <div className="flex items-center justify-between border-b border-white/5 pb-3 transition-colors group-hover:border-gold/10">
                  <span className="text-white/70">Friday – Saturday</span>
                  <span className="font-medium tracking-wide text-gold-light">18:00 – 00:00</span>
                </div>
                <div className="flex items-center justify-between border-b border-white/5 pb-3 transition-colors group-hover:border-gold/10">
                  <span className="text-white/70">Sunday</span>
                  <span className="font-medium tracking-wide text-gold-light">17:00 – 22:00</span>
                </div>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-white/70">Monday</span>
                  <div className="inline-flex rounded-md bg-red-500/10 px-2 py-1">
                    <span className="font-semibold tracking-wider text-red-400 text-xs">CLOSED</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Card */}
            <div className="group relative overflow-hidden rounded-3xl border border-white/5 bg-white/[0.02] p-8 backdrop-blur-md transition-all duration-500 hover:border-gold/20 hover:bg-white/[0.04] hover:shadow-[0_8px_32px_-8px_rgba(212,175,55,0.1)]">
              <div className="pointer-events-none absolute -right-10 -top-10 opacity-5 transition-opacity duration-500 group-hover:opacity-10">
                <MapPin className="h-40 w-40 text-gold" />
              </div>
              <div className="mb-6 inline-flex rounded-2xl bg-gold/10 p-3.5 text-gold ring-1 ring-gold/20">
                <MapPin className="h-6 w-6" />
              </div>
              <h4 className="mb-6 font-heading text-2xl font-semibold tracking-wide text-white">Contact Info</h4>
              <div className="flex flex-col gap-5 font-body text-muted-foreground">
                <div className="flex items-start gap-4 group/item">
                  <div className="mt-1 rounded-full bg-white/5 p-1.5 transition-colors group-hover/item:bg-gold/10">
                    <MapPin className="h-4 w-4 shrink-0 text-gold/70 transition-colors group-hover/item:text-gold" />
                  </div>
                  <p className="max-w-[240px] leading-relaxed text-white/70 transition-colors group-hover/item:text-white/90">
                    survey 56/4, Plot no 5, Sedam Rd, Kalaburagi, Karnataka 585106
                  </p>
                </div>
                <div className="flex items-center gap-4 group/item">
                  <div className="rounded-full bg-white/5 p-1.5 transition-colors group-hover/item:bg-gold/10">
                    <Phone className="h-4 w-4 shrink-0 text-gold/70 transition-colors group-hover/item:text-gold" />
                  </div>
                  <a href="tel:08867131313" className="text-white/70 transition-colors hover:text-gold-light group-hover/item:text-white/90">
                    088671 31313
                  </a>
                </div>
                <div className="flex items-center gap-4 group/item">
                  <div className="rounded-full bg-white/5 p-1.5 transition-colors group-hover/item:bg-gold/10">
                    <Mail className="h-4 w-4 shrink-0 text-gold/70 transition-colors group-hover/item:text-gold" />
                  </div>
                  <a href="mailto:contact@dhamirestaurant.in" className="truncate text-white/70 transition-colors hover:text-gold-light group-hover/item:text-white/90">
                    contact@dhamirestaurant.in
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Map Section */}
          <div className="group relative min-h-[450px] overflow-hidden rounded-3xl border border-white/10 bg-white/5 lg:col-span-8 xl:col-span-7 xl:min-h-[600px]">
            {/* Map overlays for aesthetics */}
            <div className="pointer-events-none absolute inset-0 z-10 bg-black/20 mix-blend-multiply transition-colors duration-700 group-hover:bg-transparent" />
            <div className="pointer-events-none absolute inset-0 z-10 shadow-[inset_0_0_120px_40px_rgba(0,0,0,0.8)] ring-1 ring-inset ring-white/5" />
            <iframe
              src="https://maps.google.com/maps?q=17.3235017,76.8687447&hl=en&z=17&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full object-cover grayscale-[40%] transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
              title="Dhami Restaurant Location"
            ></iframe>
            
            {/* Overlay badge positioned over map */}
            <div className="absolute bottom-6 right-6 z-20 md:top-6 md:bottom-auto md:max-w-xs transform transition-transform duration-500 group-hover:-translate-y-2">
              <a 
                href="https://www.google.com/maps/place/DHAMI+RESTAURANT/@17.3235017,76.8661698,17z/data=!3m1!4b1!4m6!3m5!1s0x3bc8c1d4fc61b6b5:0x4e0681acba5100ca!8m2!3d17.3235017!4d76.8687447" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-black/70 p-4 backdrop-blur-xl transition-colors hover:border-gold/30 hover:bg-black/90"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold/20 shadow-inner">
                  <MapPin className="h-6 w-6 text-gold-light" />
                </div>
                <div>
                  <p className="font-heading text-base font-semibold text-white">Get Directions</p>
                  <p className="font-body text-sm text-gold-light/80">Open in Google Maps</p>
                </div>
              </a>
            </div>
          </div>

        </div>

        {/* Brand Footer Bottom */}
        <div className="relative overflow-hidden rounded-3xl border border-white/5 bg-white/[0.02] p-8 md:p-12">
          {/* Subtle background glow */}
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-gold/5 blur-[80px]" />
          
          <div className="relative z-10 flex flex-col items-center justify-between gap-10 md:flex-row md:items-start text-center md:text-left">
            <div className="max-w-md">
              <h3 className="font-heading text-4xl font-bold tracking-[0.15em] text-white">
                <span className="bg-gradient-to-r from-gold via-gold-light to-gold bg-clip-text text-transparent">DHAMI</span>
              </h3>
              <p className="mt-5 font-body text-sm leading-relaxed text-white/60">
                Experience the true essence of Indian cuisine. Bringing together a curated selection of vegetarian and non-vegetarian delicacies in a premium, elegant setting.
              </p>
            </div>
            
            <div className="flex flex-col items-center gap-8 md:items-end">
              <div className="flex gap-4">
                <a href="#" className="group flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:border-gold/30 hover:bg-gold/10 hover:text-gold-light hover:shadow-[0_8px_16px_-4px_rgba(212,175,55,0.2)]">
                  <Instagram className="h-5 w-5 transition-transform group-hover:scale-110" />
                </a>
                <a href="#" className="group flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:border-gold/30 hover:bg-gold/10 hover:text-gold-light hover:shadow-[0_8px_16px_-4px_rgba(212,175,55,0.2)]">
                  <Facebook className="h-5 w-5 transition-transform group-hover:scale-110" />
                </a>
                <a href="#" className="group flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:border-gold/30 hover:bg-gold/10 hover:text-gold-light hover:shadow-[0_8px_16px_-4px_rgba(212,175,55,0.2)]">
                  <Twitter className="h-5 w-5 transition-transform group-hover:scale-110" />
                </a>
              </div>
              <p className="font-body text-sm tracking-wide text-white/40">
                © {new Date().getFullYear()} Dhami Restaurant. All rights reserved.
              </p>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
