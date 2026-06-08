import { Link } from 'react-router-dom';
import { ArrowRight, Truck, ShieldCheck, Clock } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';
import './Home.css';

export default function Home() {
  const featuredProducts = products.filter(p => p.isFeatured).slice(0, 4);
  const trendingProducts = products.slice(0, 8); // Just grab first 8 for demo

  return (
    <div className="home-page animate-fade-in">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-bg">
          <img 
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
            alt="Hero Background" 
          />
          <div className="hero-overlay"></div>
        </div>
        <div className="container hero-content">
          <span className="hero-badge animate-slide-up">New Collection 2026</span>
          <h1 className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
            Elevate Your <br /> Everyday Style
          </h1>
          <p className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
            Discover our curated collection of premium fashion, electronics, and home essentials designed for modern living.
          </p>
          <div className="hero-actions animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <Link to="/shop" className="btn btn-primary">
              Shop Now <ArrowRight size={18} />
            </Link>
            <Link to="/shop?category=fashion" className="btn btn-outline-white">
              Explore Fashion
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon"><Truck size={24} /></div>
              <div>
                <h3>Free Shipping</h3>
                <p>On all orders over $100</p>
              </div>
            </div>
            <div className="feature-item">
              <div className="feature-icon"><ShieldCheck size={24} /></div>
              <div>
                <h3>Secure Payment</h3>
                <p>100% secure checkout</p>
              </div>
            </div>
            <div className="feature-item">
              <div className="feature-icon"><Clock size={24} /></div>
              <div>
                <h3>24/7 Support</h3>
                <p>Dedicated support anytime</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section section-padding">
        <div className="container">
          <div className="section-header">
            <h2>Shop by Category</h2>
            <Link to="/shop" className="view-all-link">View All <ArrowRight size={16} /></Link>
          </div>
          <div className="categories-grid">
            {categories.map(category => (
              <Link to={`/shop?category=${category.id}`} key={category.id} className="category-card group">
                <img src={category.image} alt={category.name} loading="lazy" />
                <div className="category-overlay">
                  <h3>{category.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-section section-padding bg-surface">
        <div className="container">
          <div className="section-header text-center justify-center">
            <h2>Featured Products</h2>
            <p className="text-muted mt-2">Handpicked quality products just for you</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="promo-banner section-padding">
        <div className="container">
          <div className="promo-content">
            <h2>Minimalist Smart Home</h2>
            <p>Upgrade your living space with our new collection of smart home devices.</p>
            <Link to="/shop?category=home" className="btn btn-primary">Discover More</Link>
          </div>
        </div>
      </section>

      {/* Trending Products */}
      <section className="trending-section section-padding">
        <div className="container">
          <div className="section-header">
            <h2>Trending Now</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4">
            {trendingProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter-section">
        <div className="container">
          <div className="newsletter-container">
            <h2>Join Our Newsletter</h2>
            <p>Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.</p>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Enter your email address" required />
              <button type="submit" className="btn btn-primary">Subscribe</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
