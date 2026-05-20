import { useEffect, useState, useRef } from 'react';
import { supabase, type Product } from '../lib/supabase';
import { StoreHeader } from '../components/Header';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';


export default function StorePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const [addedIndex, setAddedIndex] = useState<number | null>(null);
  const [maxPrice, setMaxPrice] = useState(200000);
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [refreshing, setRefreshing] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const { data, error: fetchError } = await supabase.from('products').select('*');
      if (fetchError) throw fetchError;
      setProducts(data || []);
    } catch (e: any) {
      setError(e.message || 'Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    showToast('Re-scanning inventory database...', 'info');
    await loadProducts();
    setTimeout(() => {
      setRefreshing(false);
      showToast('Inventory database synchronized successfully.', 'success');
    }, 600);
  };

  const handleAddToCart = (product: Product, index: number) => {
    const stock = typeof product.stock === 'number' ? product.stock : 10;
    const success = addToCart({ name: product.name, price: product.price, image: product.image, quantity: 1, stock });
    if (success) {
      showToast(`${product.name} added to cart`, 'success');
      setAddedIndex(index);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setAddedIndex(null), 1000);
    } else {
      showToast(`Cannot add ${product.name}, stock limit reached.`, 'error');
    }
  };

  const parsePrice = (priceStr: string) => {
    const clean = priceStr.replace(/[^0-9.]/g, '');
    return parseFloat(clean) || 0;
  };

  const filtered = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchesPrice = parsePrice(p.price) <= maxPrice;
    const matchesBrand = selectedBrand === 'All' || p.name.toLowerCase().includes(selectedBrand.toLowerCase());
    return matchesSearch && matchesPrice && matchesBrand;
  });

  return (
    <div className="page-transition">
      <StoreHeader />
      <main className="store-main">
        <div className="store-hero">
          <h1 className="glitch-title" data-text="High-End Gaming Arsenal">High-End Gaming Arsenal</h1>
          <p className="store-subtitle">Dominate the competition with next-gen hardware</p>
        </div>

        <div className="store-controls fade-in-up" style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          gap: '24px', 
          background: 'linear-gradient(135deg, rgba(30, 30, 36, 0.7), rgba(20, 20, 24, 0.9))', 
          padding: '24px', 
          borderRadius: '16px', 
          border: '1px solid rgba(0, 255, 136, 0.15)', 
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5), inset 0 0 20px rgba(0, 255, 136, 0.02)',
          marginBottom: '35px' 
        }}>
          <style>{`
            @keyframes spin {
              from { transform: rotate(0deg); }
              to { transform: rotate(360deg); }
            }
            .refresh-spin-icon {
              animation: spin 1s linear infinite;
            }
            .brand-pill-btn {
              height: 34px;
              padding: 0 16px;
              fontSize: 0.75rem;
              borderRadius: 17px;
              letter-spacing: 0.5px;
              transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
              cursor: pointer;
              display: inline-flex;
              align-items: center;
              font-family: var(--font-display);
              font-weight: 700;
              text-transform: uppercase;
            }
            .price-slider-input::-webkit-slider-thumb {
              -webkit-appearance: none;
              appearance: none;
              width: 16px;
              height: 16px;
              border-radius: 50%;
              background: var(--primary);
              box-shadow: 0 0 8px var(--primary);
              cursor: pointer;
              transition: transform 0.1s ease;
            }
            .price-slider-input::-webkit-slider-thumb:hover {
              transform: scale(1.2);
            }
          `}</style>
          
          {/* Top Row: Search and Sync Controls */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '20px', flexWrap: 'wrap', width: '100%' }}>
            <div className="search-bar" style={{ margin: 0, flex: '1', minWidth: '280px', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.05)' }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                type="text"
                placeholder="Type to filter inventory..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                aria-label="Search products"
              />
            </div>
            
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
              <button 
                onClick={handleRefresh} 
                className="btn-outline glow-on-hover" 
                disabled={refreshing}
                style={{ 
                  height: '42px', 
                  padding: '0 20px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '8px', 
                  border: '1px solid rgba(0, 255, 136, 0.2)',
                  color: 'var(--primary)',
                  fontSize: '0.8rem',
                  fontFamily: 'var(--font-display)',
                  background: 'rgba(0, 255, 136, 0.03)'
                }}
              >
                <svg 
                  className={refreshing ? 'refresh-spin-icon' : ''} 
                  xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                >
                  <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/>
                </svg>
                SYNC DATABASE
              </button>
              
              {!loading && !error && (
                <span className="product-count badge-glow" style={{ height: '42px', display: 'inline-flex', alignItems: 'center', fontSize: '0.85rem' }}>
                  ⚡ {filtered.length} SYSTEM{filtered.length === 1 ? '' : 'S'} STAGED
                </span>
              )}
            </div>
          </div>

          {/* Bottom Grid: Brand Selector (Left) & Budget Threshold (Right) */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
            gap: '24px', 
            borderTop: '1px solid rgba(255,255,255,0.05)', 
            paddingTop: '20px' 
          }}>
            
            {/* Column 1: Brand Alliance pill list */}
            <div className="brand-selector-widget" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <span style={{ 
                fontSize: '0.75rem', 
                color: 'var(--primary)', 
                fontFamily: 'var(--font-display)', 
                fontWeight: '900', 
                textTransform: 'uppercase', 
                letterSpacing: '1px' 
              }}>
                SELECT BRAND ALLIANCE
              </span>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {['All', 'ASUS', 'Lenovo', 'MSI', 'Acer', 'Alienware', 'Razer', 'HP', 'Gigabyte'].map(brand => {
                  const isActive = selectedBrand === brand;
                  return (
                    <button
                      key={brand}
                      type="button"
                      onClick={() => {
                        setSelectedBrand(brand);
                        showToast(`Alliance shifted to: ${brand === 'All' ? 'All Brands' : brand.toUpperCase()}`, 'info');
                      }}
                      className="brand-pill-btn"
                      style={{
                        background: isActive ? 'var(--primary)' : 'rgba(255, 255, 255, 0.03)',
                        color: isActive ? 'var(--bg-dark)' : 'var(--text-muted)',
                        border: isActive ? '1px solid var(--primary)' : '1px solid rgba(255,255,255,0.08)',
                        boxShadow: isActive ? '0 0 10px rgba(0, 255, 136, 0.3)' : 'none',
                      }}
                    >
                      {brand === 'All' ? 'ALL' : brand.toUpperCase()}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Column 2: Budget slider control */}
            <div className="price-filter-widget" style={{ display: 'flex', flexDirection: 'column', gap: '12px', justifyContent: 'center' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--primary)', fontFamily: 'var(--font-display)', fontWeight: '900', letterSpacing: '1px' }}>
                <span>MAX BUDGET CAP</span>
                <strong style={{ color: '#fff', background: 'var(--primary-dim)', padding: '2px 8px', borderRadius: '4px', border: '1px solid var(--primary-glow)' }}>
                  ₱{maxPrice.toLocaleString()}
                </strong>
              </div>
              
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <input 
                  type="range" 
                  min="50000" 
                  max="200000" 
                  step="5000" 
                  value={maxPrice} 
                  onChange={e => setMaxPrice(parseInt(e.target.value))}
                  className="price-slider-input"
                  style={{
                    width: '100%',
                    height: '6px',
                    background: '#15161b',
                    borderRadius: '3px',
                    accentColor: 'var(--primary)',
                    outline: 'none',
                    cursor: 'pointer',
                    WebkitAppearance: 'none'
                  }}
                />
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: '#555', fontFamily: 'var(--font-display)', fontWeight: 'bold' }}>
                <span>₱50K</span>
                <span>₱125K</span>
                <span>₱200K+</span>
              </div>
            </div>

          </div>
        </div>

        <div className="product-container" id="productContainer">
          {loading && (
            <>
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div className="skeleton skeleton-card" key={i} />
              ))}
            </>
          )}
          {error && (
            <div className="error-card glass-panel fade-in-up">
              <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
              <p>Error loading systems: {error}</p>
            </div>
          )}
          {!loading && !error && filtered.length === 0 && (
            <div className="empty-state glass-panel fade-in-up">
              <div className="empty-icon">🔍</div>
              <h3>No match found</h3>
              <p>{search ? `No laptops match "${search}"` : 'Inventory is currently empty.'}</p>
            </div>
          )}
          {!loading && !error && filtered.map((p, i) => (
            <div
              className="product-card glass-card"
              key={p.id}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="product-image-container">
                <img
                  src={p.image}
                  alt={p.name}
                  className="product-image"
                  onError={e => { (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400x300/1e1e24/00ff88?text=GT+System'; }}
                  loading="lazy"
                />
                <div className="product-overlay">
                  <div className="specs-slide-up">
                    <div className="spec-row">
                      <span className="spec-icon">⚡</span>
                      <div className="spec-detail">
                        <span className="spec-label">CPU</span>
                        <span className="spec-val">{p.cpu}</span>
                      </div>
                    </div>
                    <div className="spec-row">
                      <span className="spec-icon">🎮</span>
                      <div className="spec-detail">
                        <span className="spec-label">GPU</span>
                        <span className="spec-val">{p.gpu}</span>
                      </div>
                    </div>
                    <div className="spec-row">
                      <span className="spec-icon">🧠</span>
                      <div className="spec-detail">
                        <span className="spec-label">RAM</span>
                        <span className="spec-val">{p.ram}</span>
                      </div>
                    </div>
                    <div className="spec-row">
                      <span className="spec-icon">💾</span>
                      <div className="spec-detail">
                        <span className="spec-label">Storage</span>
                        <span className="spec-val">{p.storage}</span>
                      </div>
                    </div>
                    <div className="spec-row">
                      <span className="spec-icon">🖥️</span>
                      <div className="spec-detail">
                        <span className="spec-label">Display</span>
                        <span className="spec-val">{p.display}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="product-info">
                <h3 className="product-title" title={p.name}>{p.name}</h3>
                <div className="card-quick-specs" style={{ display: "flex", gap: "12px", fontSize: "0.8rem", color: "var(--text-muted)", marginBottom: "1rem", background: "rgba(0,0,0,0.15)", padding: "6px 10px", borderRadius: "4px", border: "1px solid var(--border-light)", width: "fit-content" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>🧠 {p.ram}</span>
                  <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>💾 {p.storage}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "1.5rem" }}>
                  <div className="price-tag" style={{ margin: 0 }}>{p.price}</div>
                  <div style={{ color: (p.stock ?? 10) <= 0 ? "#ff2a2a" : (p.stock ?? 10) <= 3 ? "var(--warning)" : "var(--primary)", fontSize: "0.85rem", fontWeight: "900", textTransform: "uppercase", letterSpacing: "1px", background: (p.stock ?? 10) <= 0 ? "rgba(255, 42, 42, 0.15)" : "rgba(0,0,0,0.3)", padding: "4px 8px", borderRadius: "4px", border: `1px solid ${(p.stock ?? 10) <= 0 ? "#ff2a2a" : (p.stock ?? 10) <= 3 ? "var(--warning)" : "var(--primary-dim)"}` }}>
                    {(p.stock ?? 10) <= 0 ? "OUT OF STOCK" : `${p.stock ?? 10} Left`}
                  </div>
                </div>

                {(p.stock ?? 10) <= 0 ? (
                  <button className="btn-cyber out-of-stock" disabled style={{ background: "rgba(255, 42, 42, 0.1)", borderColor: "#ff2a2a", color: "#ff2a2a", cursor: "not-allowed", textShadow: "0 0 10px rgba(255,42,42,0.5)" }}>
                    <span className="btn-content">OUT OF STOCK</span>
                  </button>
                ) : (
                  <button
                    className={`btn-cyber ${addedIndex === i ? 'added' : ''}`}
                    onClick={() => handleAddToCart(p, i)}
                    aria-label={`Add ${p.name} to cart`}
                  >
                  <span className="btn-content">
                    {addedIndex === i ? (
                      <>
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                        SECURED
                      </>
                    ) : (
                      <>
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
                        ACQUIRE
                      </>
                    )}
                  </span>
                </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>
      <footer>
        <div className="footer-content">
          <div className="footer-logo">GAMERTECH</div>
          <p className="footer-tagline">Powering the next generation of champions.</p>
          <div className="footer-divider"></div>
          <p className="copyright">&copy; 2026 GamerTech Systems. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

