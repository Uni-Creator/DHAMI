const awards = [
  "★ MICHELIN ★★",
  "THE NEW YORK TIMES",
  "EATER AWARD 2024",
  "JAMES BEARD FINALIST",
  "WORLD'S 50 BEST",
  "ZAGAT EXCEPTIONAL",
  "CONDÉ NAST TRAVELER",
  "FOOD & WINE BEST NEW",
];

const AwardsMarquee = () => {
  return (
    <div className="relative z-10 overflow-hidden border-y border-border/30 py-6">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...awards, ...awards].map((award, i) => (
          <span
            key={i}
            className="mx-8 inline-block font-heading text-sm uppercase tracking-[0.3em] text-gold/40"
          >
            {award}
          </span>
        ))}
      </div>
    </div>
  );
};

export default AwardsMarquee;
