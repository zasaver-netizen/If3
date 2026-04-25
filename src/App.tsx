import { motion } from "motion/react";
import { motion } from "motion/react";
import { motion } from "motion/react";
import { 
  ShoppingBag, 
  Menu, 
  X, 
  ChevronRight, 
  Star, 
  ShieldCheck, 
  Heart, 
  Truck,
  Instagram,
  Facebook,
  Search,
  User,
  ShoppingBag as CartIcon
} from "lucide-react";
import { useState, useEffect } from "react";

const PRODUCTS = [
  { id: 1, name: "Luxury Romper Set", price: 1599, originalPrice: 2200, image: "https://picsum.photos/seed/kids5/600/800", badge: "Sale" },
  { id: 2, name: "Premium Cotton Frock", price: 2500, image: "https://picsum.photos/seed/kids6/600/800" },
  { id: 3, name: "Boys Summer Dangri", price: 1800, originalPrice: 2000, image: "https://picsum.photos/seed/kids7/600/800", badge: "New" },
  { id: 4, name: "Signature Hair Ribbon", price: 599, image: "https://picsum.photos/seed/kids8/600/800", badge: "Hot" },
  { id: 5, name: "Toddler Soft Trousers", price: 1200, image: "https://picsum.photos/seed/kids9/600/800" },
  { id: 6, name: "Kids Pop-It Bag", price: 599, originalPrice: 999, image: "https://picsum.photos/seed/kids10/600/800", badge: "Special" },
  { id: 7, name: "Girls Shiny Footwear", price: 2100, image: "https://picsum.photos/seed/kids11/600/800" },
  { id: 8, name: "Baby Care Gift Set", price: 3500, image: "https://picsum.photos/seed/kids12/600/800" },
];

const CATEGORIES = [
  { name: "Hair Accessories", image: "https://picsum.photos/seed/accs/400/500" },
  { name: "Baby Care", image: "https://picsum.photos/seed/babycare/400/500" },
  { name: "Pop-It Bags", image: "https://picsum.photos/seed/popit/400/500" },
  { name: "Girls Footwear", image: "https://picsum.photos/seed/footwear/400/500" },
  { name: "Rompers Set", image: "https://picsum.photos/seed/romper/400/500" },
  { name: "Bags & More", image: "https://picsum.photos/seed/bagsm/400/500" },
];

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-brand-bg font-sans selection:bg-primary/30 text-ink">
      {/* Top Announcement Bar */}
      <div className="bg-secondary/15 py-2.5 px-4 text-center">
        <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-secondary italic">
          🌸 SPRING SALE: UP TO 40% OFF | FREE SHIPPING OVER RS. 3000 🌸
        </p>
      </div>

      {/* Navigation */}
      <nav 
        className={`sticky top-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? "bg-white/90 backdrop-blur-md py-3 shadow-sm border-b border-primary/10" : "bg-transparent py-7"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          {/* Logo */}
          <motion.h1 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-2xl font-serif font-black text-ink tracking-tight"
          >
            <span className="text-primary font-light italic">IF3</span> KIDS
          </motion.h1>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-10">
            {["Home", "Sale", "New Arrivals", "Girls", "Boys", "Accessories"].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase().replace(" ", "-")}`}
                className="text-[12px] font-bold text-ink/80 hover:text-primary transition-colors uppercase tracking-widest underline-offset-8 hover:underline"
              >
                {item}
              </a>
            ))}
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-5">
            <button 
              onClick={() => setShowSearch(!showSearch)}
              className="text-ink hover:text-primary transition-colors"
            >
              <Search size={20} />
            </button>
            <a href="#" className="hidden sm:block text-ink hover:text-primary transition-colors">
              <User size={20} />
            </a>
            <button className="text-ink hover:text-primary transition-colors relative">
              <CartIcon size={20} />
              <span className="absolute -top-2 -right-2 bg-primary text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full ring-2 ring-brand-bg">0</span>
            </button>
            <button 
              className="lg:hidden text-ink"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Search Bar Detail */}
        {showSearch && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-full left-0 w-full bg-white border-b border-primary/10 p-6"
          >
            <div className="max-w-3xl mx-auto relative">
              <input 
                type="text" 
                placeholder="Search our selection..." 
                className="w-full border-b-2 border-primary/20 bg-transparent px-4 py-3 outline-none focus:border-primary transition-colors text-lg font-serif italic"
                autoFocus
              />
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-primary" size={20} />
            </div>
          </motion.div>
        )}

        {/* Mobile Menu Overlay */}
        {mobileMenuOpen && (
          <motion.div 
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            className="fixed inset-0 bg-brand-bg z-[60] py-8 px-6 lg:hidden"
          >
            <div className="flex justify-between items-center mb-12">
              <h2 className="text-xl font-serif font-black tracking-widest text-primary italic">IF3 KIDS</h2>
              <button onClick={() => setMobileMenuOpen(false)} className="bg-white p-2 rounded-full shadow-sm"><X size={24} /></button>
            </div>
            <div className="flex flex-col space-y-8">
              {["Home", "Sale", "New Arrivals", "Girls", "Boys", "Accessories", "Contact"].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`}
                  className="text-3xl font-serif font-medium text-ink uppercase tracking-tight"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative aspect-[16/9] md:aspect-[21/9] lg:aspect-[24/9] flex items-center overflow-hidden bg-brand-bg">
        <div className="absolute inset-0">
          <img 
            src="https://picsum.photos/seed/organic-kids/1920/1080?grayscale" 
            alt="Hero" 
            className="w-full h-full object-cover opacity-80"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-bg via-brand-bg/40 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <div className="max-w-xl">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-primary font-bold uppercase tracking-[0.3em] text-[10px] mb-4"
            >
              Nature Conscious • Artisan Quality
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-4xl md:text-7xl font-serif font-bold mb-6 leading-none text-ink"
            >
              Gentle Threads <br/><span className="text-primary font-light italic">for Little Ones</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="text-base md:text-lg text-ink/70 mb-10 font-medium leading-relaxed"
            >
              Crafted from the softest organic fabrics to ensure <br className="hidden md:block" /> your children's comfort and style.
            </motion.p>
            <div className="flex flex-wrap gap-4">
              <a 
                href="#shop" 
                className="px-10 py-4 bg-primary text-white font-bold text-[11px] uppercase tracking-widest hover:bg-secondary transition-all rounded-full shadow-lg shadow-primary/20"
              >
                Shop Girls
              </a>
              <a 
                href="#shop" 
                className="px-10 py-4 bg-white text-ink border border-primary/20 font-bold text-[11px] uppercase tracking-widest hover:border-secondary hover:text-secondary transition-all rounded-full"
              >
                Shop Boys
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h3 className="text-primary font-bold uppercase tracking-widest text-[10px] mb-2 font-serif italic">Curated Essentials</h3>
          <h2 className="text-4xl font-serif font-bold text-ink">Shop by Collection</h2>
          <div className="w-12 h-[2px] bg-primary/20 mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {CATEGORIES.map((cat, idx) => (
            <motion.div 
              key={cat.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="group cursor-pointer"
            >
              <div className="aspect-[4/5] rounded-[2.5rem] overflow-hidden mb-5 border border-primary/5 group-hover:shadow-xl group-hover:shadow-primary/10 transition-all duration-500">
                <img 
                  src={cat.image} 
                  alt={cat.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h4 className="text-[11px] font-bold text-center uppercase tracking-[0.15em] text-ink group-hover:text-primary transition-colors px-2">{cat.name}</h4>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Product List */}
      <section id="shop" className="py-24 px-6 bg-white rounded-[3rem] shadow-sm mx-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <h3 className="text-primary font-bold uppercase tracking-widest text-[10px] mb-2 font-serif italic">The Boutique</h3>
            <h2 className="text-4xl font-serif font-bold text-ink">New Arrivals</h2>
          </div>
          <div className="flex flex-wrap gap-8 text-[11px] font-bold uppercase tracking-[0.2em] text-ink/40">
            <button className="text-primary border-b-2 border-primary pb-2">All Selection</button>
            <button className="hover:text-primary transition-colors pb-2">Newborn</button>
            <button className="hover:text-primary transition-colors pb-2">Toddlers</button>
            <button className="hover:text-primary transition-colors pb-2">Juniors</button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {PRODUCTS.map((product, idx) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (idx % 4) * 0.1 }}
              className="group"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-brand-bg rounded-3xl mb-6">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                
                {product.badge && (
                  <div className="absolute top-4 left-4 bg-secondary text-white text-[9px] font-black uppercase px-3 py-1 tracking-widest rounded-full shadow-sm">
                    {product.badge}
                  </div>
                )}
                
                <button className="absolute top-4 right-4 text-ink hover:text-secondary transition-colors bg-white/80 p-2.5 rounded-full shadow-sm backdrop-blur-sm">
                  <Heart size={18} strokeWidth={1.5} />
                </button>

                <div className="absolute bottom-4 left-4 right-4 translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <button className="w-full bg-ink text-white text-[10px] font-bold uppercase py-3.5 tracking-[0.2em] hover:bg-primary transition-colors rounded-xl flex items-center justify-center gap-2">
                    <CartIcon size={14} /> Buy Now
                  </button>
                </div>
              </div>
              <h4 className="text-[13px] font-bold text-ink group-hover:text-primary transition-colors uppercase tracking-tight mb-2 h-10 line-clamp-2 leading-relaxed">
                {product.name}
              </h4>
              <div className="flex items-center space-x-3">
                <p className="text-primary font-bold text-base">Rs. {product.price.toLocaleString()}</p>
                {product.originalPrice && (
                  <p className="text-ink/30 line-through text-xs font-medium">Rs. {product.originalPrice.toLocaleString()}</p>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-20">
          <button className="px-14 py-4.5 bg-brand-bg border border-primary/20 text-primary font-bold text-[11px] uppercase tracking-widest hover:bg-primary hover:text-white transition-all rounded-full">
            Browse All Collection
          </button>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
          {[
            { icon: Truck, title: "Artisan Delivery", desc: "Eco-friendly packaging delivered to your door" },
            { icon: User, title: "Personal Concierge", desc: "Expert selection help whenever you need it" },
            { icon: ShieldCheck, title: "Verified Safety", desc: "Global security standards for every payment" },
            { icon: Heart, title: "Organic Essence", desc: "Non-toxic dyes and 100% organic cotton" }
          ].map((item, idx) => (
            <div key={idx} className="flex flex-col items-center text-center group">
              <div className="bg-white w-16 h-16 rounded-[1.5rem] flex items-center justify-center text-primary mb-6 shadow-sm group-hover:bg-primary group-hover:text-white transition-all duration-500">
                <item.icon size={26} strokeWidth={1} />
              </div>
              <h4 className="text-[11px] font-black uppercase tracking-[0.2em] mb-3 text-ink">{item.title}</h4>
              <p className="text-ink/50 text-[11px] leading-relaxed max-w-[200px] font-medium">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-ink text-white py-24 px-6 rounded-t-[4rem]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 border-b border-white/5 pb-24">
          <div className="flex flex-col">
            <h1 className="text-2xl font-serif font-black tracking-tight mb-8">
              <span className="text-primary italic font-light">IF3</span> KIDS
            </h1>
            <p className="text-white/40 text-[13px] leading-relaxed mb-10 pr-12 font-light">
              Crafting conscious clothing for the next generation. Our mission is to combine timeless boutique style with sustainable practices.
            </p>
            <div className="flex space-x-5">
              <a href="#" className="w-11 h-11 border border-white/10 rounded-2xl flex items-center justify-center hover:bg-primary hover:border-primary transition-all duration-300"><Instagram size={20} strokeWidth={1.5} /></a>
              <a href="#" className="w-11 h-11 border border-white/10 rounded-2xl flex items-center justify-center hover:bg-primary hover:border-primary transition-all duration-300"><Facebook size={20} strokeWidth={1.5} /></a>
            </div>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-[0.2em] text-[10px] text-primary mb-10 italic">Collections</h4>
            <ul className="space-y-5 text-white/50 text-[13px] font-medium tracking-wide">
              <li><a href="#" className="hover:text-white transition-colors">The Baby Studio</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Artisan Knitwear</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Sustainable Shoes</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Organic Accessories</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-[0.2em] text-[10px] text-primary mb-10 italic">Boutique Service</h4>
            <ul className="space-y-5 text-white/50 text-[13px] font-medium tracking-wide">
              <li><a href="#" className="hover:text-white transition-colors">Book a Consultation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Return Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Size Assistance</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Gift Registry</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-[0.2em] text-[10px] text-primary mb-10 italic">Journal</h4>
            <p className="text-white/40 text-[13px] mb-8 font-light leading-relaxed">Join our circle for seasonal catalogs, sustainability reports, and early boutique access.</p>
            <div className="flex flex-col space-y-4">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-sm focus:border-primary outline-none w-full transition-all text-white placeholder:text-white/20"
              />
              <button className="bg-primary text-white px-8 py-4 font-bold text-[10px] uppercase tracking-[0.3em] hover:bg-white hover:text-ink transition-all rounded-xl">
                Subscribe Now
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-white/20 text-[10px] font-bold uppercase tracking-[0.2em]">© 2026 IF3 KIDS ARTISAN HOUSE. ALL RIGHTS RESERVED.</p>
          <div className="flex space-x-10 text-white/20 text-[10px] font-bold uppercase tracking-[0.2em]">
            <span className="hover:text-white cursor-pointer transition-colors">Privacy Ethics</span>
            <span className="hover:text-white cursor-pointer transition-colors">Terms of Craft</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

