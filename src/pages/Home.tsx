import { useState, useEffect, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Toaster } from '@/components/ui/toaster';

// ── Asset imports ──────────────────────────────────────────────────────────
import logoImg from '@/assets/logo.jpeg';
import heroCake from '@/assets/hero-cake.jpg';
import birthdayCake from '@/assets/birthday-cake.jpg';
import weddingCake from '@/assets/wedding-cake.jpg';
import bentoCake from '@/assets/bento-cake.jpg';
import cupcakesImg from '@/assets/cupcakes.jpg';
import dessertBox from '@/assets/dessert-box.jpg';
import chocolateDrip from '@/assets/chocolate-drip.jpg';
import graduationCake from '@/assets/graduation-cake.jpg';

// ── WhatsApp helper ────────────────────────────────────────────────────────
const WA_NUMBER = '94717504543';
const waLink = (msg = 'Hello Sweet Bliss Cakes! I would like to place an order.') =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;

// ── Fade-up hook ───────────────────────────────────────────────────────────
function useFadeUp() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('visible'); obs.disconnect(); } },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

// ══════════════════════════════════════════════════════════════════════════
// NAVBAR
// ══════════════════════════════════════════════════════════════════════════
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 48);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);

  const links = [
    { label: 'Home', href: '#hero' },
    { label: 'About', href: '#about' },
    { label: 'Products', href: '#products' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Order', href: '#order' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-md' : 'bg-white/80 backdrop-blur-sm'}`}>
      <div className="max-w-7xl mx-auto px-5 h-[70px] flex items-center justify-between gap-4">

        {/* Logo */}
        <a href="#hero" className="flex items-center gap-3 shrink-0">
          <img src={logoImg} alt="Sweet Bliss Cakes" className="h-12 w-12 rounded-full object-cover ring-2 ring-primary/30 shadow-sm" />
          <div className="hidden sm:block leading-tight">
            <p className="font-serif font-bold text-foreground text-lg leading-none">Sweet Bliss</p>
            <p className="gold-text font-serif font-bold text-lg leading-none">Cakes</p>
          </div>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {links.map(l => (
            <a key={l.href} href={l.href}
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              {l.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a href={waLink()} target="_blank" rel="noopener noreferrer"
          className="hidden md:flex items-center gap-2 bg-[#25D366] text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-md hover:bg-[#20bc5a] transition-colors">
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
            <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.122 1.533 5.856L.057 23.5l5.803-1.524A11.934 11.934 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.804a9.81 9.81 0 0 1-5.008-1.374l-.36-.214-3.44.902.918-3.354-.234-.374A9.792 9.792 0 0 1 2.196 12C2.196 6.58 6.58 2.196 12 2.196c5.42 0 9.804 4.385 9.804 9.804 0 5.42-4.384 9.804-9.804 9.804z"/>
          </svg>
          Order on WhatsApp
        </a>

        {/* Mobile burger */}
        <button className="md:hidden p-2" onClick={() => setOpen(o => !o)} aria-label="Menu">
          <span className={`block w-5 h-0.5 bg-foreground mb-1 transition-all ${open ? 'rotate-45 translate-y-1.5' : ''}`} />
          <span className={`block w-5 h-0.5 bg-foreground mb-1 transition-all ${open ? 'opacity-0' : ''}`} />
          <span className={`block w-5 h-0.5 bg-foreground transition-all ${open ? '-rotate-45 -translate-y-1.5' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-border px-5 pb-5 flex flex-col gap-3">
          {links.map(l => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}
              className="text-base font-medium text-foreground hover:text-primary transition-colors py-1">
              {l.label}
            </a>
          ))}
          <a href={waLink()} target="_blank" rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-[#25D366] text-white font-semibold py-3 rounded-xl shadow-md mt-2">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.122 1.533 5.856L.057 23.5l5.803-1.524A11.934 11.934 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.804a9.81 9.81 0 0 1-5.008-1.374l-.36-.214-3.44.902.918-3.354-.234-.374A9.792 9.792 0 0 1 2.196 12C2.196 6.58 6.58 2.196 12 2.196c5.42 0 9.804 4.385 9.804 9.804 0 5.42-4.384 9.804-9.804 9.804z"/>
            </svg>
            Order on WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// HERO
// ══════════════════════════════════════════════════════════════════════════
function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden pt-[70px]">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img src={heroCake} alt="Sweet Bliss Cakes" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-white/92 via-white/70 to-white/30" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">
        {/* Text */}
        <div>
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary font-semibold text-sm px-4 py-1.5 rounded-full border border-primary/25 mb-6">
            🎂 Handcrafted with love · Weragala, Sri Lanka
          </div>

          {/* Logo mark */}
          <div className="flex items-center gap-4 mb-5">
            <img src={logoImg} alt="Sweet Bliss Cakes Logo" className="h-20 w-20 rounded-full object-cover ring-4 ring-primary/20 shadow-lg" />
            <div>
              <h1 className="font-serif text-4xl sm:text-5xl font-bold text-foreground leading-tight">
                Sweet Bliss<br />
                <span className="gold-text">Cakes</span>
              </h1>
            </div>
          </div>

          <p className="text-xl sm:text-2xl font-serif italic text-primary mb-4 leading-snug">
            "Making Every Celebration Sweeter."
          </p>
          <p className="text-muted-foreground text-base sm:text-lg leading-relaxed mb-8 max-w-lg">
            Custom celebration cakes, bento cakes, cupcakes & mini desserts — baked fresh to order and delivered with love across Sri Lanka.
          </p>

          <div className="flex flex-wrap gap-3">
            <a href={waLink('Hello Sweet Bliss Cakes! I would like to place an order 🎂')}
              target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2.5 bg-[#25D366] text-white font-bold px-7 py-3.5 rounded-full shadow-lg hover:bg-[#20bc5a] transition-all hover:-translate-y-0.5 text-base">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.122 1.533 5.856L.057 23.5l5.803-1.524A11.934 11.934 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.804a9.81 9.81 0 0 1-5.008-1.374l-.36-.214-3.44.902.918-3.354-.234-.374A9.792 9.792 0 0 1 2.196 12C2.196 6.58 6.58 2.196 12 2.196c5.42 0 9.804 4.385 9.804 9.804 0 5.42-4.384 9.804-9.804 9.804z"/>
              </svg>
              Order via WhatsApp
            </a>
            <a href="#products"
              className="flex items-center gap-2 border-2 border-primary text-primary font-bold px-7 py-3.5 rounded-full hover:bg-primary hover:text-white transition-all text-base">
              View Our Cakes
            </a>
          </div>

          {/* Stats */}
          <div className="flex gap-8 mt-10">
            {[{ n: 'B2C & B2B', l: 'We serve both' }, { n: '100%', l: 'Fresh baked' }, { n: '3 Lines', l: 'Product range' }].map(s => (
              <div key={s.l}>
                <p className="font-serif font-bold text-xl text-primary">{s.n}</p>
                <p className="text-xs text-muted-foreground">{s.l}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right — floating cards (desktop only) */}
        <div className="hidden md:flex flex-col gap-4 items-end">
          <div className="bg-white/90 backdrop-blur rounded-2xl shadow-xl p-4 border border-border flex items-center gap-3 max-w-[260px]">
            <span className="text-3xl">🎂</span>
            <div>
              <p className="font-semibold text-sm text-foreground">Custom Celebration Cakes</p>
              <p className="text-xs text-muted-foreground">Birthday · Wedding · Anniversary · Graduation</p>
            </div>
          </div>
          <div className="bg-white/90 backdrop-blur rounded-2xl shadow-xl p-4 border border-border flex items-center gap-3 max-w-[260px]">
            <span className="text-3xl">🧁</span>
            <div>
              <p className="font-semibold text-sm text-foreground">Cupcakes & Mini Desserts</p>
              <p className="text-xs text-muted-foreground">Dessert Boxes · Gift Boxes · Daily Fresh</p>
            </div>
          </div>
          <div className="bg-white/90 backdrop-blur rounded-2xl shadow-xl p-4 border border-border flex items-center gap-3 max-w-[260px]">
            <span className="text-3xl">🍱</span>
            <div>
              <p className="font-semibold text-sm text-foreground">Bento Cakes</p>
              <p className="text-xs text-muted-foreground">Trendy · Personal · Small Size, Big Flavor</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-primary/60 flex flex-col items-center gap-1 animate-bounce">
        <span className="text-[10px] uppercase tracking-widest">scroll</span>
        <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M8 3v10M3 9l5 5 5-5"/>
        </svg>
      </div>
    </section>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// ABOUT
// ══════════════════════════════════════════════════════════════════════════
function About() {
  const ref = useFadeUp();
  return (
    <section id="about" className="py-24 px-6 bg-secondary/40">
      <div ref={ref} className="fade-up max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        {/* Logo / visual */}
        <div className="relative flex justify-center">
          <div className="w-72 h-72 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center shadow-2xl ring-8 ring-primary/10">
            <img src={logoImg} alt="Sweet Bliss Cakes" className="w-64 h-64 rounded-full object-cover shadow-xl" />
          </div>
          {/* Floating badge */}
          <div className="absolute -bottom-3 -right-3 bg-white rounded-2xl shadow-lg px-4 py-3 border border-border text-center">
            <p className="gold-text font-bold text-lg font-serif">B2C & B2B</p>
            <p className="text-xs text-muted-foreground">We serve all</p>
          </div>
          <div className="absolute -top-3 -left-3 bg-white rounded-2xl shadow-lg px-4 py-3 border border-border text-center">
            <p className="text-primary font-bold text-lg font-serif">100%</p>
            <p className="text-xs text-muted-foreground">Fresh baked</p>
          </div>
        </div>

        {/* Text */}
        <div>
          <span className="inline-block text-primary font-semibold text-xs uppercase tracking-widest mb-3">Our Story</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground leading-tight mb-5">
            Baked with heart,<br /><span className="gold-text">shared with joy</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Sweet Bliss Cakes is a home-based bakery in Weragala, Sri Lanka, built on a simple belief — that the best cakes are made with real ingredients and a whole lot of love. We serve both individual customers celebrating life's sweetest moments, and businesses seeking elegant dessert solutions for corporate events.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-8">
            From personalized birthday cakes and multi-tier wedding masterpieces, to trendy bento cakes and gourmet dessert boxes — every creation is designed just for you, baked fresh to order.
          </p>

          {/* Mission tags */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: '🎨', t: 'Custom Designs', d: 'Every cake tailored to you' },
              { icon: '🌿', t: 'Fresh Ingredients', d: 'Natural, quality sourced' },
              { icon: '🚗', t: 'Local Delivery', d: 'Across Sri Lanka' },
              { icon: '📦', t: 'B2B Supply', d: 'Hotels, cafés, corporates' },
            ].map(i => (
              <div key={i.t} className="flex gap-3 items-start bg-white rounded-xl p-3 border border-border shadow-sm">
                <span className="text-2xl">{i.icon}</span>
                <div>
                  <p className="font-semibold text-sm text-foreground">{i.t}</p>
                  <p className="text-xs text-muted-foreground">{i.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// PRODUCTS
// ══════════════════════════════════════════════════════════════════════════
const products = [
  {
    title: 'Custom Celebration Cakes',
    icon: '🎂',
    image: birthdayCake,
    tags: ['Birthday', 'Wedding', 'Anniversary', 'Graduation'],
    desc: 'Fully customized cakes designed to match your preferences — flavours, themes, colours, and special designs for every occasion. Supplied to individuals, hotels, and corporate events.',
    waMsg: 'Hello! I\'d like to order a Custom Celebration Cake 🎂',
    highlight: true,
  },
  {
    title: 'Cupcakes & Mini Desserts',
    icon: '🧁',
    image: cupcakesImg,
    tags: ['Parties', 'Dessert Boxes', 'Gift Boxes', 'Daily Fresh'],
    desc: 'Customized cupcakes, cake pops, brownies, macarons, and elegant dessert boxes — perfect for parties, corporate events, and gifts.',
    waMsg: 'Hello! I\'d like to order Cupcakes or Mini Desserts 🧁',
    highlight: false,
  },
  {
    title: 'Bento Cakes',
    icon: '🍱',
    image: bentoCake,
    tags: ['Personal Celebrations', 'Trendy Styles', 'Small Size, Big Flavor'],
    desc: 'Trendy single-serving mini cakes personalized with your message, colours, and theme. Perfect for birthdays, anniversaries, surprise gifts, and social media moments.',
    waMsg: 'Hello! I\'d like to order a Bento Cake 🍱',
    highlight: false,
  },
];

function Products() {
  const ref = useFadeUp();
  return (
    <section id="products" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div ref={ref} className="fade-up text-center mb-14">
          <span className="inline-block text-primary font-semibold text-xs uppercase tracking-widest mb-3">Our Products</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            Something for every <span className="gold-text">occasion</span>
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">Three signature product lines, crafted fresh to order.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((p, i) => {
            const cardRef = useFadeUp();
            return (
              <div key={p.title} ref={cardRef} className="fade-up"
                style={{ transitionDelay: `${i * 120}ms` }}>
                <div className={`rounded-3xl overflow-hidden border shadow-md bg-card flex flex-col h-full ${p.highlight ? 'border-primary/40 ring-2 ring-primary/20' : 'border-border'}`}>
                  {/* Image */}
                  <div className="relative h-56 overflow-hidden">
                    <img src={p.image} alt={p.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    {p.highlight && (
                      <span className="absolute top-3 left-3 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">Most Popular</span>
                    )}
                    <span className="absolute top-3 right-3 text-3xl bg-white/90 backdrop-blur w-10 h-10 rounded-full flex items-center justify-center shadow">
                      {p.icon}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="p-6 flex flex-col flex-1 gap-4">
                    <h3 className="font-serif font-bold text-xl text-foreground">{p.title}</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {p.tags.map(t => (
                        <span key={t} className="bg-secondary text-secondary-foreground text-xs font-medium px-2.5 py-1 rounded-full border border-border">
                          {t}
                        </span>
                      ))}
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed flex-1">{p.desc}</p>
                    <a href={waLink(p.waMsg)} target="_blank" rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 bg-[#25D366] text-white font-semibold py-3 rounded-xl hover:bg-[#20bc5a] transition-colors shadow-sm text-sm">
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                        <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.122 1.533 5.856L.057 23.5l5.803-1.524A11.934 11.934 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.804a9.81 9.81 0 0 1-5.008-1.374l-.36-.214-3.44.902.918-3.354-.234-.374A9.792 9.792 0 0 1 2.196 12C2.196 6.58 6.58 2.196 12 2.196c5.42 0 9.804 4.385 9.804 9.804 0 5.42-4.384 9.804-9.804 9.804z"/>
                      </svg>
                      Order Now
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// GALLERY
// ══════════════════════════════════════════════════════════════════════════
const galleryItems = [
  { img: birthdayCake, title: 'Birthday Celebration', tag: 'Birthday' },
  { img: weddingCake, title: 'Elegant Wedding Tier', tag: 'Wedding' },
  { img: bentoCake, title: 'Bento Mini Cake', tag: 'Bento' },
  { img: cupcakesImg, title: 'Gourmet Cupcakes', tag: 'Cupcakes' },
  { img: chocolateDrip, title: 'Chocolate Drip Cake', tag: 'Celebration' },
  { img: dessertBox, title: 'Dessert Gift Box', tag: 'Gift Box' },
  { img: graduationCake, title: 'Graduation Cake', tag: 'Graduation' },
  { img: heroCake, title: 'Custom 3-Tier Cake', tag: 'Custom' },
];

function Gallery() {
  const ref = useFadeUp();
  return (
    <section id="gallery" className="py-24 px-6 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div ref={ref} className="fade-up text-center mb-14">
          <span className="inline-block text-primary font-semibold text-xs uppercase tracking-widest mb-3">Gallery</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            A taste of our <span className="gold-text">creations</span>
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">Every cake is a little different. Here's a look at some of our favourites.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {galleryItems.map((item, i) => (
            <div key={item.title} className="gallery-card rounded-2xl overflow-hidden shadow-md relative group cursor-pointer border border-border"
              style={{ animationDelay: `${i * 60}ms` }}>
              <img src={item.img} alt={item.title} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                <div>
                  <span className="text-white/80 text-xs font-medium bg-white/20 px-2 py-0.5 rounded-full">{item.tag}</span>
                  <p className="text-white font-semibold text-sm mt-1">{item.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Instagram CTA */}
        <div className="text-center mt-10">
          <a href="https://www.instagram.com/sweetsweetblisscakes/" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 text-white font-semibold px-7 py-3 rounded-full shadow-md hover:opacity-90 transition-opacity">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
            </svg>
            Follow us on Instagram
          </a>
        </div>
      </div>
    </section>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// TESTIMONIALS
// ══════════════════════════════════════════════════════════════════════════
const testimonials = [
  { name: 'Nimali P.', role: 'Birthday celebration', stars: 5, text: 'The cake was absolutely stunning and tasted incredible! Everyone at the party was asking where I got it from. Will definitely order again from Sweet Bliss Cakes!' },
  { name: 'Kasun & Priya', role: 'Wedding', stars: 5, text: 'Our wedding cake was beyond our expectations. The design was perfect and the flavour was divine. Thank you for making our special day even sweeter!' },
  { name: 'Chamari S.', role: 'Corporate event', stars: 5, text: 'We ordered dessert boxes for our office celebration. Professional service, beautiful packaging, and absolutely delicious. Highly recommend for B2B orders!' },
];

function Testimonials() {
  const ref = useFadeUp();
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div ref={ref} className="fade-up text-center mb-14">
          <span className="inline-block text-primary font-semibold text-xs uppercase tracking-widest mb-3">Reviews</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            What our customers <span className="gold-text">say</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-7">
          {testimonials.map((t, i) => {
            const cardRef = useFadeUp();
            return (
              <div key={t.name} ref={cardRef} className="fade-up bg-card rounded-2xl border border-border shadow-sm p-7 flex flex-col gap-4"
                style={{ transitionDelay: `${i * 100}ms` }}>
                <div className="flex gap-0.5">
                  {Array.from({ length: t.stars }).map((_, j) => (
                    <span key={j} className="gold-text text-lg">★</span>
                  ))}
                </div>
                <p className="text-foreground leading-relaxed text-sm flex-1">"{t.text}"</p>
                <div>
                  <p className="font-semibold text-foreground text-sm">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// ORDER SECTION
// ══════════════════════════════════════════════════════════════════════════
function OrderSection() {
  const { toast } = useToast();
  const ref = useFadeUp();

  const [form, setForm] = useState({ name: '', phone: '', occasion: '', product: '', date: '', details: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'Required';
    if (!form.phone.trim()) e.phone = 'Required';
    if (!form.occasion) e.occasion = 'Required';
    if (!form.product) e.product = 'Required';
    if (!form.date) e.date = 'Required';
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length) return;

    // Build WhatsApp message and open
    const msg = `Hello Sweet Bliss Cakes! 🎂\n\nI would like to place an order:\n\n👤 Name: ${form.name}\n📞 Phone: ${form.phone}\n🎉 Occasion: ${form.occasion}\n🍰 Product: ${form.product}\n📅 Date Needed: ${form.date}${form.details ? `\n📝 Details: ${form.details}` : ''}\n\nPlease confirm my order. Thank you!`;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      window.open(waLink(msg), '_blank');
      toast({ title: '🎂 Redirecting to WhatsApp!', description: 'Your order details are ready. Complete it on WhatsApp.' });
      setForm({ name: '', phone: '', occasion: '', product: '', date: '', details: '' });
      setErrors({});
    }, 600);
  };

  const f = (k: keyof typeof form) => ({
    value: form[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm(p => ({ ...p, [k]: e.target.value })),
  });

  return (
    <section id="order" className="py-24 px-6 bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <div ref={ref} className="fade-up max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block text-primary font-semibold text-xs uppercase tracking-widest mb-3">Place an Order</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            Let's bake your <span className="gold-text">dream cake</span>
          </h2>
          <p className="text-muted-foreground">Fill in the details and we'll send you directly to WhatsApp to confirm your order with us.</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-card rounded-3xl border border-border shadow-lg p-8 md:p-10 flex flex-col gap-5">
          {/* Name + Phone */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-foreground">Your Name *</label>
              <input type="text" placeholder="Nimali Perera" {...f('name')}
                className={`rounded-xl border px-4 py-2.5 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/40 ${errors.name ? 'border-destructive' : 'border-border'}`} />
              {errors.name && <p className="text-destructive text-xs">{errors.name}</p>}
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-foreground">WhatsApp Number *</label>
              <input type="tel" placeholder="+94 77 000 0000" {...f('phone')}
                className={`rounded-xl border px-4 py-2.5 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/40 ${errors.phone ? 'border-destructive' : 'border-border'}`} />
              {errors.phone && <p className="text-destructive text-xs">{errors.phone}</p>}
            </div>
          </div>

          {/* Product + Occasion */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-foreground">Product Type *</label>
              <select {...f('product')} className={`rounded-xl border px-4 py-2.5 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/40 ${errors.product ? 'border-destructive' : 'border-border'}`}>
                <option value="">Select product…</option>
                <option>Custom Celebration Cake</option>
                <option>Birthday Cake</option>
                <option>Wedding Cake</option>
                <option>Anniversary Cake</option>
                <option>Graduation Cake</option>
                <option>Bento Cake</option>
                <option>Cupcakes (dozen)</option>
                <option>Dessert Box / Gift Box</option>
                <option>Corporate / Bulk Order</option>
                <option>Other</option>
              </select>
              {errors.product && <p className="text-destructive text-xs">{errors.product}</p>}
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-foreground">Occasion *</label>
              <select {...f('occasion')} className={`rounded-xl border px-4 py-2.5 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/40 ${errors.occasion ? 'border-destructive' : 'border-border'}`}>
                <option value="">Select occasion…</option>
                <option>Birthday</option>
                <option>Wedding</option>
                <option>Anniversary</option>
                <option>Graduation</option>
                <option>Baby Shower</option>
                <option>Valentine's Day</option>
                <option>Christmas / New Year</option>
                <option>Corporate Event</option>
                <option>Other</option>
              </select>
              {errors.occasion && <p className="text-destructive text-xs">{errors.occasion}</p>}
            </div>
          </div>

          {/* Date needed */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-foreground">Date Needed *</label>
            <input type="date" {...f('date')}
              className={`rounded-xl border px-4 py-2.5 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/40 ${errors.date ? 'border-destructive' : 'border-border'}`} />
            {errors.date && <p className="text-destructive text-xs">{errors.date}</p>}
          </div>

          {/* Details */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-foreground">Design Notes & Special Requests</label>
            <textarea rows={3} placeholder="Colours, theme, inscription, flavour preferences, dietary requirements…" {...f('details')}
              className="rounded-xl border border-border px-4 py-2.5 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/40 resize-none" />
          </div>

          <button type="submit" disabled={loading}
            className="w-full flex items-center justify-center gap-3 bg-[#25D366] text-white font-bold py-4 rounded-xl hover:bg-[#20bc5a] active:scale-95 transition-all shadow-md disabled:opacity-60 text-base">
            {loading ? 'Preparing…' : (
              <>
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.122 1.533 5.856L.057 23.5l5.803-1.524A11.934 11.934 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.804a9.81 9.81 0 0 1-5.008-1.374l-.36-.214-3.44.902.918-3.354-.234-.374A9.792 9.792 0 0 1 2.196 12C2.196 6.58 6.58 2.196 12 2.196c5.42 0 9.804 4.385 9.804 9.804 0 5.42-4.384 9.804-9.804 9.804z"/>
                </svg>
                Send Order via WhatsApp
              </>
            )}
          </button>

          <p className="text-center text-xs text-muted-foreground">
            Your order details will open in WhatsApp. We'll confirm within a few hours. A 50% deposit secures your date.
          </p>
        </form>
      </div>
    </section>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// CONTACT + MAP
// ══════════════════════════════════════════════════════════════════════════
function Contact() {
  const ref = useFadeUp();
  return (
    <section id="contact" className="py-24 px-6 bg-secondary/40">
      <div className="max-w-6xl mx-auto">
        <div ref={ref} className="fade-up text-center mb-14">
          <span className="inline-block text-primary font-semibold text-xs uppercase tracking-widest mb-3">Find Us</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            Visit or <span className="gold-text">contact us</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Info */}
          <div className="flex flex-col gap-6">
            <div className="bg-card rounded-2xl border border-border shadow-sm p-7 flex flex-col gap-5">
              {[
                { icon: '📍', label: 'Location', val: 'Weragala, Sri Lanka', sub: 'Custom delivery available' },
                { icon: '📱', label: 'WhatsApp', val: '+94 78 459 9031', sub: 'Fastest way to order' },
                { icon: '🕐', label: 'Hours', val: 'Mon–Sat: 9am – 7pm', sub: 'Sunday by appointment' },
                { icon: '📧', label: 'Email', val: 'hello@sweetblisscakes.lk', sub: 'For bulk & B2B inquiries' },
              ].map(item => (
                <div key={item.label} className="flex gap-4 items-start">
                  <span className="text-2xl w-8 shrink-0">{item.icon}</span>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide font-medium">{item.label}</p>
                    <p className="font-semibold text-foreground text-sm">{item.val}</p>
                    <p className="text-xs text-muted-foreground">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Social links */}
            <div className="bg-card rounded-2xl border border-border shadow-sm p-6">
              <p className="text-sm font-semibold text-foreground mb-4">Follow Sweet Bliss Cakes</p>
              <div className="flex flex-col gap-3">
                {[
                  { label: 'Instagram', href: 'https://www.instagram.com/sweetsweetblisscakes/', color: 'from-purple-500 to-pink-500', emoji: '📸' },
                  { label: 'TikTok', href: 'https://www.tiktok.com/@sweetsweetblisscakes', color: 'from-gray-900 to-gray-700', emoji: '🎵' },
                  { label: 'Facebook', href: 'https://web.facebook.com/me/', color: 'from-blue-600 to-blue-500', emoji: '📘' },
                  { label: 'WhatsApp Business', href: waLink(), color: 'from-[#25D366] to-[#20bc5a]', emoji: '💬' },
                ].map(s => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                    className={`flex items-center gap-3 bg-gradient-to-r ${s.color} text-white font-medium text-sm px-4 py-2.5 rounded-xl hover:opacity-90 transition-opacity`}>
                    <span>{s.emoji}</span> {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="rounded-2xl overflow-hidden shadow-lg border border-border">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6525.625788196681!2d80.11843793911305!3d6.828373356117967!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae3ad67ef722b9d%3A0x77665f75b225d9bc!2sWeragala!5e1!3m2!1sen!2slk!4v1784109109859!5m2!1sen!2slk"
              width="100%"
              height="480"
              style={{ border: 0, display: 'block' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Sweet Bliss Cakes Location — Weragala, Sri Lanka"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// FOOTER
// ══════════════════════════════════════════════════════════════════════════
function Footer() {
  return (
    <footer className="bg-foreground text-background py-14 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={logoImg} alt="Sweet Bliss Cakes" className="h-14 w-14 rounded-full object-cover ring-2 ring-primary/30" />
              <div>
                <p className="font-serif font-bold text-background text-base leading-none">Sweet Bliss</p>
                <p className="font-serif font-bold text-primary text-base leading-none">Cakes</p>
              </div>
            </div>
            <p className="text-background/60 text-sm leading-relaxed mb-5">
              Making Every Celebration Sweeter. Handcrafted custom cakes baked fresh to order in Weragala, Sri Lanka.
            </p>
            <a href={waLink()} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white text-sm font-semibold px-4 py-2.5 rounded-full hover:bg-[#20bc5a] transition-colors">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.122 1.533 5.856L.057 23.5l5.803-1.524A11.934 11.934 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.804a9.81 9.81 0 0 1-5.008-1.374l-.36-.214-3.44.902.918-3.354-.234-.374A9.792 9.792 0 0 1 2.196 12C2.196 6.58 6.58 2.196 12 2.196c5.42 0 9.804 4.385 9.804 9.804 0 5.42-4.384 9.804-9.804 9.804z"/>
              </svg>
              +94 78 459 9031
            </a>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-semibold text-background text-xs uppercase tracking-widest mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2.5">
              {[
                { label: 'Home', href: '#hero' },
                { label: 'About Us', href: '#about' },
                { label: 'Our Products', href: '#products' },
                { label: 'Gallery', href: '#gallery' },
                { label: 'Order Now', href: '#order' },
                { label: 'Contact', href: '#contact' },
              ].map(l => (
                <a key={l.label} href={l.href} className="text-background/60 hover:text-primary transition-colors text-sm">{l.label}</a>
              ))}
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-semibold text-background text-xs uppercase tracking-widest mb-4">Our Products</h4>
            <div className="flex flex-col gap-2.5">
              {[
                'Custom Celebration Cakes', 'Birthday Cakes', 'Wedding Cakes', 'Anniversary Cakes',
                'Graduation Cakes', 'Bento Cakes', 'Cupcakes & Mini Desserts', 'Dessert & Gift Boxes',
              ].map(p => (
                <a key={p} href={waLink(`Hello! I'd like to order ${p} from Sweet Bliss Cakes.`)} target="_blank" rel="noopener noreferrer"
                  className="text-background/60 hover:text-primary transition-colors text-sm">{p}</a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-background/10 pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-background/40 text-xs">
          <p>© {new Date().getFullYear()} Sweet Bliss Cakes · Weragala, Sri Lanka · All rights reserved.</p>
          <p>Made with 🎂 and a lot of love</p>
        </div>
      </div>
    </footer>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// FLOATING WHATSAPP BUTTON
// ══════════════════════════════════════════════════════════════════════════
function FloatingWhatsApp() {
  return (
    <a
      href={waLink('Hello Sweet Bliss Cakes! 🎂 I would like to place an order.')}
      target="_blank" rel="noopener noreferrer"
      aria-label="Order via WhatsApp"
      className="whatsapp-float fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform"
    >
      <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
        <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.122 1.533 5.856L.057 23.5l5.803-1.524A11.934 11.934 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.804a9.81 9.81 0 0 1-5.008-1.374l-.36-.214-3.44.902.918-3.354-.234-.374A9.792 9.792 0 0 1 2.196 12C2.196 6.58 6.58 2.196 12 2.196c5.42 0 9.804 4.385 9.804 9.804 0 5.42-4.384 9.804-9.804 9.804z"/>
      </svg>
    </a>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// PAGE
// ══════════════════════════════════════════════════════════════════════════
export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Products />
      <Gallery />
      <Testimonials />
      <OrderSection />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
      <Toaster />
    </>
  );
}
