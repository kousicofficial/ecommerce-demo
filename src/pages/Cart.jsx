import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Minus, Plus, ArrowRight } from 'lucide-react';
import { products } from '../data/products';
import './Cart.css';

export default function Cart() {
  // Mock cart items using the first two products
  const [cartItems, setCartItems] = useState([
    { product: products[0], quantity: 1, id: 'cart-1' },
    { product: products[1], quantity: 2, id: 'cart-2' }
  ]);

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    setCartItems(cartItems.map(item => 
      item.id === id ? { ...item, quantity: newQuantity } : item
    ));
  };

  const removeItem = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const shipping = subtotal > 100 ? 0 : 15.00;
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + shipping + tax;

  if (cartItems.length === 0) {
    return (
      <div className="container section-padding text-center animate-fade-in">
        <h1 className="font-display mb-6">Your Cart is Empty</h1>
        <p className="text-muted mb-8">Looks like you haven't added anything to your cart yet.</p>
        <Link to="/shop" className="btn btn-primary">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="container section-padding animate-fade-in">
      <h1 className="font-display mb-8">Shopping Cart</h1>
      
      <div className="cart-layout">
        <div className="cart-items-container">
          <div className="cart-header">
            <span>Product</span>
            <span>Quantity</span>
            <span>Total</span>
          </div>
          
          <div className="cart-items">
            {cartItems.map(item => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-product">
                  <button 
                    className="remove-btn" 
                    onClick={() => removeItem(item.id)}
                    aria-label="Remove item"
                  >
                    <Trash2 size={18} />
                  </button>
                  <img src={item.product.image} alt={item.product.name} className="cart-item-img" />
                  <div className="cart-item-info">
                    <Link to={`/product/${item.product.id}`}>
                      <h3>{item.product.name}</h3>
                    </Link>
                    <span className="cart-item-price">${item.product.price.toFixed(2)}</span>
                  </div>
                </div>
                
                <div className="cart-item-quantity">
                  <div className="quantity-selector small">
                    <button type="button" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                      <Minus size={14} />
                    </button>
                    <input type="number" value={item.quantity} readOnly />
                    <button type="button" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
                
                <div className="cart-item-total">
                  ${(item.product.price * item.quantity).toFixed(2)}
                </div>
              </div>
            ))}
          </div>
          
          <div className="cart-actions mt-6">
            <Link to="/shop" className="btn btn-outline-white" style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-main)' }}>
              Continue Shopping
            </Link>
          </div>
        </div>
        
        <div className="cart-summary">
          <h3>Order Summary</h3>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
          </div>
          <div className="summary-row">
            <span>Estimated Tax</span>
            <span>${tax.toFixed(2)}</span>
          </div>
          
          <div className="summary-divider"></div>
          
          <div className="summary-row total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          
          <Link to="/checkout" className="btn btn-primary checkout-btn mt-6">
            Proceed to Checkout <ArrowRight size={18} />
          </Link>
          
          <div className="secure-checkout-msg mt-4">
            <ShieldCheck size={16} className="text-success" />
            <span>Secure Checkout Guaranteed</span>
          </div>
        </div>
      </div>
    </div>
  );
}
