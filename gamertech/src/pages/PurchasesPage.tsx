import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase, type Order, type OrderItem } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { StoreHeader } from '../components/Header';
import '../styles/purchases.css';

function TelemetryConsole({ status }: { status: string; id: any }) {
  const [signal, setSignal] = useState(95.4);
  const [temp, setTemp] = useState(18.2);
  const [velocity, setVelocity] = useState(status === 'delivering' ? 78 : 0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSignal(prev => Math.min(100, Math.max(90, Number((prev + (Math.random() - 0.5) * 0.4).toFixed(1)))));
      setTemp(prev => Math.min(22, Math.max(16, Number((prev + (Math.random() - 0.5) * 0.2).toFixed(1)))));
      if (status === 'delivering') {
        setVelocity(prev => Math.min(90, Math.max(65, Math.floor(prev + (Math.random() - 0.5) * 5))));
      }
    }, 2000);
    return () => clearInterval(interval);
  }, [status]);

  const getLogs = () => {
    const base = [
      `[11:42:01] SECURING SATELLITE CONNECTION... SUCCESS`,
      `[11:42:05] HQ LINK CONNECTED: SECURE CHANNEL L5`,
    ];
    if (status === 'pending') {
      return [
        ...base,
        `[11:42:15] INVENTORY ALLOCATOR ASSIGNED`,
        `[11:42:30] AWAITING COORDINATES VERIFICATION`,
        `[11:42:42] SYSTEM STAGED FOR PACKAGING PROTOCOL`,
      ];
    }
    if (status === 'processing') {
      return [
        ...base,
        `[11:42:15] INVENTORY ALLOCATOR ASSIGNED`,
        `[11:42:30] PACKAGING APPROVED: PREMIUM PACK SECURED`,
        `[11:42:45] CHASSIS INTENSITY TESTING: 100% OK`,
        `[11:43:00] FIRMWARE OPTIMIZATIONS SECURED`,
        `[11:43:10] PARCEL COMPILING... STAGED FOR DRONE DROP`,
      ];
    }
    if (status === 'delivering') {
      return [
        ...base,
        `[11:42:15] CHASSIS INTENSITY TESTING: 100% OK`,
        `[11:43:10] CARGO LOADED ON AUTONOMOUS DEPLOYER #082`,
        `[11:43:20] COLD CARGO SEAL: ACTIVE (TEMP ${temp}°C)`,
        `[11:43:30] THRUSTER ENGAGED. EN ROUTE TO DROPZONE`,
        `[11:43:45] CURRENT COORDINATES LOCKED: RADAR MATCH 99%`,
      ];
    }
    return [
      ...base,
      `[11:43:10] CARGO LOADED ON AUTONOMOUS DEPLOYER #082`,
      `[11:43:45] ARRIVAL AT COORDINATES REGISTERED`,
      `[11:44:00] PARCEL DEPLOYED TO TARGET DROPZONE`,
      `[11:44:05] SECURE LINK DETACHED. DEPLOYMENT COMPLETION CERTIFIED`,
    ];
  };

  return (
    <div style={{ marginTop: '20px', padding: '15px', background: '#0a0b0e', borderRadius: '8px', border: '1px solid rgba(0,255,136,0.15)', fontFamily: 'monospace' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(0,255,136,0.1)', paddingBottom: '8px', marginBottom: '10px', fontSize: '0.8rem', color: 'var(--primary)' }}>
        <span>🛰️ DEPLOYER TELEMETRY</span>
        <span style={{ color: signal > 93 ? 'var(--primary)' : 'var(--warning)' }}>📡 LINK: {signal}%</span>
      </div>

      <div style={{ display: 'flex', gap: '20px', justifyContent: 'space-around', margin: '10px 0', flexWrap: 'wrap' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '0.7rem', color: '#666' }}>CARGO TEMP</div>
          <div style={{ color: '#fff', fontWeight: 'bold', fontSize: '0.95rem' }}>{temp}°C</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '0.7rem', color: '#666' }}>THRUST SPEED</div>
          <div style={{ color: '#fff', fontWeight: 'bold', fontSize: '0.95rem' }}>{velocity} km/h</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '0.7rem', color: '#666' }}>ENCRYPTION</div>
          <div style={{ color: 'var(--primary)', fontWeight: 'bold', fontSize: '0.95rem' }}>AES-256</div>
        </div>
      </div>

      <div style={{ height: '80px', overflowY: 'auto', background: '#050608', padding: '10px', borderRadius: '4px', fontSize: '0.75rem', color: '#00ff88', display: 'flex', flexDirection: 'column', gap: '4px', border: '1px solid #111' }}>
        {getLogs().map((log, index) => (
          <div key={index} style={{ whiteSpace: 'nowrap' }}>{log}</div>
        ))}
      </div>
    </div>
  );
}

export default function PurchasesPage() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Order[]>([]);
  const [allItems, setAllItems] = useState<OrderItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const trackId = params.get('track');
    if (!user && !trackId) { navigate('/'); return; }
    loadOrders(trackId);
  }, [user, navigate]);

  const loadOrders = async (trackId?: string | null) => {
    try {
      let ordersQuery = supabase.from('orders').select('*').order('created_at', { ascending: false });
      if (trackId) {
        ordersQuery = ordersQuery.eq('id', trackId);
      }

      const [ordersRes, itemsRes] = await Promise.all([
        ordersQuery,
        supabase.from('order_items').select('*'),
      ]);
      setOrders(ordersRes.data || []);
      setAllItems(itemsRes.data || []);
    } catch (e: any) {
      setError(e.message || 'Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    showToast('Synchronizing deployment tracking server...', 'info');
    const params = new URLSearchParams(window.location.search);
    const trackId = params.get('track');
    await loadOrders(trackId);
    setTimeout(() => {
      setRefreshing(false);
      showToast('Tracking systems fully synchronized.', 'success');
    }, 600);
  };

  const getStatusColor = (status: string) => {
    const map: Record<string, string> = {
      pending: '#ff4b2b', processing: '#ffaa00', delivering: '#00bfff',
      delivered: '#00ff88', completed: '#00e67a', cancelled: '#888',
    };
    return map[status.toLowerCase()] || '#fff';
  };

  return (
    <>
      <StoreHeader />
      <main>
        <div className="purchases-container">
          <style>{`
            @keyframes spin {
              from { transform: rotate(0deg); }
              to { transform: rotate(360deg); }
            }
            .refresh-spin-icon {
              animation: spin 1s linear infinite;
            }
          `}</style>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-light)', paddingBottom: '1rem', marginBottom: '2rem', flexWrap: 'wrap', gap: '15px' }}>
            <h1 style={{ color: 'var(--primary)', margin: 0, border: 'none', padding: 0 }}>Order History</h1>
            <button 
              onClick={handleRefresh} 
              className="btn-outline glow-on-hover"
              disabled={refreshing}
              style={{ display: 'flex', alignItems: 'center', gap: '8px', height: '40px', padding: '0 15px', fontSize: '0.85rem' }}
            >
              <svg 
                className={refreshing ? 'refresh-spin-icon' : ''} 
                xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
              >
                <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/>
              </svg>
              SYNC TRACKING
            </button>
          </div>
          <div id="ordersList">
            {loading && <div className="loading-text">Loading your orders...</div>}
            {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
            {!loading && orders.length === 0 && <p style={{ textAlign: 'center', color: '#888' }}>You have no purchase history yet.</p>}
            {!loading && orders.map(order => {
              const myItems = allItems.filter(item => item.order_id === order.id);
              if (myItems.length === 0) return null;
              const dateObj = new Date(order.created_at);
              const formattedDate = dateObj.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' });
              const statusText = (order.status || 'pending').toLowerCase();
              const color = getStatusColor(statusText);
              const deliveryDisplay = order.delivery_date
                ? <span style={{ color: 'var(--text)', fontWeight: 'bold' }}>{order.delivery_date}</span>
                : <em style={{ color: '#666' }}>Not scheduled yet</em>;

              const stages = ['pending', 'processing', 'delivering', 'completed'];
              let currentStageIndex = stages.indexOf(statusText);
              if (statusText === 'delivered') currentStageIndex = 3;
              if (currentStageIndex === -1 && statusText !== 'cancelled') currentStageIndex = 0; 

              return (
                <div className="order-card" key={order.id}>
                  <div className="order-header">
                    <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                      <span className="order-date">Purchased on {formattedDate}</span>
                      <span className="order-id">Order #{order.id}</span>
                    </div>
                    <div className="order-meta-info" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '20px', width: '100%', marginTop: '15px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                        <span className="status-badge" style={{ background: color + '22', color, border: `1px solid ${color}`, textTransform: 'uppercase' }}>{statusText}</span>
                        <div className="delivery-text">Est. Delivery: {deliveryDisplay}</div>
                      </div>

                      {statusText !== 'cancelled' && (
                        <div className="tracking-timeline" style={{ width: '100%', display: 'flex', justifyContent: 'space-between', position: 'relative', padding: '0 10px' }}>
                          <div style={{ position: 'absolute', top: '10px', left: '20px', right: '20px', height: '2px', background: '#333', zIndex: 0 }}></div>
                          <div style={{ position: 'absolute', top: '10px', left: '20px', width: `calc(${(currentStageIndex / (stages.length - 1)) * 100}% - 40px)`, height: '2px', background: 'var(--primary)', zIndex: 1, transition: 'width 0.5s ease', boxShadow: '0 0 8px var(--primary)' }}></div>
                          
                          {[
                            { label: 'Placed' },
                            { label: 'Processing' },
                            { label: 'Delivering' },
                            { label: 'Completed' }
                          ].map((stage, idx) => (
                            <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 2, position: 'relative', width: '60px' }}>
                              <div style={{ 
                                width: '22px', height: '22px', borderRadius: '50%', 
                                background: idx <= currentStageIndex ? 'var(--primary)' : '#1e2029', 
                                border: idx <= currentStageIndex ? '2px solid #fff' : '2px solid #555',
                                display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '10px', color: '#111', fontWeight: 'bold',
                                boxShadow: idx === currentStageIndex ? '0 0 10px var(--primary)' : 'none'
                              }}>
                                {idx <= currentStageIndex ? '✓' : ''}
                              </div>
                              <span style={{ fontSize: '0.75rem', marginTop: '8px', color: idx <= currentStageIndex ? '#fff' : '#666', fontWeight: idx <= currentStageIndex ? 'bold' : 'normal', textAlign: 'center', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                {stage.label}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="order-products" style={{ marginTop: '15px' }}>
                    {myItems.map((item, idx) => (
                      <div className="product-item" key={idx}>
                        <img src={item.product_image || 'https://via.placeholder.com/60/1e2029/00ff88?text=GT'} className="product-image" alt={item.product_name} />
                        <div className="product-details">
                          <h4 className="product-name">{item.product_name}</h4>
                          <div style={{ fontSize: '0.9rem', color: '#888' }}>
                            Price: <span style={{ color: 'var(--primary)' }}>{item.product_price}</span>
                            &nbsp;|&nbsp;
                            Qty: <span>{item.quantity || 1}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  {/* Drone Telemetry Console Widget */}
                  {statusText !== 'cancelled' && <TelemetryConsole status={statusText} id={order.id} />}
                </div>
              );
            })}
          </div>
          <Link to="/store" style={{ display: 'inline-block', marginTop: '1.5rem', color: 'var(--text-muted)', textDecoration: 'none' }}>&larr; Back to Shop</Link>
        </div>
      </main>
    </>
  );
}
