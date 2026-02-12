import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ProductCard } from '@/components/ProductCard';
import BlurText from '@/components/BlurText';
import Carousel from '@/components/Carousel';
import type { CarouselItemData } from '@/components/Carousel';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import heroImage from '@/assets/hero-image.jpg';
import { Search, Leaf, ShieldCheck, Truck, ArrowRight, Star, Sparkles } from 'lucide-react';

// Carousel feature items
const featureItems: CarouselItemData[] = [
  {
    id: 1,
    title: '100% Fresh',
    description: 'Directly from farms to your home, ensuring maximum freshness and quality in every bite.',
    icon: <Leaf className="h-4 w-4 text-white" />,
  },
  {
    id: 2,
    title: 'No Middlemen',
    description: 'Fair prices for farmers and customers by eliminating intermediaries from the supply chain.',
    icon: <ShieldCheck className="h-4 w-4 text-white" />,
  },
  {
    id: 3,
    title: 'Fast Delivery',
    description: 'Quick and reliable delivery right to your doorstep, keeping your produce at peak freshness.',
    icon: <Truck className="h-4 w-4 text-white" />,
  },
];
import type { Product } from '@/types';

// Mock products data
const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Fresh Tomatoes',
    image: 'https://images.unsplash.com/photo-1546470427-227a86ec3522?w=400',
    price: 40,
    quantity: 50,
    category: 'Vegetables',
    farmerId: 'farmer-1',
    farmerName: 'Ram Kumar',
  },
  {
    id: '2',
    name: 'Organic Apples',
    image: 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=400',
    price: 120,
    quantity: 30,
    category: 'Fruits',
    farmerId: 'farmer-2',
    farmerName: 'Priya Sharma',
  },
  {
    id: '3',
    name: 'Fresh Spinach',
    image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400',
    price: 25,
    quantity: 40,
    category: 'Vegetables',
    farmerId: 'farmer-1',
    farmerName: 'Ram Kumar',
  },
  {
    id: '4',
    name: 'Organic Bananas',
    image: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=400',
    price: 50,
    quantity: 60,
    category: 'Fruits',
    farmerId: 'farmer-3',
    farmerName: 'Suresh Patel',
  },
];

// ── Custom hooks ──────────────────────────────────────────────

/** Returns current scrollY, throttled via rAF for smooth parallax */
function useParallaxScroll() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return scrollY;
}

/** Intersection Observer: adds .scroll-visible to elements with .scroll-animate */
function useScrollReveal() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('scroll-visible');
          }
        });
      },
      { threshold: 0.1 },
    );

    const targets = container.querySelectorAll('.scroll-animate');
    targets.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return containerRef;
}

// ── Stats data ────────────────────────────────────────────────
const stats = [
  { value: '500+', label: 'Local Farmers' },
  { value: '10K+', label: 'Happy Customers' },
  { value: '50K+', label: 'Deliveries' },
  { value: '4.9', label: 'Rating', icon: Star },
];

// ── Component ─────────────────────────────────────────────────

const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const categories = ['All', 'Fruits', 'Vegetables', 'Grains'];

  const scrollY = useParallaxScroll();
  const revealRef = useScrollReveal();

  const filteredProducts =
    selectedCategory === 'All'
      ? mockProducts
      : mockProducts.filter((p) => p.category === selectedCategory);

  return (
    <div className="flex min-h-screen flex-col" ref={revealRef}>
      <Navbar />

      {/* ── Hero Section with Parallax ── */}
      <section className="relative h-[700px] overflow-hidden">
        {/* Parallax background image */}
        <img
          src={heroImage}
          alt="Fresh produce"
          className="parallax-hero-img absolute inset-0 h-[130%] w-full object-cover"
          style={{ transform: `translateY(${scrollY * -0.35}px)` }}
        />

        {/* Gradient overlay — deeper, more cinematic */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />


        {/* Hero content */}
        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl">
              {/* Badge */}
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-sm">
                <Sparkles className="h-4 w-4 text-yellow-400" />
                <span className="text-sm font-medium text-white/90">Farm Fresh, Delivered Daily</span>
              </div>

              <BlurText
                text="Buy Fresh from Farmers"
                delay={150}
                animateBy="words"
                direction="top"
                className="mb-6 text-5xl font-extrabold tracking-tight text-white md:text-7xl"
              />
              <BlurText
                text="Connect directly with local farmers. Get fresh fruits, vegetables, and grains delivered to your doorstep without middlemen."
                delay={80}
                animateBy="words"
                direction="bottom"
                className="mb-10 text-lg leading-relaxed text-white/80 md:text-xl"
              />
              <div className="flex flex-col space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0">
                <Button
                  size="lg"
                  asChild
                  className="group bg-primary px-8 py-6 text-base font-semibold shadow-lg shadow-primary/30 transition-all hover:shadow-xl hover:shadow-primary/40"
                >
                  <Link to="/register">
                    Start Shopping
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  asChild
                  className="group border-white/30 bg-white/10 px-8 py-6 text-base font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20 hover:text-white"
                >
                  <Link to="/register">
                    Start Selling
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats Strip ── */}
      <section className="relative -mt-16 z-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 gap-4 rounded-2xl border border-white/20 bg-white/90 p-6 shadow-2xl backdrop-blur-lg md:grid-cols-4 md:gap-8 md:p-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="flex items-center justify-center gap-1">
                  <span className="text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">{stat.value}</span>
                  {stat.icon && <stat.icon className="h-5 w-5 fill-yellow-400 text-yellow-400" />}
                </div>
                <p className="mt-1 text-sm font-medium text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features Section (Carousel) ── */}
      <section className="mt-8 py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="mb-10 text-center">
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">Our Promise</p>
            <h2 className="mb-3 text-4xl font-extrabold tracking-tight section-divider">Why Choose Us</h2>
            <p className="mx-auto max-w-lg text-muted-foreground">
              What makes Fresh To Home the preferred choice for thousands of families
            </p>
          </div>
          <div className="flex justify-center">
            <div style={{ height: '300px', position: 'relative' }}>
              <Carousel
                items={featureItems}
                baseWidth={400}
                autoplay={true}
                autoplayDelay={3000}
                pauseOnHover={true}
                loop={true}
                round={false}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Products Section (scroll-triggered) ── */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="scroll-animate mb-12 text-center">
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">Our Selection</p>
            <h2 className="mb-3 text-4xl font-extrabold tracking-tight section-divider">Fresh Produce</h2>
            <p className="mx-auto max-w-lg text-muted-foreground">
              Browse our curated selection of farm-fresh products, handpicked for quality
            </p>
          </div>

          {/* Search Bar */}
          <div className="scroll-animate mb-10 flex justify-center" style={{ transitionDelay: '0.1s' }}>
            <div className="relative w-full max-w-md">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search products..."
                className="h-12 rounded-full border-2 pl-12 pr-4 text-base shadow-sm transition-shadow focus:shadow-md"
              />
            </div>
          </div>

          {/* Category Filters */}
          <div className="scroll-animate mb-10 flex flex-wrap justify-center gap-3" style={{ transitionDelay: '0.15s' }}>
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? 'default' : 'outline'}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-6 transition-all ${selectedCategory === category
                  ? 'shadow-md shadow-primary/20'
                  : 'hover:bg-primary/5'
                  }`}
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product, idx) => (
              <div
                key={product.id}
                className="scroll-animate"
                style={{ transitionDelay: `${0.1 * idx}s` }}
              >
                <ProductCard product={product} showActions={false} />
              </div>
            ))}
          </div>

          <div className="scroll-animate mt-16 text-center" style={{ transitionDelay: '0.3s' }}>
            <Button
              size="lg"
              asChild
              className="group rounded-full px-10 py-6 text-base font-semibold shadow-lg shadow-primary/20 transition-all hover:shadow-xl"
            >
              <Link to="/register">
                Sign Up to Start Shopping
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
