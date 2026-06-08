import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import './ProductCard.css';

export default function ProductCard({ product }) {
  const { id, name, price, originalPrice, image, rating, reviews, isNew } = product;
  
  return (
    <div className="product-card group">
      <div className="product-image-container">
        {isNew && <span className="product-badge">New</span>}
        {originalPrice && <span className="product-badge discount">Sale</span>}
        
        <Link to={`/product/${id}`}>
          <img src={image} alt={name} className="product-image" loading="lazy" />
        </Link>
        
        <div className="product-actions">
          <button className="action-btn" aria-label="Add to wishlist">
            <Heart size={18} />
          </button>
          <button className="action-btn primary" aria-label="Add to cart">
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>
      
      <div className="product-info">
        <div className="product-rating">
          <Star size={14} className="star-icon filled" />
          <span>{rating} ({reviews})</span>
        </div>
        
        <Link to={`/product/${id}`} className="product-name">
          <h3>{name}</h3>
        </Link>
        
        <div className="product-price-row">
          <span className="product-price">${price.toFixed(2)}</span>
          {originalPrice && (
            <span className="product-original-price">${originalPrice.toFixed(2)}</span>
          )}
        </div>
      </div>
    </div>
  );
}
