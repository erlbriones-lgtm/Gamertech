<?php
// Staff Dashboard Page
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Staff Dashboard - GamerTech</title>
    
    <!-- Orbitron Font for Gamer Tech Theme -->
    <link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@700;900&display=swap" rel="stylesheet">
    
    <style>
        :root {
            --primary: #00ff88;
            --bg: #121212;
            --surface: rgba(30, 30, 30, 0.85);
            --text: #ffffff;
            --muted: #aaaaaa;
        }

        body {
            margin: 0;
            padding: 0;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background-color: var(--bg);
            color: var(--text);
            min-height: 100vh;
            /* Glowing radial background */
            background: 
                radial-gradient(circle at 15% 50%, rgba(0, 255, 136, 0.08), transparent 50%),
                radial-gradient(circle at 85% 30%, rgba(0, 150, 255, 0.05), transparent 50%),
                #121212;
            overflow-x: hidden;
            position: relative;
        }

        /* Ambient moving orbs for background animation */
        .orb {
            position: absolute;
            border-radius: 50%;
            filter: blur(80px);
            opacity: 0.15;
            z-index: 0;
            animation: floatOrb 10s infinite ease-in-out alternate;
        }
        .orb-1 { width: 300px; height: 300px; background: #00ff88; top: 10%; right: 10%; }
        .orb-2 { width: 400px; height: 400px; background: #00bfff; bottom: 10%; left: 5%; animation-delay: 2s; }

        @keyframes floatOrb {
            0% { transform: translateY(0) scale(1); }
            100% { transform: translateY(-30px) scale(1.1); }
        }

        /* ANIMATIONS */
        @keyframes fadeInDown {
            from { opacity: 0; transform: translateY(-20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulseGlow {
            0% { text-shadow: 0 0 10px rgba(0,255,136,0.3); }
            100% { text-shadow: 0 0 20px rgba(0,255,136,0.7), 0 0 30px rgba(0,255,136,0.5); }
        }
        @keyframes hoverGlow {
            0% { box-shadow: 0 0 0px transparent; }
            100% { box-shadow: 0 0 25px rgba(0,255,136,0.2) inset; }
        }

        /* HEADER */
        header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 20px 40px;
            background: rgba(18, 18, 18, 0.7);
            backdrop-filter: blur(15px);
            border-bottom: 1px solid rgba(0, 255, 136, 0.2);
            position: relative;
            z-index: 10;
            animation: fadeInDown 0.8s ease-out;
        }
        
        .brand {
            font-family: 'Orbitron', sans-serif;
            font-size: 24px;
            color: var(--primary);
            font-weight: 900;
            letter-spacing: 2px;
            margin: 0;
            animation: pulseGlow 2s infinite alternate;
        }

        .logout-btn {
            background: transparent;
            border: 2px solid #ff4b2b;
            color: #ff4b2b;
            padding: 8px 24px;
            border-radius: 8px;
            cursor: pointer;
            font-weight: bold;
            font-size: 14px;
            text-transform: uppercase;
            transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
            text-decoration: none;
        }

        .logout-btn:hover {
            background: #ff4b2b;
            color: #fff;
            box-shadow: 0 0 20px rgba(255, 75, 43, 0.5);
            transform: translateY(-2px);
        }

        /* MAIN CONTENT */
        .container {
            max-width: 1200px;
            margin: 50px auto;
            padding: 0 20px;
            position: relative;
            z-index: 10;
        }

        .dashboard-header {
            margin-bottom: 30px;
            animation: fadeInUp 0.8s ease-out 0.2s both;
        }

        .dashboard-header h1 {
            font-family: 'Orbitron', sans-serif;
            font-size: 36px;
            margin-bottom: 10px;
            color: #ffffff;
            letter-spacing: 1px;
        }

        .dashboard-header p {
            color: var(--muted);
            font-size: 16px;
            margin: 0;
        }

        /* TABLE CONTAINER */
        .table-container {
            background: var(--surface);
            border-radius: 16px;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.6), 0 0 20px rgba(0, 255, 136, 0.05);
            border: 1px solid rgba(0, 255, 136, 0.1);
            backdrop-filter: blur(20px);
            padding: 10px;
            overflow-x: auto;
            animation: fadeInUp 0.8s ease-out 0.4s both;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            text-align: left;
        }

        th {
            color: var(--primary);
            font-weight: 600;
            text-transform: uppercase;
            font-size: 13px;
            letter-spacing: 1px;
            padding: 20px;
            border-bottom: 2px solid rgba(0, 255, 136, 0.2);
            background: rgba(0,0,0,0.2);
        }

        td {
            padding: 18px 20px;
            border-bottom: 1px solid rgba(255, 255, 255, 0.05);
            vertical-align: middle;
        }

        /* STAGGERED ROW ANIMATION */
        tbody tr {
            transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
            animation: fadeInUp 0.6s ease-out backwards;
        }
        tbody tr:nth-child(1) { animation-delay: 0.5s; }
        tbody tr:nth-child(2) { animation-delay: 0.6s; }
        tbody tr:nth-child(3) { animation-delay: 0.7s; }
        tbody tr:nth-child(4) { animation-delay: 0.8s; }

        tbody tr:hover {
            background: rgba(0, 255, 136, 0.08);
            transform: scale(1.01) translateX(5px);
            border-radius: 8px;
            cursor: pointer;
        }

        /* LAPTOP INFO STYLING */
        .laptop-details {
            display: flex;
            align-items: center;
            gap: 15px;
        }

        .laptop-icon {
            width: 48px;
            height: 48px;
            background: rgba(0, 255, 136, 0.1);
            border: 1px solid rgba(0, 255, 136, 0.3);
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: var(--primary);
            transition: all 0.3s ease;
        }

        tbody tr:hover .laptop-icon {
            background: var(--primary);
            color: #121212;
            transform: rotate(-10deg) scale(1.1);
            box-shadow: 0 0 15px rgba(0, 255, 136, 0.5);
        }

        .laptop-name {
            font-weight: bold;
            font-size: 16px;
            color: #fff;
            display: block;
            margin-bottom: 4px;
        }

        .laptop-price {
            font-size: 13px;
            color: var(--primary);
            font-weight: 600;
        }

        /* STATUS BADGES */
        .status-badge {
            padding: 6px 14px;
            border-radius: 20px;
            font-size: 11px;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            display: inline-block;
        }

        .status-completed {
            background: rgba(0, 255, 136, 0.1);
            color: #00ff88;
            border: 1px solid rgba(0, 255, 136, 0.3);
            box-shadow: 0 0 10px rgba(0, 255, 136, 0.1);
        }

        .status-processing {
            background: rgba(255, 170, 0, 0.1);
            color: #ffaa00;
            border: 1px solid rgba(255, 170, 0, 0.3);
            box-shadow: 0 0 10px rgba(255, 170, 0, 0.1);
        }

        .status-cancelled {
            background: rgba(255, 75, 43, 0.1);
            color: #ff4b2b;
            border: 1px solid rgba(255, 75, 43, 0.3);
            box-shadow: 0 0 10px rgba(255, 75, 43, 0.1);
        }

        /* CUSTOMER INFO */
        .customer-name {
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        .customer-avatar {
            width: 32px;
            height: 32px;
            border-radius: 50%;
            background: #333;
            color: #aaa;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 14px;
            font-weight: bold;
        }

        /* CUSTOM CONTROLS FOR STAFF */
        .custom-select, .custom-date {
            background: rgba(20, 20, 20, 0.8);
            color: #fff;
            border: 1px solid rgba(0, 255, 136, 0.3);
            border-radius: 6px;
            padding: 8px 10px;
            font-size: 12px;
            width: 100%;
            margin-bottom: 8px;
            cursor: pointer;
            transition: all 0.3s ease;
            outline: none;
            font-family: 'Segoe UI', sans-serif;
        }

        .custom-select:focus, .custom-date:focus {
            border-color: #00ff88;
            box-shadow: 0 0 10px rgba(0, 255, 136, 0.4);
            background: #1e1e1e;
        }

        .custom-select option {
            background: #121212;
            color: #fff;
        }

    </style>
</head>
<body>

    <!-- Ambient Orbs -->
    <div class="orb orb-1"></div>
    <div class="orb orb-2"></div>

    <!-- Top Navigation -->
    <header>
        <h1 class="brand">GAMERTECH</h1>
        <a href="#" onclick="logoutStaff()" class="logout-btn">Log Out</a>
    </header>

    <!-- Main Dashboard -->
    <div class="container">
        
        <div class="dashboard-header">
            <h1>Staff Dashboard</h1>
            <p>Live tracking of customer laptop purchases and order fulfillment.</p>
        </div>
        
        <div class="table-container">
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
                <tbody id="ordersTableBody">
                    <tr>
                        <td colspan="5" style="text-align:center; padding: 40px; color: #00ff88;">
                            Loading live orders from Supabase...
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>

    <!-- Move Javascript inline so we have easy access to the Supabase details -->
    <script>
        const supabaseUrl = "https://ofxnzhvfcittdbgbexmw.supabase.co";
        const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9meG56aHZmY2l0dGRiZ2JleG13Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ1OTE4MzksImV4cCI6MjA5MDE2NzgzOX0.gV4-kN-RIRPEk1DeRyz4g6ShJIr5LEQ4W-d9rWWvJbA";

        // Fetch and load orders
        document.addEventListener('DOMContentLoaded', async () => {
            const tbody = document.getElementById('ordersTableBody');
            
            try {
                // Fetch Orders (Sort by newest first)
                const ordersRes = await fetch(`${supabaseUrl}/rest/v1/orders?select=*&order=created_at.desc`, {
                    headers: { 'apikey': supabaseKey, 'Authorization': `Bearer ${supabaseKey}` }
                });
                const orders = await ordersRes.json();

                // Fetch Order Items
                const itemsRes = await fetch(`${supabaseUrl}/rest/v1/order_items?select=*`, {
                    headers: { 'apikey': supabaseKey, 'Authorization': `Bearer ${supabaseKey}` }
                });
                const allItems = await itemsRes.json();

                if (orders.length === 0) {
                    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; padding: 40px; color: #888;">No purchases found.</td></tr>';
                    return;
                }

                let html = '';
                
                orders.forEach((order, index) => {
                    // Match items to this order
                    const myItems = allItems.filter(item => item.order_id === order.id);
                    
                    // Format date beautifully
                    const dateObj = new Date(order.created_at);
                    const formattedDate = dateObj.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
                    const formattedTime = dateObj.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

                    // Customer Initials
                    const nameParts = (order.full_name || 'Guest User').split(' ');
                    const initials = nameParts.length > 1 
                        ? nameParts[0][0].toUpperCase() + nameParts[nameParts.length-1][0].toUpperCase()
                        : nameParts[0].substring(0, 2).toUpperCase();

                    // Generate HTML for the products
                    let laptopsHtml = '';
                    if (myItems.length > 0) {
                        myItems.forEach(item => {
                            laptopsHtml += `
                                <div class="laptop-details" style="margin-bottom: 8px;">
                                    <div class="laptop-icon">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>
                                    </div>
                                    <div>
                                        <span class="laptop-name">${item.product_name}</span>
                                        <span class="laptop-price">${item.product_price}</span>
                                    </div>
                                </div>
                            `;
                        });
                    } else {
                        laptopsHtml = `<span style="color:#666;">No items recorded</span>`;
                    }

                    // Status Selection
                    const currentStatus = order.status || 'Pending';
                    const statuses = ['Pending', 'Processing', 'Delivering', 'Delivered', 'Completed', 'Cancelled'];
                    let statusOptions = '';
                    statuses.forEach(s => {
                        const selected = s.toLowerCase() === currentStatus.toLowerCase() ? 'selected' : '';
                        statusOptions += `<option value="${s}" ${selected}>${s}</option>`;
                    });

                    // Using animation delay for Staggered effect
                    const animDelay = 0.5 + (index * 0.1); 

                    html += `
                        <tr style="animation-delay: ${animDelay}s;">
                            <td style="color: #666; font-family: monospace; font-size: 14px;">#ORD-${order.id}</td>
                            <td>
                                <div style="color: #fff; font-weight: 500;">${formattedDate}</div>
                                <div style="color: #888; font-size: 12px; margin-top: 4px;">${formattedTime}</div>
                            </td>
                            <td>
                                ${laptopsHtml}
                            </td>
                            <td>
                                <div class="customer-name">
                                    <div class="customer-avatar" title="${order.full_name}">${initials}</div>
                                    <div style="display:flex; flex-direction:column;">
                                        <span>${order.full_name || 'Guest'}</span>
                                        <span style="font-size:11px; color:#888;">${order.contact || 'No contact'}</span>
                                    </div>
                                </div>
                            </td>
                            <td style="min-width: 160px;">
                                <select class="custom-select" onchange="updateOrderStatus(${order.id}, this.value)">
                                    ${statusOptions}
                                </select>
                                <div style="font-size: 10px; color: #aaa; margin-bottom: 3px; font-weight: bold; text-transform: uppercase;">Delivery Date</div>
                                <input type="date" class="custom-date" value="${order.delivery_date || ''}" onchange="updateDeliveryDate(${order.id}, this.value)">
                            </td>
                        </tr>
                    `;
                });

                tbody.innerHTML = html;

            } catch (error) {
                console.error("Error loading orders:", error);
                tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; padding: 40px; color: #ff4b2b;">Failed to load data from Supabase. Make sure your database configuration is correct.</td></tr>';
            }
        });

        // Update Status
        window.updateOrderStatus = async function(orderId, newStatus) {
            try {
                const res = await fetch(`${supabaseUrl}/rest/v1/orders?id=eq.${orderId}`, {
                    method: 'PATCH',
                    headers: {
                        'apikey': supabaseKey,
                        'Authorization': `Bearer ${supabaseKey}`,
                        'Content-Type': 'application/json',
                        'Prefer': 'return=representation'
                    },
                    body: JSON.stringify({ status: newStatus })
                });
                
                if (!res.ok) throw new Error('Update Request failed');
                
                const data = await res.json();
                if (data.length === 0) {
                    throw new Error('Supabase blocked the update (RLS Security).');
                }
                
                console.log(`Order ${orderId} status updated to ${newStatus}`);
                showSuccessToast(`Order #${orderId} status changed to ${newStatus}`);
            } catch(e) {
                console.error(e);
                alert("Status blocked! Please run the RLS SQL script in Supabase to allow Updates.");
            }
        };

        // Update Delivery Date
        window.updateDeliveryDate = async function(orderId, newDate) {
            try {
                const res = await fetch(`${supabaseUrl}/rest/v1/orders?id=eq.${orderId}`, {
                    method: 'PATCH',
                    headers: {
                        'apikey': supabaseKey,
                        'Authorization': `Bearer ${supabaseKey}`,
                        'Content-Type': 'application/json',
                        'Prefer': 'return=representation'
                    },
                    body: JSON.stringify({ delivery_date: newDate })
                });
                
                if (!res.ok) throw new Error('Update Request failed');
                
                const data = await res.json();
                if (data.length === 0) {
                    throw new Error('Supabase blocked the update!');
                }
                
                console.log(`Order ${orderId} delivery date set to ${newDate}`);
                showSuccessToast(`Order #${orderId} delivery date updated`);
            } catch(e) {
                console.error(e);
                alert("Date block! Please run the RLS SQL script in Supabase to allow Updates.");
            }
        };

        function showSuccessToast(message) {
            let toast = document.createElement('div');
            toast.style.position = 'fixed';
            toast.style.bottom = '20px';
            toast.style.right = '20px';
            toast.style.background = '#00ff88';
            toast.style.color = '#121212';
            toast.style.padding = '10px 20px';
            toast.style.borderRadius = '5px';
            toast.style.fontWeight = 'bold';
            toast.style.zIndex = '9999';
            toast.style.boxShadow = '0 0 15px rgba(0,255,136,0.5)';
            toast.textContent = message;
            document.body.appendChild(toast);
            
            setTimeout(() => {
                toast.style.opacity = '0';
                toast.style.transition = 'opacity 0.5s';
                setTimeout(() => document.body.removeChild(toast), 500);
            }, 3000);
        }

        // Smooth transition out on logout
        function logoutStaff() {
            document.body.style.transition = 'opacity 0.5s ease';
            document.body.style.opacity = '0';
            
            setTimeout(() => {
                // Clear any stored admin or staff credentials if you use localStorage
                localStorage.removeItem('gamertech_user');
                sessionStorage.removeItem('gamertech_admin');
                
                // Route back to the main login portal
                window.location.href = '../loginA.html';
            }, 500); // Wait for fade out animation
        }
    </script>
</body>
</html>