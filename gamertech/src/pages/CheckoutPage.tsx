import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import '../styles/checkout.css';

export default function CheckoutPage() {
  const { cart, clearCart, cartTotal } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'gcash' | 'card'>('cod');

  const [submitted, setSubmitted] = useState(false);
  const [submittedOrderId, setSubmittedOrderId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const markerRef = useRef<any>(null);

  useEffect(() => {
    // Only initialize map if we are on step 2 and the container exists
    if (step !== 2 || !mapContainerRef.current) {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
        markerRef.current = null;
      }
      return;
    }

    if (mapInstanceRef.current) return; // already initialized

    // Access Leaflet from window global
    const L = (window as any).L;
    if (!L) return;

    // Manila default coordinates
    const defaultLat = 14.5995;
    const defaultLng = 120.9842;

    const map = L.map(mapContainerRef.current).setView([defaultLat, defaultLng], 13);
    mapInstanceRef.current = map;

    // Dark-themed tiles to match premium look!
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
      subdomains: 'abcd',
      maxZoom: 20
    }).addTo(map);

    // Custom marker icon using simple CSS to avoid unpkg icon relative path issues
    const customIcon = L.divIcon({
      className: 'custom-map-pin',
      html: `<div style="
        width: 14px; 
        height: 14px; 
        background: #00ff88; 
        border: 2px solid #fff; 
        border-radius: 50%; 
        box-shadow: 0 0 10px #00ff88;
      "></div>`,
      iconSize: [14, 14],
      iconAnchor: [7, 7]
    });

    const marker = L.marker([defaultLat, defaultLng], { draggable: true, icon: customIcon }).addTo(map);
    markerRef.current = marker;

    const updateAddressFromLatLng = async (lat: number, lng: number) => {
      try {
        const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`);
        const data = await response.json();
        if (data && data.display_name) {
          setAddress(data.display_name);
        }
      } catch (err) {
        console.error(err);
      }
    };

    marker.on('dragend', (e: any) => {
      const { lat, lng } = e.target.getLatLng();
      updateAddressFromLatLng(lat, lng);
    });

    map.on('click', (e: any) => {
      const { lat, lng } = e.latlng;
      marker.setLatLng([lat, lng]);
      updateAddressFromLatLng(lat, lng);
    });

    // Cleanup on unmount or step change
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
        markerRef.current = null;
      }
    };
  }, [step]);

  const handleLocateMe = () => {
    if (!navigator.geolocation) {
      showToast('Geolocation is not supported by your browser', 'error');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        const L = (window as any).L;
        if (mapInstanceRef.current && markerRef.current && L) {
          mapInstanceRef.current.setView([latitude, longitude], 16);
          markerRef.current.setLatLng([latitude, longitude]);
          
          // geocode
          try {
            const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
            const data = await response.json();
            if (data && data.display_name) {
              setAddress(data.display_name);
              showToast('Location updated successfully!', 'success');
            }
          } catch (err) {
            showToast('Failed to get address for your coordinates', 'warning');
          }
        }
      },
      () => {
        showToast('Unable to retrieve your location', 'error');
      }
    );
  };

  const handleSearchAddress = async () => {
    if (!address.trim()) return;
    try {
      const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}`);
      const data = await response.json();
      if (data && data.length > 0) {
        const { lat, lon } = data[0];
        const latitude = parseFloat(lat);
        const longitude = parseFloat(lon);
        
        if (mapInstanceRef.current && markerRef.current) {
          mapInstanceRef.current.setView([latitude, longitude], 15);
          markerRef.current.setLatLng([latitude, longitude]);
          showToast('Map updated to search address!', 'success');
        }
      } else {
        showToast('Address not found on map', 'warning');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleNextStep = () => {
    if (step === 1 && cart.length === 0) {
      showToast('Cart is empty', 'error');
      return;
    }
    if (step === 2) {
      if (!fullName.trim() || !contact.trim() || !address.trim()) {
        showToast('Please fill all billing details', 'warning');
        return;
      }
      const phContactRegex = /^(09|\+639)\d{9}$/;
      if (!phContactRegex.test(contact.trim())) {
        showToast('Please enter a valid Philippine contact number (e.g. 09123456789 or +639123456789)', 'error');
        return;
      }
    }
    setStep((prev) => (prev + 1) as 1 | 2 | 3);
  };

  const handlePrevStep = () => {
    setStep((prev) => (prev - 1) as 1 | 2 | 3);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    setLoading(true);

    try {
      // Append payment method info to address for now to ensure it gets saved
      const finalAddress = `${address} (Payment: ${paymentMethod.toUpperCase()})`;

      const { data: orderData, error: orderError } = await supabase
        .from('orders')
        .insert({ full_name: fullName, contact, address: finalAddress })
        .select();

      if (orderError) throw orderError;
      if (!orderData || orderData.length === 0) throw new Error('No order returned');

      const orderId = orderData[0].id;

      const itemsData: any[] = [];
      cart.forEach(item => {
        const qty = item.quantity || 1;
        for (let i = 0; i < qty; i++) {
          itemsData.push({
            order_id: orderId,
            product_name: item.name,
            product_price: item.price,
            product_image: item.image || ''
          });
        }
      });

      const { error: itemsError } = await supabase.from('order_items').insert(itemsData);
      if (itemsError) throw itemsError;

      // Deduct stock
      for (const item of cart) {
        // Fetch the absolute latest stock from DB to avoid cart staleness
        const { data: prodData } = await supabase.from('products').select('id, stock').eq('name', item.name).single();
        if (prodData) {
          const currentStock = typeof prodData.stock === 'number' ? prodData.stock : 10;
          const newStock = Math.max(0, currentStock - (item.quantity || 1));
          const { error: updateError } = await supabase.from('products').update({ stock: newStock }).eq('id', prodData.id);
          if (updateError) console.error('Failed to deduct stock:', updateError);
        }
      }

      clearCart();
      setSubmittedOrderId(orderId);
      setSubmitted(true);
      showToast('Payment processed successfully!', 'success');
    } catch (err: any) {
      showToast('Error placing order: ' + (err.message || 'Unknown error'), 'error');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="checkout-page page-transition">
        <div className="checkout-wrapper">
          <div className="order-container single-column glass-panel">
            <div className="success-message">
              <div className="success-icon pulse-glow">
                <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
              </div>
              <h1 className="glitch-text" data-text="TRANSACTION COMPLETE">TRANSACTION COMPLETE</h1>
              <p className="success-subtitle">Deployment authorized, Commander <strong>{fullName}</strong>.</p>

              <div className="receipt-box">
                <div className="receipt-row">
                  <span>Destination:</span>
                  <strong>{address}</strong>
                </div>
                <div className="receipt-row">
                  <span>Comms Link:</span>
                  <strong>{contact}</strong>
                </div>
                <div className="receipt-row">
                  <span>Payment Protocol:</span>
                  <strong style={{ color: 'var(--primary)' }}>{paymentMethod.toUpperCase()}</strong>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginTop: '1.5rem' }}>
                <button onClick={() => navigate(`/purchases?track=${submittedOrderId || ''}`)} className="btn-outline glow-on-hover">
                  <span>TRACK ORDER</span>
                </button>
                <button onClick={() => navigate('/store')} className="btn-cyber glow-on-hover">
                  <span className="btn-content">RETURN TO HQ</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page page-transition">
      <Link to="/cart" className="store-header back-link">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
        <span>Abort Checkout</span>
      </Link>

      <div className="checkout-wrapper">
        <div className="checkout-steps">
          <div className={`step ${step >= 1 ? 'active' : ''} ${step > 1 ? 'completed' : ''}`}>
            <div className="step-number">1</div>
            <div className="step-label">Requisition</div>
          </div>
          <div className="step-divider"></div>
          <div className={`step ${step >= 2 ? 'active' : ''} ${step > 2 ? 'completed' : ''}`}>
            <div className="step-number">2</div>
            <div className="step-label">Coordinates</div>
          </div>
          <div className="step-divider"></div>
          <div className={`step ${step >= 3 ? 'active' : ''}`}>
            <div className="step-number">3</div>
            <div className="step-label">Authorization</div>
          </div>
        </div>

        <div className="order-container glass-panel">
          {/* STEP 1: SUMMARY */}
          {step === 1 && (
            <div className="checkout-step-content fade-in-up">
              <h2 className="step-title">Order Summary</h2>
              <div className="product-summary">
                {cart.length > 0 ? cart.map((item, i) => (
                  <div className="cart-item-row" key={i}>
                    {item.image ? (
                      <img src={item.image} alt={item.name} className="cart-item-img" />
                    ) : (
                      <div className="cart-item-img-placeholder">GT</div>
                    )}
                    <div className="item-details">
                      <span className="item-name">{item.name}</span>
                      {(item.quantity || 1) > 1 && (
                        <span className="item-qty badge-glow">Qty: {item.quantity}</span>
                      )}
                    </div>
                    <span className="item-price font-display">{item.price}</span>
                  </div>
                )) : (
                  <div className="empty-cart-message">
                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
                    <p>Your cart is empty.</p>
                  </div>
                )}

                {cart.length > 0 && (
                  <div className="checkout-total-box">
                    <span>Grand Total</span>
                    <span className="total-amount">₱{cartTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                  </div>
                )}
              </div>
              <div className="step-actions">
                <button
                  className="btn-cyber right"
                  onClick={handleNextStep}
                  disabled={cart.length === 0}
                >
                  <span className="btn-content">Proceed <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></span>
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: BILLING */}
          {step === 2 && (
            <div className="checkout-step-content fade-in-up">
              <h2 className="step-title">Delivery Coordinates</h2>
              <form className="billing-form">
                <div className="form-group">
                  <label htmlFor="full_name">Recipient Identity</label>
                  <input type="text" id="full_name" className="cyber-input" placeholder="Enter Full Name" required value={fullName} onChange={e => setFullName(e.target.value)} />
                </div>
                <div className="form-group">
                  <label htmlFor="contact">Comms Number</label>
                  <input 
                    type="tel" 
                    id="contact" 
                    className="cyber-input" 
                    placeholder="+63 912 345 6789" 
                    required 
                    value={contact} 
                    onChange={e => {
                      const cleanVal = e.target.value.replace(/[^0-9+]/g, '');
                      setContact(cleanVal);
                    }} 
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="address">Dropzone Address</label>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
                      <textarea 
                        id="address" 
                        className="cyber-input" 
                        style={{ flex: 1, minWidth: '250px' }} 
                        rows={3} 
                        placeholder="Type address or click on the map to pin your location..." 
                        required 
                        value={address} 
                        onChange={e => setAddress(e.target.value)} 
                      />
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', justifyContent: 'center' }}>
                        <button 
                          type="button" 
                          onClick={handleSearchAddress} 
                          className="btn-cyber glow-on-hover" 
                          style={{ height: '38px', padding: '0 15px', fontSize: '0.8rem', whiteSpace: 'nowrap' }}
                        >
                          <span className="btn-content" style={{ padding: '0px' }}>🔍 FIND ADDRESS</span>
                        </button>
                        <button 
                          type="button" 
                          onClick={handleLocateMe} 
                          className="btn-outline glow-on-hover" 
                          style={{ height: '38px', padding: '0 15px', fontSize: '0.8rem', whiteSpace: 'nowrap' }}
                        >
                          <span>📍 LOCATE ME</span>
                        </button>
                      </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                      <span style={{ fontSize: '0.75rem', color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                        Interactive Map Preview (Drag Pin or Click Map to Select Location)
                      </span>
                      <div 
                        ref={mapContainerRef} 
                        style={{ 
                          width: '100%', 
                          height: '250px', 
                          borderRadius: '8px', 
                          border: '1px solid rgba(0,255,136,0.3)',
                          zIndex: 10
                        }} 
                      />
                    </div>
                  </div>
                </div>
              </form>
              <div className="step-actions split">
                <button className="btn-outline" onClick={handlePrevStep}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg> Back
                </button>
                <button className="btn-cyber" onClick={handleNextStep}>
                  <span className="btn-content">Continue <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></span>
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: PAYMENT */}
          {step === 3 && (
            <div className="checkout-step-content fade-in-up">
              <h2 className="step-title">Payment Authorization</h2>
              <div className="payment-methods">

                <label className={`payment-card ${paymentMethod === 'cod' ? 'selected' : ''}`}>
                  <input type="radio" name="payment" value="cod" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} />
                  <div className="payment-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/></svg>
                  </div>
                  <div className="payment-info">
                    <h4>Cash on Delivery (COD)</h4>
                    <p>Pay physically upon hardware drop-off.</p>
                  </div>
                  <div className="selection-ring"></div>
                </label>

                <label className={`payment-card ${paymentMethod === 'gcash' ? 'selected' : ''}`}>
                  <input type="radio" name="payment" value="gcash" checked={paymentMethod === 'gcash'} onChange={() => setPaymentMethod('gcash')} />
                  <div className="payment-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                  </div>
                  <div className="payment-info">
                    <h4>GCash E-Wallet</h4>
                    <p>Instant digital transfer protocol.</p>
                  </div>
                  <div className="selection-ring"></div>
                </label>

                <label className={`payment-card ${paymentMethod === 'card' ? 'selected' : ''}`}>
                  <input type="radio" name="payment" value="card" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} />
                  <div className="payment-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
                  </div>
                  <div className="payment-info">
                    <h4>Credit/Debit Card</h4>
                    <p>Visa, MasterCard secure gateway.</p>
                  </div>
                  <div className="selection-ring"></div>
                </label>
              </div>

              {/* Fake GCash / Card inputs to make it look functional if selected */}
              {paymentMethod === 'gcash' && (
                <div className="extra-payment-fields slide-down" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px', padding: '20px' }}>
                  <div style={{ color: 'var(--primary)', fontWeight: 'bold', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px', textAlign: 'center' }}>
                    Scan QR Code to Authorize Transaction
                  </div>

                  {/* Styled QR Code Scanner Container */}
                  <div className="qr-container">
                    <a href="https://www.gcash.com" target="_blank" rel="noopener noreferrer" style={{ display: 'block', width: '150px', height: '150px' }}>
                      <img
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent('https://www.gcash.com')}&color=00ff88&bgcolor=121212`}
                        alt="GCash Payment QR Code"
                        style={{ width: '100%', height: '100%', borderRadius: '4px', border: '1px solid rgba(255,255,255,0.1)' }}
                        title="Click to redirect to GCash"
                      />
                    </a>
                    {/* Animated Laser Scanning Line */}
                    <div className="qr-scanner-line"></div>
                  </div>

                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center', marginBottom: '5px' }}>
                    <span>Or click the QR code above to redirect directly to the GCash portal.</span>
                  </div>

                  <input type="tel" placeholder="Enter GCash Number (e.g. 09123456789)" className="cyber-input" style={{ width: '100%' }} />
                </div>
              )}
              {paymentMethod === 'card' && (
                <div className="extra-payment-fields slide-down">
                  <input type="text" placeholder="Card Number (0000 0000 0000 0000)" className="cyber-input mb-2" />
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <input type="text" placeholder="MM/YY" className="cyber-input" style={{ flex: 1 }} />
                    <input type="text" placeholder="CVC" className="cyber-input" style={{ flex: 1 }} />
                  </div>
                </div>
              )}

              <div className="step-actions split">
                <button className="btn-outline" onClick={handlePrevStep} disabled={loading}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg> Back
                </button>
                <button className="btn-cyber submit-order" onClick={handleSubmit} disabled={loading}>
                  <span className="btn-content">
                    {loading ? (
                      <span className="loading-spinner"></span>
                    ) : (
                      <>AUTHORIZE ₱{cartTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</>
                    )}
                  </span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

