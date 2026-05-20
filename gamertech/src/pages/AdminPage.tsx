import { useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase, type Product, type Order, type OrderItem, type StaffMember } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import '../styles/admin.css';


function StockControl({ product, onUpdate }: { product: any, onUpdate: (id: number, stock: number) => void }) {
  const [val, setVal] = useState(product.stock ?? 10);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
      <input 
        type="number" 
        min="0" 
        value={val} 
        onChange={e => setVal(parseInt(e.target.value) || 0)} 
        style={{ width: "60px", padding: "4px", background: "rgba(0,0,0,0.3)", border: "1px solid var(--border)", color: "white", borderRadius: "4px" }} 
      />
      <button 
        onClick={() => onUpdate(product.id, val)} 
        style={{ padding: "4px 8px", background: "var(--primary)", color: "var(--bg-dark)", border: "none", borderRadius: "4px", cursor: "pointer", fontWeight: "bold", fontSize: "11px" }}
      >
        OK
      </button>
      {val <= 0 && <span style={{ color: "var(--danger)", fontSize: "12px", fontWeight: "bold" }}>OUT OF STOCK</span>}
    </div>
  );
}

export default function AdminPage() {
  const { isAdmin, loginAdmin, logoutAdmin } = useAuth();
  const { showToast } = useToast();

  const [adminUser, setAdminUser] = useState('');
  const [adminPass, setAdminPass] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);

  const [activeTab, setActiveTab] = useState('laptopTab');

  const [pName, setPName] = useState('');
  const [pPrice, setPPrice] = useState('');
  const [pImage, setPImage] = useState('');
  const [pCpu, setPCpu] = useState('');
  const [pGpu, setPGpu] = useState('');
  const [pRam, setPRam] = useState('');
  const [pStorage, setPStorage] = useState('');
  const [pDisplay, setPDisplay] = useState('');
  const [pStock, setPStock] = useState('10');
  const [addLoading, setAddLoading] = useState(false);

  const [totalRevenue, setTotalRevenue] = useState(0);
  const [inventoryItems, setInventoryItems] = useState<{ product: Product; totalSold: number }[]>([]);

  const [orders, setOrders] = useState<Order[]>([]);
  const [allOrderItems, setAllOrderItems] = useState<OrderItem[]>([]);

  const [staffList, setStaffList] = useState<StaffMember[]>([]);
  const [staffEmail, setStaffEmail] = useState('');
  const [staffPass, setStaffPass] = useState('');
  const [staffMsg, setStaffMsg] = useState('');
  const [staffLoading, setStaffLoading] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState<{ id: number; email: string } | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const attemptLogin = async () => {
    setLoginLoading(true);
    setLoginError('');
    try {
      const { data, error } = await supabase
        .from('admins')
        .select('*')
        .eq('email', adminUser)
        .eq('password', adminPass);

      if (error) throw error;
      if (data && data.length > 0) {
        loginAdmin();
        showToast('Admin login successful!', 'success');
      } else {
        setLoginError('Invalid admin email or password.');
      }
    } catch {
      setLoginError('Error connecting to the database.');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = () => {
    logoutAdmin();
    setAdminUser('');
    setAdminPass('');
  };

  const switchTab = (tabId: string) => {
    setActiveTab(tabId);
    if (tabId === 'inventoryTab') loadInventory();
    if (tabId === 'ordersTab') loadOrders();
    if (tabId === 'staffTab') loadStaff();
  };

  const handleAddLaptop = async (e: React.FormEvent) => {
    e.preventDefault();
    setAddLoading(true);
    try {
      const { error } = await supabase.from('products').insert({
        name: pName, price: pPrice, image: pImage,
        cpu: pCpu, gpu: pGpu, ram: pRam, storage: pStorage, display: pDisplay, stock: parseInt(pStock) || 0,
      });
      if (error) throw error;
      showToast(`${pName} added to inventory!`, 'success');
      setPName(''); setPPrice(''); setPImage(''); setPCpu(''); setPGpu(''); setPRam(''); setPStorage(''); setPDisplay(''); setPStock('10');
    } catch {
      showToast('Error adding laptop.', 'error');
    } finally {
      setAddLoading(false);
    }
  };

  const deleteProduct = async (id: number, name: string) => {
    if (!window.confirm(`Are you sure you want to permanently delete "${name}" from inventory?`)) return;
    try {
      const { error } = await supabase.from('products').delete().eq('id', id);
      if (error) throw error;
      setInventoryItems(prev => prev.filter(item => item.product.id !== id));
      showToast(`${name} has been removed from inventory.`, 'success');
    } catch (e: any) {
      showToast('Error deleting laptop: ' + e.message, 'error');
    }
  };

  const updateProductStock = async (id: number, newStock: number) => {
    try {
      const { error } = await supabase.from('products').update({ stock: newStock }).eq('id', id);
      if (error) throw error;
      setInventoryItems(prev => prev.map(item => item.product.id === id ? { ...item, product: { ...item.product, stock: newStock } } : item));
      showToast('Stock updated successfully!', 'success');
    } catch (e: any) {
      showToast('Error updating stock: ' + e.message, 'error');
    }
  };

  const loadInventory = async () => {
    try {
      const [prodRes, ordersRes, itemsRes] = await Promise.all([
        supabase.from('products').select('*'),
        supabase.from('orders').select('*'),
        supabase.from('order_items').select('*'),
      ]);

      const prods = prodRes.data || [];
      const ords = ordersRes.data || [];
      const items = itemsRes.data || [];

      const validOrderIds = ords
        .filter(o => ['delivering', 'delivered', 'completed'].includes((o.status || '').toLowerCase()))
        .map(o => o.id);

      const validItems = items.filter((item: OrderItem) => validOrderIds.includes(item.order_id));

      let revenue = 0;
      validItems.forEach((item: OrderItem) => {
        const priceNum = parseFloat(String(item.product_price || '0').replace(/[^0-9.]/g, '')) || 0;
        revenue += priceNum * (item.quantity || 1);
      });

      setTotalRevenue(revenue);
      setInventoryItems(prods.map(p => ({
        product: p,
        totalSold: items
          .filter((item: OrderItem) => item.product_name === p.name || item.product_id === p.id)
          .reduce((acc: number, curr: OrderItem) => acc + (curr.quantity || 1), 0),
      })));
    } catch (e) {
      console.error('Failed to load inventory', e);
    }
  };

  const loadOrders = async () => {
    try {
      const [ordersRes, itemsRes] = await Promise.all([
        supabase.from('orders').select('*').order('created_at', { ascending: false }),
        supabase.from('order_items').select('*'),
      ]);
      setOrders(ordersRes.data || []);
      setAllOrderItems(itemsRes.data || []);
    } catch (e) {
      console.error('Failed to load orders', e);
    }
  };

  const loadStaff = async () => {
    try {
      const { data } = await supabase.from('staff').select('*').order('id', { ascending: true });
      setStaffList(data || []);
    } catch (e) {
      console.error('Failed to load staff', e);
    }
  };

  const handleAddStaff = async (e: React.FormEvent) => {
    e.preventDefault();
    setStaffLoading(true);
    try {
      const { data: existing } = await supabase.from('staff').select('id').eq('email', staffEmail);
      if (existing && existing.length > 0) {
        showToast('A staff account with this email already exists!', 'warning');
        setStaffLoading(false);
        return;
      }
      const { error } = await supabase.from('staff').insert({ email: staffEmail, password: staffPass });
      if (error) throw error;
      setStaffMsg('Staff account created successfully!');
      showToast('Staff account created!', 'success');
      setStaffEmail(''); setStaffPass('');
      loadStaff();
      setTimeout(() => setStaffMsg(''), 3000);
    } catch {
      showToast('Could not create staff.', 'error');
    } finally {
      setStaffLoading(false);
    }
  };

  const handleDeleteStaff = async () => {
    if (!deleteTarget) return;
    setDeleteLoading(true);
    try {
      const { error } = await supabase.from('staff').delete().eq('id', deleteTarget.id);
      if (error) throw error;
      showToast(`Staff ${deleteTarget.email} removed`, 'success');
      setDeleteTarget(null);
      loadStaff();
    } catch {
      showToast('Could not remove staff.', 'error');
    } finally {
      setDeleteLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    const map: Record<string, string> = {
      pending: '#ff4b2b', processing: '#ffaa00', delivering: '#00bfff',
      delivered: '#00ff88', completed: '#00e67a', cancelled: '#888',
    };
    return map[status.toLowerCase()] || '#fff';
  };

  if (!isAdmin) {
    return (
      <div className="admin-page">
        <div id="loginScreen">
          <h1>Admin Portal</h1>
          <p style={{ color: '#aaa', marginBottom: '30px' }}>Sign in to manage inventory</p>
          {loginError && <div className="admin-error">{loginError}</div>}
          <div className="form-group">
            <label>Username</label>
            <input type="text" placeholder="Enter admin username" value={adminUser} onChange={e => setAdminUser(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" placeholder="Enter password" value={adminPass} onChange={e => setAdminPass(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') attemptLogin(); }} />
          </div>
          <button className="btn-action" onClick={attemptLogin} disabled={loginLoading}>
            {loginLoading ? 'Authenticating...' : 'Login'}
          </button>
          <Link to="/" className="back-main-link">&larr; Back to Main Page</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-page">
      <div id="dashboardScreen">
        <div className="header-top">
          <h1>Admin Dashboard</h1>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>

        <div className="tabs-header">
          {[
            { id: 'laptopTab', label: 'Add New Laptop' },
            { id: 'inventoryTab', label: 'Inventory & Sales' },
            { id: 'ordersTab', label: 'Orders Status' },
            { id: 'staffTab', label: 'Staff Management' },
          ].map(tab => (
            <button key={tab.id} className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`} onClick={() => switchTab(tab.id)}>
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'laptopTab' && (
          <div className="tab-content active">
            <h2 style={{ color: 'var(--primary)', fontSize: '1.5rem', marginBottom: '20px' }}>Add Laptop to Inventory</h2>
            <form className="grid-form" onSubmit={handleAddLaptop}>
              <div className="form-group"><label>Laptop Name</label><input type="text" required placeholder="e.g. ASUS ROG Strix" value={pName} onChange={e => setPName(e.target.value)} /></div>
              <div className="form-group"><label>Price</label><input type="text" required placeholder="e.g. ₱75,000" value={pPrice} onChange={e => setPPrice(e.target.value)} /></div>
              <div className="form-group full-width"><label>Image URL</label><input type="url" required placeholder="https://example.com/image.jpg" value={pImage} onChange={e => setPImage(e.target.value)} /></div>
              <div className="form-group"><label>Processor (CPU)</label><input type="text" required placeholder="e.g. Intel Core i7-13700H" value={pCpu} onChange={e => setPCpu(e.target.value)} /></div>
              <div className="form-group"><label>Graphics (GPU)</label><input type="text" required placeholder="e.g. NVIDIA RTX 4070" value={pGpu} onChange={e => setPGpu(e.target.value)} /></div>
              <div className="form-group"><label>Memory (RAM)</label><input type="text" required placeholder="e.g. 16GB DDR5" value={pRam} onChange={e => setPRam(e.target.value)} /></div>
              <div className="form-group"><label>Storage (SSD)</label><input type="text" required placeholder="e.g. 1TB NVMe M.2" value={pStorage} onChange={e => setPStorage(e.target.value)} /></div>
              <div className="form-group"><label>Display Screen</label><input type="text" required placeholder='e.g. 15.6" QHD 165Hz' value={pDisplay} onChange={e => setPDisplay(e.target.value)} /></div>
              <div className="form-group"><label>Stock Quantity</label><input type="number" required min="0" placeholder="e.g. 10" value={pStock} onChange={e => setPStock(e.target.value)} /></div>
              <div className="form-group full-width"><button type="submit" className="btn-action" disabled={addLoading}>{addLoading ? 'Adding...' : 'Add Laptop to Live Store'}</button></div>
            </form>
          </div>
        )}

        {activeTab === 'inventoryTab' && (
          <div className="tab-content active">
            <h2 style={{ color: 'var(--info)', fontSize: '1.5rem', marginBottom: '20px' }}>Laptops & Purchase Status</h2>
            <div className="total-sales-widget">
              <div>
                <h3 style={{ margin: 0, color: '#aaa', fontSize: '13px', textTransform: 'uppercase' }}>Total Imputed Sales Revenue</h3>
                <div style={{ fontSize: '11px', color: '#666', marginTop: '4px' }}>Sum of all Delivered & Completed Orders</div>
              </div>
              <div className="total-sales-amount">₱{totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
            </div>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Image</th><th>Laptop Name</th><th>Price</th><th>Stock</th><th>Total Sold</th><th style={{ textAlign: 'center' }}>Action</th></tr></thead>
                <tbody>
                  {inventoryItems.length === 0 ? (
                    <tr><td colSpan={6} style={{ textAlign: 'center', padding: '20px', color: '#888' }}>No laptops in inventory.</td></tr>
                  ) : inventoryItems.map(({ product, totalSold }) => (
                    <tr key={product.id} className="table-row-hover">
                      <td style={{ padding: '10px 15px', width: '80px' }}>
                        <img
                          src={product.image}
                          alt={product.name}
                          style={{ width: 60, height: 50, objectFit: 'contain', borderRadius: 4, background: '#1a1a1a', padding: 4, display: 'block' }}
                          onError={e => { (e.target as HTMLImageElement).style.display = 'none'; (e.target as HTMLImageElement).nextElementSibling!.setAttribute('style', 'display:flex'); }}
                        />
                        <div style={{ display: 'none', width: 60, height: 50, borderRadius: 4, background: '#1a1a1a', border: '1px solid #333', alignItems: 'center', justifyContent: 'center', fontSize: 10, color: '#555', textAlign: 'center', padding: 2 }}>NO IMG</div>
                      </td>
                      <td style={{ padding: '10px 15px', fontWeight: 'bold' }}>{product.name}</td>
                      <td style={{ padding: '10px 15px', color: 'var(--primary)' }}>{product.price}</td>
                      <td style={{ padding: '10px 15px' }}>
    <StockControl product={product} onUpdate={updateProductStock} />
  </td>
                      <td style={{ padding: '10px 15px' }}><span className="sold-badge"><strong>{totalSold}</strong> units</span></td>
                      <td style={{ padding: '10px 15px', textAlign: 'center' }}>
                        <button 
                          className="remove-staff-btn" 
                          onClick={() => deleteProduct(product.id, product.name)}
                          style={{ padding: '4px 10px', fontSize: '11px', borderRadius: '4px' }}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <button onClick={loadInventory} className="refresh-btn" style={{ borderColor: 'var(--primary)', color: 'var(--primary)' }}>Refresh Data</button>
          </div>
        )}

        {activeTab === 'ordersTab' && (
          <div className="tab-content active">
            <h2 style={{ color: 'var(--warning)', fontSize: '1.5rem', marginBottom: '20px' }}>Customer Orders Tracking</h2>
            <p style={{ color: '#aaa', fontSize: '14px', marginBottom: '20px' }}>Monitor all customer purchases and their current fulfillment status managed by Staff.</p>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Order ID</th><th>Customer</th><th>Items Purchased</th><th>Amount</th><th>Status</th><th>Est. Delivery</th></tr></thead>
                <tbody>
                  {orders.length === 0 ? (
                    <tr><td colSpan={6} style={{ textAlign: 'center', padding: '20px', color: '#888' }}>No recent orders.</td></tr>
                  ) : orders.map(order => {
                    const myItems = allOrderItems.filter(i => i.order_id === order.id);
                    const statusColor = getStatusColor(order.status || 'Pending');
                    let displayPrice = 0;
                    if (order.total_price) {
                      displayPrice = parseFloat(String(order.total_price).replace(/[^0-9.]/g, ''));
                    } else {
                      myItems.forEach(i => { displayPrice += parseFloat(String(i.product_price || '0').replace(/[^0-9.]/g, '')) * (i.quantity || 1); });
                    }
                    const dateObj = new Date(order.created_at);
                    const formattedDate = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
                    return (
                      <tr key={order.id} className="table-row-hover">
                        <td style={{ padding: '10px 15px', color: '#aaa', fontFamily: 'monospace' }}>
                          #ORD-{order.id}<br /><small>{formattedDate}</small>
                        </td>
                        <td style={{ padding: '10px 15px', fontWeight: 'bold' }}>
                          {order.full_name || 'Guest'}<br /><small style={{ color: '#888', fontWeight: 'normal' }}>{order.contact || ''}</small>
                        </td>
                        <td style={{ padding: '10px 15px' }}>
                          {myItems.length > 0 ? myItems.map((i, idx) => (
                            <div key={idx} style={{ fontSize: '11px', marginBottom: '4px', lineHeight: 1.2 }}>
                              <span style={{ color: 'var(--info)', fontWeight: 'bold' }}>{i.quantity || 1}x</span> {i.product_name}
                            </div>
                          )) : <em style={{ color: '#666', fontSize: '11px' }}>No items recorded</em>}
                        </td>
                        <td style={{ padding: '10px 15px', color: 'var(--primary)' }}>₱{displayPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                        <td style={{ padding: '10px 15px' }}>
                          <span style={{ background: statusColor + '22', color: statusColor, border: `1px solid ${statusColor}`, padding: '4px 10px', borderRadius: '12px', fontSize: '11px', fontWeight: 'bold', textTransform: 'uppercase' }}>
                            {order.status || 'Pending'}
                          </span>
                        </td>
                        <td style={{ padding: '10px 15px' }}>
                          {order.delivery_date || <em style={{ color: '#666', fontSize: '12px' }}>Not scheduled</em>}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <button onClick={loadOrders} className="refresh-btn" style={{ borderColor: 'var(--warning)', color: 'var(--warning)' }}>Refresh Status</button>
          </div>
        )}

        {activeTab === 'staffTab' && (
          <div className="tab-content active">
            <h2 style={{ color: 'var(--warning)', fontSize: '1.5rem', marginBottom: '20px' }}>Manage Staff Access</h2>
            <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
              <div className="staff-form-card">
                <h3 style={{ color: 'var(--text)', fontSize: '1.1rem', marginTop: 0, marginBottom: '15px', borderBottom: '1px solid #444', paddingBottom: '10px' }}>Register New Staff</h3>
                <form onSubmit={handleAddStaff}>
                  <div className="form-group" style={{ marginBottom: '15px' }}>
                    <label>Staff Email</label>
                    <input type="email" required placeholder="e.g. staff1@gamertech.com" value={staffEmail} onChange={e => setStaffEmail(e.target.value)} />
                  </div>
                  <div className="form-group" style={{ marginBottom: '20px' }}>
                    <label>Staff Password</label>
                    <input type="password" required placeholder="Enter password" value={staffPass} onChange={e => setStaffPass(e.target.value)} />
                  </div>
                  <button type="submit" className="btn-action" style={{ background: 'var(--warning)', color: 'var(--bg-dark)' }} disabled={staffLoading}>
                    {staffLoading ? 'Creating...' : 'Create Staff Account'}
                  </button>
                </form>
                {staffMsg && <div style={{ marginTop: '15px', color: 'var(--primary)', fontSize: '13px' }}>{staffMsg}</div>}
              </div>
              <div className="staff-table-card">
                <table>
                  <thead><tr><th>Staff ID</th><th>Email Address</th><th style={{ textAlign: 'center' }}>Action</th></tr></thead>
                  <tbody>
                    {staffList.length === 0 ? (
                      <tr><td colSpan={3} style={{ textAlign: 'center', padding: '20px', color: '#888' }}>No staff accounts found.</td></tr>
                    ) : staffList.map(staff => (
                      <tr key={staff.id} className="table-row-hover">
                        <td style={{ padding: '12px 15px', color: '#aaa', fontFamily: 'monospace' }}>#STF-{staff.id}</td>
                        <td style={{ padding: '12px 15px', fontWeight: 'bold' }}>{staff.email}</td>
                        <td style={{ padding: '12px 15px', textAlign: 'center' }}>
                          <button className="remove-staff-btn" onClick={() => setDeleteTarget({ id: staff.id, email: staff.email })}>Remove</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

      {deleteTarget && (
        <div className="admin-modal-overlay active" onClick={e => { if (e.target === e.currentTarget) setDeleteTarget(null); }}>
          <div className="admin-confirm-box">
            <div className="admin-confirm-icon">⚠️</div>
            <div className="admin-confirm-text">
              Are you sure you want to permanently remove this staff account?
              <span className="admin-confirm-em">{deleteTarget.email}</span>
            </div>
            <div className="admin-btn-group">
              <button className="admin-btn-cancel" onClick={() => setDeleteTarget(null)}>Cancel</button>
              <button className="admin-btn-danger" onClick={handleDeleteStaff} disabled={deleteLoading}>
                {deleteLoading ? 'Removing...' : 'Yes, Remove'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
