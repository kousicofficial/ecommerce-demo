import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Search, Heart, User, Menu, X } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery)}`);
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <>
      <header className="navbar">
        <div className="container navbar-container">
          <div className="navbar-left">
            <button 
              className="mobile-menu-btn" 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <Link to="/" className="navbar-logo">
              UrbanCart<span>.</span>
            </Link>
          </div>

          <nav className={`navbar-links ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
            <Link to="/" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
            <Link to="/shop" onClick={() => setIsMobileMenuOpen(false)}>Shop</Link>
            <Link to="/shop?category=fashion" onClick={() => setIsMobileMenuOpen(false)}>Fashion</Link>
            <Link to="/shop?category=electronics" onClick={() => setIsMobileMenuOpen(false)}>Electronics</Link>
          </nav>

          <div className="navbar-actions">
            <button 
              className="icon-btn" 
              aria-label="Search"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
            >
              <Search size={20} />
            </button>
            <Link to="/profile" className="icon-btn" aria-label="Profile">
              <User size={20} />
            </Link>
            <Link to="/wishlist" className="icon-btn" aria-label="Wishlist">
              <Heart size={20} />
              <span className="badge">0</span>
            </Link>
            <Link to="/cart" className="icon-btn" aria-label="Cart">
              <ShoppingBag size={20} />
              <span className="badge">3</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Search Overlay */}
      {isSearchOpen && (
        <div className="search-overlay animate-fade-in">
          <div className="container">
            <form className="search-form" onSubmit={handleSearchSubmit}>
              <Search size={24} className="search-icon-large text-muted" />
              <input 
                type="text" 
                placeholder="Search for products, categories..." 
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="button" className="close-search-btn" onClick={() => setIsSearchOpen(false)}>
                <X size={24} />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
