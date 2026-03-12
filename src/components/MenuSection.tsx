import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface MenuItem {
  name: string;
  description?: string;
  price: string;
}

interface MenuCategory {
  title: string;
  items: MenuItem[];
}

const menuData: MenuCategory[] = [
  {
    title: "Soups",
    items: [
      { name: "Veg Manchow Soup", price: "₹100" },
      { name: "Lemon Coriander Soup", price: "₹100" },
      { name: "Veg Hot N Sour Soup", price: "₹100" },
      { name: "Tomato Shorba", price: "₹100" },
      { name: "Sweet Corn Soup", price: "₹100" },
    ]
  },
  {
    title: "Quick Bites",
    items: [
      { name: "Roasted Papad", price: "₹35" },
      { name: "Fried Papad", price: "₹35" },
      { name: "Masala Papad", price: "₹45" },
      { name: "Masala Peanut", price: "₹55" },
      { name: "Roti Fry", price: "₹120" },
      { name: "French Fries", price: "₹150" },
      { name: "Garlic Fry", price: "₹120" },
      { name: "Peri Peri French Fries", price: "₹140" },
      { name: "Crispy Baby Corn", price: "₹150" },
      { name: "Gobi - 65 Dhaba Style", price: "₹220" },
      { name: "Boiled Vegetables", price: "₹180" },
      { name: "Green Peas Fry", price: "₹200" },
      { name: "Corn Fry", price: "₹160" },
    ]
  },
  {
    title: "Main Course",
    items: [
      { name: "Veg Kadai", price: "₹200" },
      { name: "Veg Kolhapuri", price: "₹200" },
      { name: "Veg Korma", price: "₹200" },
      { name: "Veg Maratha", price: "₹200" },
      { name: "Veg Kheema", price: "₹180" },
      { name: "Palak Paneer", price: "₹190" },
      { name: "Aloo Palak", price: "₹200" },
      { name: "Corn Palak", price: "₹210" },
      { name: "Plain Palak", price: "₹200" },
      { name: "Mushroom Masala", price: "₹180" },
      { name: "Kadai Mushroom", price: "₹220" },
      { name: "Babycorn Mushroom Masala", price: "₹220" },
      { name: "Dhingri Mutter", price: "₹220" },
      { name: "Babycorn Punjabi", price: "₹220" },
      { name: "Paneer Butter Masala", price: "₹220" },
      { name: "Paneer Lababdar", price: "₹220" },
      { name: "Paneer Tikka Masala", price: "₹220" },
      { name: "Kaju Paneer", price: "₹220" },
      { name: "Kadai Paneer", price: "₹220" },
      { name: "Methi Chaman", price: "₹200" },
      { name: "Paneer Kheema", price: "₹200" },
      { name: "Malai Kofta", price: "₹200" },
      { name: "Kaju Korma", price: "₹200" },
      { name: "Kaju Kadai", price: "₹200" },
    ]
  },
  {
    title: "Indian Breads",
    items: [
      { name: "Roti", price: "₹20" },
      { name: "Butter Roti", price: "₹25" },
      { name: "Plain Naan", price: "₹40" },
      { name: "Butter Naan", price: "₹50" },
      { name: "Garlic Naan", price: "₹70" },
      { name: "Wheat Roti", price: "₹25" },
      { name: "Wheat Butter Roti", price: "₹30" },
      { name: "Jawari Roti Kadak", price: "₹20" },
      { name: "Plain Kulcha", price: "₹40" },
      { name: "Masala Kulcha", price: "₹70" },
      { name: "Wheat Laccha Paratha", price: "₹60" },
      { name: "Aloo Paratha", price: "₹80" },
      { name: "Gobi Paratha", price: "₹80" },
      { name: "Paneer Paratha", price: "₹100" },
      { name: "Paneer Kulcha", price: "₹100" },
      { name: "Butter Kulcha", price: "₹50" },
      { name: "Peshawri Naan", price: "₹150" },
    ]
  },
  {
    title: "Top Of China",
    items: [
      { name: "Veg Fried Rice", price: "₹180" },
      { name: "Schezwan Fried Rice", price: "₹180" },
      { name: "Singapore Fried Rice", price: "₹180" },
      { name: "Veg Burnt Garlic Fried Rice", price: "₹200" },
      { name: "Veg Triple Schezwan Fried Rice", price: "₹200" },
      { name: "Veg Hakka Noodles", price: "₹180" },
      { name: "Veg Schezwan Noodles", price: "₹180" },
      { name: "Veg Singapore Noodles", price: "₹180" },
      { name: "Veg Burnt Garlic Noodles", price: "₹200" },
      { name: "American Chopsuey", price: "₹200" },
    ]
  },
  {
    title: "Continental Delight",
    items: [
      { name: "Veg Burger", price: "₹160" },
      { name: "Veg Cheese Burger", price: "₹200" },
      { name: "Spicy Veg Burger", price: "₹200" },
      { name: "Margaritta Pizza", price: "₹200" },
      { name: "Veg & Cheese Pizza", price: "₹220" },
      { name: "Corn Delight Pizza", price: "₹200" },
      { name: "Paneer & Cheese Pizza", price: "₹220" },
      { name: "Paneer & Cheese Sandwich", price: "₹180" },
      { name: "Veg Cheese Sandwich Grilled", price: "₹200" },
      { name: "Corn Cheese Sandwich Grilled", price: "₹200" },
      { name: "Alfredo Pasta", price: "₹200" },
      { name: "Arrabbiata Pasta", price: "₹200" },
      { name: "Pink Pasta", price: "₹200" },
    ]
  },
  {
    title: "Dal Delicacies",
    items: [
      { name: "Dal Fry", price: "₹140" },
      { name: "Dal Tadka", price: "₹150" },
      { name: "Dal Methi", price: "₹160" },
      { name: "Urad Dal", price: "₹160" },
      { name: "Dal Palak", price: "₹160" }
    ]
  },
  {
    title: "Chawal E Khaas",
    items: [
      { name: "Steamed Rice", price: "₹90" },
      { name: "Lemon Rice", price: "₹110" },
      { name: "Biryani Rice", price: "₹110" },
      { name: "Jeera Rice", price: "₹140" },
      { name: "Masala Rice", price: "₹150" },
      { name: "Veg Pulao", price: "₹160" },
      { name: "Veg Dum Biryani", price: "₹160" },
      { name: "Kaju Ghee Rice", price: "₹170" },
      { name: "Dal Khichdi", price: "₹170" },
      { name: "Lasooni Palak Khichdi", price: "₹170" },
      { name: "Curd Rice", price: "₹150" },
      { name: "Special Curd Rice", price: "₹170" }
    ]
  },
  {
    title: "China Valley & Starters",
    items: [
      { name: "Veg Seekh Kebab", price: "₹200" },
      { name: "Tandoori Mushroom", price: "₹200" },
      { name: "Tandoori Atishi Aloo", price: "₹260" },
      { name: "Paneer 65 - Tadka", price: "₹220" },
      { name: "Paneer Manchurian", price: "₹220" },
      { name: "Paneer Tikka", price: "₹250" },
      { name: "Veg Manchurian", price: "₹180" },
      { name: "Gobi Manchurian", price: "₹160" },
      { name: "Babycorn Chilli", price: "₹200" },
      { name: "Hara Bara Kebab", price: "₹200" },
      { name: "Chilli Paneer", price: "₹240" },
    ]
  },
  {
    title: "Desserts & Juices",
    items: [
      { name: "Kheer", price: "₹90" },
      { name: "Kunafa", price: "₹170" },
      { name: "Ice Cream Sundae", price: "₹180" },
      { name: "Brownie With Chocolate Sauce", price: "₹180" },
      { name: "Malai Kulfi", price: "₹80" },
      { name: "Orange Juice", price: "₹70" },
      { name: "Cold Coffee", price: "₹80" },
      { name: "Oreo Chocolate Milk Shake", price: "₹150" },
      { name: "Wild Berry Shake", price: "₹150" },
      { name: "Sweet Lassi", price: "₹100" },
      { name: "Fresh Lime Soda", price: "₹100" },
    ]
  }
];


const MenuSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const categoryContainerRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState(menuData[0].title);

  // Animate the entire section appearing
  useEffect(() => {
    if (!sectionRef.current) return;
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      }
    );
  }, []);

  // Animate items whenever the category changes
  useEffect(() => {
    if (!categoryContainerRef.current) return;
    const items = categoryContainerRef.current.querySelectorAll(".menu-item-anim");
    
    // Kill any ongoing animations to prevent clipping
    gsap.killTweensOf(items);
    
    gsap.fromTo(
      items,
      { opacity: 0, x: -15 },
      {
        opacity: 1,
        x: 0,
        duration: 0.4,
        stagger: 0.05,
        ease: "power2.out",
      }
    );
  }, [activeCategory]);

  const activeCategoryData = menuData.find(cat => cat.title === activeCategory);

  return (
    <section id="menu" ref={sectionRef} className="section-padding relative z-10 overflow-hidden">
      {/* Decorative background blurs */}
      <div className="pointer-events-none absolute -left-1/4 top-1/4 h-96 w-96 rounded-full bg-gold/5 blur-[128px]" />
      <div className="pointer-events-none absolute -right-1/4 bottom-1/4 h-96 w-96 rounded-full bg-gold/5 blur-[128px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-14 text-center">
          <div className="mb-6 inline-flex items-center justify-center gap-3 rounded-full border border-gold/20 bg-gold/5 px-5 py-2 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 shadow-[0_0_10px_rgba(212,175,55,0.8)] rounded-full bg-gold animate-pulse"></span>
            <span className="font-body text-xs font-bold uppercase tracking-[0.25em] text-gold">
              Curated Selection
            </span>
            <span className="h-1.5 w-1.5 shadow-[0_0_10px_rgba(212,175,55,0.8)] rounded-full bg-gold animate-pulse"></span>
          </div>
          <h2 className="font-heading text-5xl font-bold tracking-tight text-foreground md:text-7xl">
            Our <span className="bg-gradient-to-br from-gold via-gold-light to-amber-600 bg-clip-text text-transparent drop-shadow-sm">Menu</span>
          </h2>
          <div className="mx-auto mt-8 h-[2px] w-32 bg-gradient-to-r from-transparent via-gold to-transparent opacity-50" />
        </div>

        {/* Category Navigation */}
        <div className="mb-16 flex flex-wrap justify-center gap-2 sm:gap-3 lg:gap-4 relative z-20">
          {menuData.map((category) => {
            const isActive = activeCategory === category.title;
            return (
              <button
                key={category.title}
                onClick={() => setActiveCategory(category.title)}
                className={`relative overflow-hidden rounded-full border px-5 py-2.5 font-body text-[13px] font-medium tracking-widest transition-all duration-500 sm:px-6 sm:py-3 sm:text-sm ${
                  isActive
                    ? "border-gold bg-gold/10 text-gold-light shadow-[0_0_20px_rgba(212,175,55,0.2)]"
                    : "border-white/10 bg-black/20 text-white/50 hover:border-gold/30 hover:text-gold-light hover:bg-black/40"
                }`}
              >
                {/* Active highlight glow behind text */}
                {isActive && (
                  <div className="absolute inset-0 bg-gradient-to-r from-gold/0 via-gold/10 to-gold/0 opacity-50"></div>
                )}
                <span className="relative z-10">{category.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Category Display */}
        <div 
          ref={categoryContainerRef}
          className="mx-auto max-w-4xl rounded-3xl border border-white/5 bg-black/20 p-8 pt-10 backdrop-blur-xl transition-all duration-500 hover:border-gold/20 hover:bg-black/30 hover:shadow-[0_8px_32px_-8px_rgba(212,175,55,0.15)] sm:p-12"
        >
          {activeCategoryData && (
            <div className="flex flex-col gap-6 sm:gap-8">
              {activeCategoryData.items.map((item) => (
                <div key={item.name} className="menu-item-anim group/item relative flex flex-col gap-1 sm:gap-2">
                  <div className="flex items-baseline justify-between gap-4">
                    <h4 className="font-heading text-xl font-medium tracking-wide text-foreground/90 transition-colors duration-300 group-hover/item:text-gold-light sm:text-2xl">
                      {item.name}
                    </h4>
                    <div className="hidden flex-1 border-b border-dashed border-white/5 transition-colors duration-300 group-hover/item:border-gold/30 sm:block"></div>
                    <span className="shrink-0 font-heading text-lg font-semibold tabular-nums text-gold shadow-gold/20 drop-shadow-md sm:text-2xl">
                      {item.price}
                    </span>
                  </div>
                  {item.description && (
                    <p className="font-body text-sm leading-relaxed text-muted-foreground/70 sm:text-base pr-8 sm:pr-16">
                      {item.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </section>
  );
};

export default MenuSection;
