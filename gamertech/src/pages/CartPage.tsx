import { Link } from 'react-router-dom';
import { StoreHeader } from '../components/Header';
import { useCart } from '../context/CartContext';
import { useEffect, useState } from 'react';
import '../styles/cart.css';

// A simple animated number counter for the total
function AnimatedTotal({ value }: { value: number }) {
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    // Simple interpolation
    const duration = 500;
    const steps = 20;
    const stepTime = duration / steps;
    const diff = value - displayValue;

    if (diff === 0) return;

    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      setDisplayValue(prev => {
        const next = prev + diff / steps;
        // Last step exact match
        if (currentStep >= steps) {
          clearInterval(timer);
          return value;
        }
        return next;
      });
    }, stepTime);

    return () => clearInterval(timer);
  }, [value, displayValue]);

  return (
    <span className="cart-total-value font-display pulse-text">
      ₱{displayValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
    </span>
  );
}

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();

  return (
    <div className="page-transition">
      <StoreHeader />
      <main className="cart-page-container">
        <h1 className="glitch-text cart-title" data-text="Your Inventory">Your Inventory</h1>
        <div id="cartItems" className="glass-panel cart-items-container">
          {cart.length === 0 ? (
            <div className="cart-empty-state fade-in-up">
              <div className="empty-cart-icon float-anim">
                <svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                </svg>
              </div>
              <h2>Inventory Empty</h2>
              <p>Looks like you haven't requisitioned any hardware yet.</p>
              <Link to="/store" className="btn-cyber mt-4">
                <span className="btn-content">Browse Systems</span>
              </Link>
            </div>
          ) : (
            <div className="cart-list">
              <div className="cart-list-header hidden-mobile">
                <span className="col-product">Product</span>
                <span className="col-qty">Quantity</span>
                <span className="col-price">Subtotal</span>
                <span className="col-action"></span>
              </div>
              {cart.map((item, index) => {
                // Remove commas and PHP sign to parse numeric for subtotal
                const numPrice = parseFloat(item.price.replace(/[^\d.-]/g, '')) || 0;
                const subtotal = numPrice * (item.quantity || 1);

                return (
                  <div className="cart-item-row slide-in-right" key={index} style={{ animationDelay: `${index * 0.1}s` }}>
                    <div className="col-product">
                      {item.image ? (
                        <div className="cart-img-wrap">
                          <img src={item.image} alt={item.name} className="cart-item-img" />
                        </div>
                      ) : (
                        <div className="cart-img-wrap cart-item-img-placeholder">GT</div>
                      )}
                      <span className="cart-item-name">{item.name}</span>
                    </div>

                    <div className="col-qty">
                      <div className="qty-controls">
                        <button className="qty-btn" onClick={() => updateQuantity(index, (item.quantity || 1) - 1)} aria-label="Decrease quantity">
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /></svg>
                        </button>
                        <span className="qty-value font-display">{item.quantity || 1}</span>
                        <button className="qty-btn" onClick={() => updateQuantity(index, (item.quantity || 1) + 1)} aria-label="Increase quantity">
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
                        </button>
                      </div>
                    </div>

                    <div className="col-price">
                      <span className="cart-item-price font-display">
                        ₱{subtotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </span>
                    </div>

                    <div className="col-action">
                      <button className="remove-item-btn" onClick={() => removeFromCart(index)} title="Remove Item" aria-label="Remove item">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <>
            <div className="cart-total-section glass-panel slide-in-up">
              <span className="cart-total-label">Grand Total</span>
              <AnimatedTotal value={cartTotal} />
            </div>
            <div className="checkout-actions">
              <Link to="/store" className="btn-outline">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" /></svg>
                Continue Shopping
              </Link>
              <Link to="/checkout" className="btn-cyber btn-lg">
                <span className="btn-content">
                  PROCEED TO CHECKOUT
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
                </span>
              </Link>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
