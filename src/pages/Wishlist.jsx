import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';

export default function Wishlist() {
  return (
    <div className="container section-padding text-center animate-fade-in" style={{ minHeight: 'calc(100vh - var(--header-height) - 200px)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ backgroundColor: 'var(--color-surface)', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto var(--space-6)' }}>
        <Heart size={40} className="text-muted" />
      </div>
      <h1 className="font-display mb-4">Your Wishlist</h1>
      <p className="text-muted mb-8" style={{ maxWidth: '400px', margin: '0 auto 2rem' }}>
        Items added to your favorites will appear here. Start exploring our collection to find products you love.
      </p>
      <Link to="/shop" className="btn btn-primary">
        Explore Products
      </Link>
    </div>
  );
}
