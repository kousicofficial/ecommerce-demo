import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Truck, RotateCcw, ShieldCheck, Heart, ShoppingBag, Minus, Plus } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import './ProductDetails.css';

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find(p => p.id === id);
  
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');

  if (!product) {
    return (
      <div className="container section-padding text-center">
        <h2>Product not found</h2>
        <Link to="/shop" className="btn btn-primary mt-4">Return to Shop</Link>
      </div>
    );
  }

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleDecrease = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const handleIncrease = () => {
    setQuantity(quantity + 1);
  };

  return (
    <div className="product-details-page animate-fade-in">
      {/* Breadcrumb */}
      <div className="bg-surface py-4">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span className="separator">/</span>
            <Link to={`/shop?category=${product.category}`}>
              <span className="capitalize">{product.category}</span>
            </Link>
            <span className="separator">/</span>
            <span className="current">{product.name}</span>
          </div>
        </div>
      </div>

      <div className="container section-padding">
        <div className="product-details-grid">
          {/* Image Gallery */}
          <div className="product-gallery">
            <div className="main-image">
              {product.isNew && <span className="product-badge">New</span>}
              {product.originalPrice && <span className="product-badge discount">Sale</span>}
              <img src={product.image} alt={product.name} />
            </div>
            {/* In a real app, we'd map over multiple images here */}
            <div className="thumbnail-list">
              <div className="thumbnail active">
                <img src={product.image} alt={`${product.name} view 1`} />
              </div>
              <div className="thumbnail">
                <img src={product.image} alt={`${product.name} view 2`} style={{ filter: 'grayscale(50%)' }} />
              </div>
              <div className="thumbnail">
                <img src={product.image} alt={`${product.name} view 3`} style={{ filter: 'sepia(50%)' }} />
              </div>
            </div>
          </div>

          {/* Product Info */}
          <div className="product-info-block">
            <h1 className="product-title">{product.name}</h1>
            
            <div className="product-meta">
              <div className="product-rating">
                <div className="stars">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={16} 
                      className={i < Math.floor(product.rating) ? "star-icon filled" : "star-icon"} 
                    />
                  ))}
                </div>
                <span>{product.rating} ({product.reviews} reviews)</span>
              </div>
              <span className="in-stock-badge">In Stock</span>
            </div>

            <div className="product-pricing">
              <span className="price">${product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <span className="original-price">${product.originalPrice.toFixed(2)}</span>
              )}
            </div>

            <p className="product-short-desc">
              Experience the perfect blend of style and functionality. This premium item is crafted with care to elevate your everyday lifestyle, featuring high-quality materials and exquisite attention to detail.
            </p>

            <div className="product-actions-form">
              <div className="quantity-selector">
                <button type="button" onClick={handleDecrease} aria-label="Decrease quantity">
                  <Minus size={16} />
                </button>
                <input type="number" value={quantity} readOnly />
                <button type="button" onClick={handleIncrease} aria-label="Increase quantity">
                  <Plus size={16} />
                </button>
              </div>
              
              <div className="action-buttons">
                <button className="btn btn-primary add-to-cart-btn">
                  <ShoppingBag size={20} /> Add to Cart
                </button>
                <button className="btn btn-outline-white wishlist-btn" style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-main)' }}>
                  <Heart size={20} />
                </button>
              </div>
            </div>

            <div className="product-features">
              <div className="feature">
                <Truck size={20} />
                <div>
                  <strong>Free Delivery</strong>
                  <p>Enter your postal code for Delivery Availability</p>
                </div>
              </div>
              <div className="feature">
                <RotateCcw size={20} />
                <div>
                  <strong>Return Delivery</strong>
                  <p>Free 30 Days Delivery Returns.</p>
                </div>
              </div>
              <div className="feature">
                <ShieldCheck size={20} />
                <div>
                  <strong>1 Year Warranty</strong>
                  <p>Guaranteed quality and durability.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="product-tabs-section mt-16">
          <div className="tabs-header">
            <button 
              className={`tab-btn ${activeTab === 'description' ? 'active' : ''}`}
              onClick={() => setActiveTab('description')}
            >
              Description
            </button>
            <button 
              className={`tab-btn ${activeTab === 'specifications' ? 'active' : ''}`}
              onClick={() => setActiveTab('specifications')}
            >
              Specifications
            </button>
            <button 
              className={`tab-btn ${activeTab === 'reviews' ? 'active' : ''}`}
              onClick={() => setActiveTab('reviews')}
            >
              Reviews ({product.reviews})
            </button>
          </div>
          
          <div className="tabs-content">
            {activeTab === 'description' && (
              <div className="tab-pane animate-fade-in">
                <h3>Product Description</h3>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                </p>
                <p>
                  Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.
                </p>
              </div>
            )}
            
            {activeTab === 'specifications' && (
              <div className="tab-pane animate-fade-in">
                <h3>Technical Specifications</h3>
                <table className="specs-table">
                  <tbody>
                    <tr>
                      <td>Weight</td>
                      <td>1.2 kg</td>
                    </tr>
                    <tr>
                      <td>Dimensions</td>
                      <td>20 × 15 × 10 cm</td>
                    </tr>
                    <tr>
                      <td>Materials</td>
                      <td>Premium Grade Quality</td>
                    </tr>
                    <tr>
                      <td>Color</td>
                      <td>Black / Silver</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
            
            {activeTab === 'reviews' && (
              <div className="tab-pane animate-fade-in">
                <h3>Customer Reviews</h3>
                <div className="flex items-center gap-4 mb-6">
                  <div className="text-4xl font-display font-bold">{product.rating}</div>
                  <div>
                    <div className="stars">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          size={18} 
                          className={i < Math.floor(product.rating) ? "star-icon filled" : "star-icon"} 
                        />
                      ))}
                    </div>
                    <div className="text-muted text-sm mt-1">Based on {product.reviews} reviews</div>
                  </div>
                </div>
                <p className="text-muted">Detailed reviews would be displayed here.</p>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="related-products mt-16">
            <h2 className="mb-6 font-display text-2xl">You Might Also Like</h2>
            <div className="grid grid-cols-2 md:grid-cols-4">
              {relatedProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
