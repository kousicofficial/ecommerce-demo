import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CreditCard, Truck, ShieldCheck, Lock } from 'lucide-react';
import './Checkout.css';

export default function Checkout() {
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  
  const handleCheckout = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    // Simulate API call
    setTimeout(() => {
      setIsProcessing(false);
      navigate('/orders'); // Redirect to orders history after success
    }, 2000);
  };

  return (
    <div className="container section-padding animate-fade-in">
      <h1 className="font-display mb-8">Checkout</h1>
      
      <div className="checkout-layout">
        <form className="checkout-form-container" onSubmit={handleCheckout}>
          {/* Shipping Information */}
          <div className="checkout-section">
            <div className="section-title">
              <Truck size={20} />
              <h2>Shipping Information</h2>
            </div>
            
            <div className="form-grid">
              <div className="form-group">
                <label>First Name</label>
                <input type="text" required placeholder="John" />
              </div>
              <div className="form-group">
                <label>Last Name</label>
                <input type="text" required placeholder="Doe" />
              </div>
              <div className="form-group full-width">
                <label>Email Address</label>
                <input type="email" required placeholder="john@example.com" />
              </div>
              <div className="form-group full-width">
                <label>Address</label>
                <input type="text" required placeholder="123 Main St" />
              </div>
              <div className="form-group">
                <label>City</label>
                <input type="text" required placeholder="New York" />
              </div>
              <div className="form-group">
                <label>State / Province</label>
                <input type="text" required placeholder="NY" />
              </div>
              <div className="form-group">
                <label>ZIP / Postal Code</label>
                <input type="text" required placeholder="10001" />
              </div>
              <div className="form-group">
                <label>Country</label>
                <select required>
                  <option value="us">United States</option>
                  <option value="ca">Canada</option>
                  <option value="uk">United Kingdom</option>
                  <option value="au">Australia</option>
                </select>
              </div>
            </div>
          </div>

          {/* Payment Information */}
          <div className="checkout-section mt-8">
            <div className="section-title">
              <CreditCard size={20} />
              <h2>Payment Method</h2>
            </div>
            
            <div className="payment-methods">
              <label className="payment-method active">
                <input type="radio" name="payment" defaultChecked />
                <div className="method-details">
                  <span className="method-name">Credit Card</span>
                  <div className="method-icons">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/200px-Mastercard-logo.svg.png" alt="Mastercard" height="20" />
                    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/200px-Visa_Inc._logo.svg.png" alt="Visa" height="20" />
                  </div>
                </div>
              </label>
              <label className="payment-method">
                <input type="radio" name="payment" />
                <div className="method-details">
                  <span className="method-name">PayPal</span>
                  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/PayPal.svg/200px-PayPal.svg.png" alt="PayPal" height="20" />
                </div>
              </label>
            </div>

            <div className="credit-card-form mt-6">
              <div className="form-group full-width">
                <label>Card Number</label>
                <div className="input-with-icon">
                  <input type="text" required placeholder="0000 0000 0000 0000" maxLength="19" />
                  <CreditCard size={18} className="input-icon" />
                </div>
              </div>
              <div className="form-group full-width">
                <label>Name on Card</label>
                <input type="text" required placeholder="John Doe" />
              </div>
              <div className="form-group">
                <label>Expiration Date</label>
                <input type="text" required placeholder="MM/YY" maxLength="5" />
              </div>
              <div className="form-group">
                <label>CVC</label>
                <div className="input-with-icon">
                  <input type="text" required placeholder="123" maxLength="4" />
                  <Lock size={18} className="input-icon" />
                </div>
              </div>
            </div>
          </div>

          <button type="submit" className="btn btn-primary place-order-btn mt-8" disabled={isProcessing}>
            {isProcessing ? 'Processing...' : 'Place Order'}
          </button>
        </form>
        
        <div className="checkout-summary">
          <h3>Order Summary</h3>
          <div className="summary-items">
            {/* Hardcoded for demo */}
            <div className="summary-item">
              <div className="item-img">
                <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80" alt="Watch" />
                <span className="item-qty">1</span>
              </div>
              <div className="item-name">Minimalist Chronograph Watch</div>
              <div className="item-price">$199.99</div>
            </div>
            <div className="summary-item">
              <div className="item-img">
                <img src="https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80" alt="Headphones" />
                <span className="item-qty">2</span>
              </div>
              <div className="item-name">Sony Noise Cancelling Headphones</div>
              <div className="item-price">$696.00</div>
            </div>
          </div>
          
          <div className="summary-totals mt-6">
            <div className="summary-row">
              <span>Subtotal</span>
              <span>$895.99</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="summary-row">
              <span>Estimated Tax</span>
              <span>$71.68</span>
            </div>
            
            <div className="summary-divider"></div>
            
            <div className="summary-row total">
              <span>Total</span>
              <span>$967.67</span>
            </div>
          </div>
          
          <div className="secure-checkout-msg mt-6">
            <ShieldCheck size={20} className="text-success" />
            <div>
              <strong>Secure Checkout</strong>
              <p className="text-muted text-sm">Your payment information is processed securely. We do not store credit card details nor have access to your credit card information.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
