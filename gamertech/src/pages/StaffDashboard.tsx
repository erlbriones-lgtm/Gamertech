import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase, type Order, type OrderItem } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import '../styles/staff.css';

export default function StaffDashboard() {
  const { logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Order[]>([]);
  const [allItems, setAllItems] = useState<OrderItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Advanced Staff Workflow State
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const [ordersRes, itemsRes] = await Promise.all([
        supabase.from('orders').select('*').order('created_at', { ascending: false }),
        supabase.from('order_items').select('*'),
      ]);
      setOrders(ordersRes.data || []);
      setAllItems(itemsRes.data || []);
    } catch (e) {
      console.error('Error loading orders:', e);
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (orderId: number, newStatus: string) => {
    try {
      const { data, error } = await supabase
        .from('orders')
        .update({ status: newStatus })
        .eq('id', orderId)
        .select();
      if (error) throw error;
      if (!data || data.length === 0) throw new Error('RLS blocked');
      showToast(`Order #${orderId} status changed to ${newStatus}`, 'success');
      setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
      if (selectedOrder && selectedOrder.id === orderId) {
        setSelectedOrder(prev => prev ? { ...prev, status: newStatus } : null);
      }
    } catch {
      showToast('Status update blocked! Check Supabase RLS policies.', 'error');
    }
  };

  const updateDeliveryDate = async (orderId: number, newDate: string) => {
    try {
      const { data, error } = await supabase
        .from('orders')
        .update({ delivery_date: newDate })
        .eq('id', orderId)
        .select();
      if (error) throw error;
      if (!data || data.length === 0) throw new Error('RLS blocked');
      showToast(`Order #${orderId} delivery date updated`, 'success');
      setOrders(prev => prev.map(o => o.id === orderId ? { ...o, delivery_date: newDate } : o));
      if (selectedOrder && selectedOrder.id === orderId) {
        setSelectedOrder(prev => prev ? { ...prev, delivery_date: newDate } : null);
      }
    } catch {
      showToast('Date update blocked! Check Supabase RLS policies.', 'error');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const statuses = ['Pending', 'Processing', 'Delivering', 'Delivered', 'Completed', 'Cancelled'];

  // Calculate Dashboard KPI Stats
  const activeOrdersCount = orders.filter(o =>
    ['pending', 'processing', 'delivering'].includes((o.status || '').toLowerCase())
  ).length;

  const awaitingScheduleCount = orders.filter(o =>
    !o.delivery_date && o.status !== 'Cancelled'
  ).length;

  const totalNonCancelled = orders.filter(o => o.status !== 'Cancelled').length;
  const fulfilledCount = orders.filter(o =>
    ['delivered', 'completed'].includes((o.status || '').toLowerCase())
  ).length;
  const fulfillmentRate = totalNonCancelled > 0
    ? Math.round((fulfilledCount / totalNonCancelled) * 100)
    : 0;

  // Filter & Search Logic
  const filteredOrders = orders.filter(order => {
    const safeName = (order.full_name || '').toLowerCase();
    const safeId = `#ord-${order.id}`.toLowerCase();
    const safeContact = (order.contact || '').toLowerCase();
    const matchesSearch = safeName.includes(searchQuery.toLowerCase()) ||
                          safeId.includes(searchQuery.toLowerCase()) ||
                          safeContact.includes(searchQuery.toLowerCase());

    if (statusFilter === 'All') return matchesSearch;
    return matchesSearch && (order.status || 'Pending').toLowerCase() === statusFilter.toLowerCase();
  });

  return (
    <div className="staff-page">
      <div className="orb orb-1" />
      <div className="orb orb-2" />

      <header className="staff-header">
        <div className="staff-header-left">
          <Link to="/" className="staff-home-link" aria-label="Back to Home">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" /></svg>
            Home
          </Link>
          <h1 className="brand">GAMERTECH</h1>
        </div>
        <button className="staff-logout-btn" onClick={handleLogout}>Log Out</button>
      </header>

      <div className="staff-container">
        <div className="dashboard-header">
          <h1>Staff Dashboard</h1>
          <p>Live tracking of customer laptop purchases and order fulfillment.</p>
        </div>

        {/* Dashboard KPI Analytics Stats Bar */}
        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-label">Active Orders</span>
            <span className="stat-value">{activeOrdersCount}</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Awaiting Schedule</span>
            <span className="stat-value" style={{ color: 'var(--warning)' }}>{awaitingScheduleCount}</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Fulfillment Rate</span>
            <span className="stat-value" style={{ color: 'var(--primary)' }}>{fulfillmentRate}%</span>
          </div>
        </div>

        {/* Search and Filters Controls */}
        <div className="staff-controls">
          <div className="search-wrapper">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input
              type="text"
              placeholder="Search by Customer, ID, or Contact..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="filter-tabs">
            {['All', 'Pending', 'Processing', 'Delivering', 'Delivered', 'Cancelled'].map(status => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`filter-tab ${statusFilter === status ? 'active' : ''}`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {/* Orders Table */}
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Purchase Date</th>
                <th>Laptop Model</th>
                <th>Customer</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={5} style={{ textAlign: 'center', padding: '40px', color: 'var(--primary)' }}>Loading live orders from Supabase...</td></tr>
              ) : filteredOrders.length === 0 ? (
                <tr><td colSpan={5} style={{ textAlign: 'center', padding: '40px', color: '#888' }}>No matches found.</td></tr>
              ) : filteredOrders.map((order) => {
                const myItems = allItems.filter(item => item.order_id === order.id);
                const dateObj = new Date(order.created_at);
                const formattedDate = dateObj.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
                const formattedTime = dateObj.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
                const safeName = (order.full_name || 'Guest User').trim() || 'Guest';
                const nameParts = safeName.split(/\s+/);
                const initials = nameParts.length > 1
                  ? (nameParts[0][0] + nameParts[nameParts.length - 1][0]).toUpperCase()
                  : nameParts[0].substring(0, 2).toUpperCase();

                return (
                  <tr key={order.id} onClick={() => setSelectedOrder(order)}>
                    <td style={{ color: '#666', fontFamily: 'monospace', fontSize: '14px' }}>#ORD-{order.id}</td>
                    <td>
                      <div style={{ color: 'var(--text)', fontWeight: 500 }}>{formattedDate}</div>
                      <div style={{ color: '#888', fontSize: '12px', marginTop: '4px' }}>{formattedTime}</div>
                    </td>
                    <td>
                      {myItems.length > 0 ? myItems.map((item, idx) => (
                        <div className="laptop-details" key={idx} style={{ marginBottom: '8px' }}>
                          <div className="laptop-icon">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></svg>
                          </div>
                          <div>
                            <span className="laptop-name">{item.product_name}</span>
                            <span className="laptop-price">{item.product_price}</span>
                          </div>
                        </div>
                      )) : <span style={{ color: '#666' }}>No items recorded</span>}
                    </td>
                    <td>
                      <div className="customer-name">
                        <div className="customer-avatar" title={order.full_name}>{initials}</div>
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                          <span>{order.full_name || 'Guest'}</span>
                          <span style={{ fontSize: '11px', color: '#888' }}>{order.contact || 'No contact'}</span>
                        </div>
                      </div>
                    </td>
                    <td style={{ minWidth: '160px' }} onClick={e => e.stopPropagation()}>
                      <select
                        className="custom-select"
                        value={order.status || 'Pending'}
                        onChange={e => updateOrderStatus(order.id, e.target.value)}
                        aria-label={`Status for order ${order.id}`}
                      >
                        {statuses.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                      <div style={{ fontSize: '10px', color: '#aaa', marginBottom: '3px', fontWeight: 'bold', textTransform: 'uppercase' }}>Delivery Date</div>
                      <input
                        type="date"
                        className="custom-date"
                        value={order.delivery_date || ''}
                        onChange={e => updateDeliveryDate(order.id, e.target.value)}
                        aria-label={`Delivery date for order ${order.id}`}
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Fulfillment / Invoice Detailed Modal Panel */}
      {selectedOrder && (
        <div className="modal-overlay-staff" onClick={() => setSelectedOrder(null)}>
          <div className="details-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Order Fulfillment Slip</h2>
              <button className="close-btn-cyber" onClick={() => setSelectedOrder(null)}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>

            <div className="modal-body">
              <div className="details-section">
                <h4>Requisition Coordinates</h4>
                <div className="detail-row">
                  <span>Order ID:</span>
                  <strong>#ORD-{selectedOrder.id}</strong>
                </div>
                <div className="detail-row">
                  <span>Customer Identity:</span>
                  <strong>{selectedOrder.full_name || 'Guest User'}</strong>
                </div>
                <div className="detail-row">
                  <span>Comms Number:</span>
                  <strong>{selectedOrder.contact || 'No contact number provided'}</strong>
                </div>
                <div className="detail-row">
                  <span>Dropzone Coordinates:</span>
                  <strong>{selectedOrder.address || 'No physical address specified'}</strong>
                </div>
              </div>

              <div className="details-section">
                <h4>Invoice Requisition Breakdown</h4>
                {allItems.filter(i => i.order_id === selectedOrder.id).map((item, idx) => (
                  <div className="receipt-item" key={idx}>
                    <div className="receipt-item-title">
                      <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>1x</span>
                      <span>{item.product_name}</span>
                    </div>
                    <span className="receipt-item-total font-display">{item.product_price}</span>
                  </div>
                ))}
              </div>

              <div className="details-section">
                <h4>Fulfillment Directives</h4>
                <div className="detail-row" style={{ alignItems: 'center' }}>
                  <span>Status Protocol:</span>
                  <select
                    className="custom-select"
                    style={{ width: '180px', margin: 0 }}
                    value={selectedOrder.status || 'Pending'}
                    onChange={e => updateOrderStatus(selectedOrder.id, e.target.value)}
                    aria-label={`Fulfillment status`}
                  >
                    {statuses.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div className="detail-row" style={{ alignItems: 'center', marginTop: '10px' }}>
                  <span>Delivery Schedule:</span>
                  <input
                    type="date"
                    className="custom-date"
                    style={{ width: '180px', margin: 0 }}
                    value={selectedOrder.delivery_date || ''}
                    onChange={e => updateDeliveryDate(selectedOrder.id, e.target.value)}
                    aria-label={`Delivery date`}
                  />
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <button className="btn-print" onClick={() => window.print()}>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
                Print Invoice
              </button>
              <button className="btn-outline" onClick={() => setSelectedOrder(null)}>
                Close Slip
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
