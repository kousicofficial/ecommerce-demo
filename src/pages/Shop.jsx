import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, ChevronDown, Search } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';
import './Shop.css';

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(categoryParam || 'all');
  const [sortBy, setSortBy] = useState('featured');
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  // Update URL and state when category changes
  useEffect(() => {
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    } else {
      setSelectedCategory('all');
    }
  }, [categoryParam]);

  const handleCategoryChange = (catId) => {
    if (catId === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', catId);
    }
    setSearchParams(searchParams);
  };

  // Filter and sort products
  let filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (sortBy === 'price-low') {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'newest') {
    filteredProducts.sort((a, b) => (b.isNew === a.isNew) ? 0 : b.isNew ? 1 : -1);
  }

  return (
    <div className="shop-page container animate-fade-in section-padding">
      <div className="shop-header">
        <h1>{selectedCategory === 'all' ? 'All Products' : categories.find(c => c.id === selectedCategory)?.name || 'Shop'}</h1>
        <p className="text-muted">Showing {filteredProducts.length} results</p>
      </div>

      <div className="shop-layout">
        {/* Mobile Filter Toggle */}
        <div className="mobile-filter-bar">
          <button 
            className="btn btn-outline-white text-main" 
            style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-main)' }}
            onClick={() => setIsMobileFiltersOpen(!isMobileFiltersOpen)}
          >
            <Filter size={18} /> Filters
          </button>
          
          <div className="sort-dropdown">
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="featured">Featured</option>
              <option value="newest">Newest Arrivals</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
            <ChevronDown size={16} className="dropdown-icon" />
          </div>
        </div>

        {/* Sidebar Filters */}
        <aside className={`shop-sidebar ${isMobileFiltersOpen ? 'open' : ''}`}>
          <div className="filter-section">
            <h3>Search</h3>
            <div className="search-input-wrapper">
              <Search size={18} className="search-icon" />
              <input 
                type="text" 
                placeholder="Search products..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="filter-section">
            <h3>Categories</h3>
            <ul className="category-list">
              <li>
                <label className="radio-label">
                  <input 
                    type="radio" 
                    name="category" 
                    checked={selectedCategory === 'all'}
                    onChange={() => handleCategoryChange('all')}
                  />
                  <span>All Categories</span>
                </label>
              </li>
              {categories.map(category => (
                <li key={category.id}>
                  <label className="radio-label">
                    <input 
                      type="radio" 
                      name="category" 
                      checked={selectedCategory === category.id}
                      onChange={() => handleCategoryChange(category.id)}
                    />
                    <span>{category.name}</span>
                  </label>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="filter-section">
            <h3>Price Range</h3>
            <ul className="category-list">
              <li>
                <label className="radio-label">
                  <input type="radio" name="price" defaultChecked />
                  <span>All Prices</span>
                </label>
              </li>
              <li>
                <label className="radio-label">
                  <input type="radio" name="price" />
                  <span>Under $50</span>
                </label>
              </li>
              <li>
                <label className="radio-label">
                  <input type="radio" name="price" />
                  <span>$50 - $100</span>
                </label>
              </li>
              <li>
                <label className="radio-label">
                  <input type="radio" name="price" />
                  <span>Over $100</span>
                </label>
              </li>
            </ul>
          </div>
        </aside>

        {/* Product Grid */}
        <main className="shop-main">
          {/* Desktop Sort Bar */}
          <div className="desktop-sort-bar">
            <span>Showing {filteredProducts.length} results</span>
            <div className="sort-dropdown">
              <span className="sort-label">Sort by:</span>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="featured">Featured</option>
                <option value="newest">Newest Arrivals</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
              <ChevronDown size={16} className="dropdown-icon" />
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>No products found</h3>
              <p className="text-muted">Try adjusting your search or filters to find what you're looking for.</p>
              <button 
                className="btn btn-primary mt-4"
                onClick={() => {
                  setSearchQuery('');
                  handleCategoryChange('all');
                }}
              >
                Clear All Filters
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
