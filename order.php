<?php
// Simple order placement page
$cartDataStr = isset($_POST['cart_data']) ? $_POST['cart_data'] : '[]';
$cartItems = json_decode($cartDataStr, true);
if (!is_array($cartItems)) {
    $cartItems = [];
}

$isSubmitted = isset($_POST['full_name']) && isset($_POST['address']);

// ==========================================
// SUPABASE CONFIGURATION
// ==========================================
$supabaseUrl = "https://ofxnzhvfcittdbgbexmw.supabase.co"; // Your Supabase Project URL
$supabaseApiKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9meG56aHZmY2l0dGRiZ2JleG13Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ1OTE4MzksImV4cCI6MjA5MDE2NzgzOX0.gV4-kN-RIRPEk1DeRyz4g6ShJIr5LEQ4W-d9rWWvJbA"; // Your Supabase Anon Key

if ($isSubmitted && $supabaseUrl !== "YOUR_SUPABASE_URL") {
    // 1. Prepare Order Data
    $orderData = json_encode([
        'full_name' => $_POST['full_name'],
        'contact' => $_POST['contact'],
        'address' => $_POST['address']
    ]);

    // 2. Insert into 'orders' table
    $ch = curl_init($supabaseUrl . "/rest/v1/orders");
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_POSTFIELDS, $orderData);
    // Suppress SSL errors in local XAMPP environments
    curl_setopt($ch, CURLOPT_SSL_VERIFYHOST, 0); 
    curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, 0);
    curl_setopt($ch, CURLOPT_HTTPHEADER, [
        "apikey: $supabaseApiKey",
        "Authorization: Bearer $supabaseApiKey",
        "Content-Type: application/json",
        "Prefer: return=representation" // Tells Supabase to return the inserted row (so we get the ID)
    ]);
    
    $response = curl_exec($ch);
    curl_close($ch);
    
    $orderResult = json_decode($response, true);
    
    // 3. If Order Insert Succeeded, Insert Cart Items
    if (isset($orderResult[0]['id'])) {
        $orderId = $orderResult[0]['id'];
        
        $itemsData = [];
        foreach ($cartItems as $item) {
            $itemsData[] = [
                'order_id' => $orderId,
                'product_name' => $item['name'],
                'product_price' => $item['price'],
                'product_image' => $item['image'] ?? ''
            ];
        }
        
        // Insert all items at once to order_items
        $ch2 = curl_init($supabaseUrl . "/rest/v1/order_items");
        curl_setopt($ch2, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch2, CURLOPT_POST, true);
        curl_setopt($ch2, CURLOPT_POSTFIELDS, json_encode($itemsData));
        curl_setopt($ch2, CURLOPT_SSL_VERIFYHOST, 0);
        curl_setopt($ch2, CURLOPT_SSL_VERIFYPEER, 0);
        curl_setopt($ch2, CURLOPT_HTTPHEADER, [
            "apikey: $supabaseApiKey",
            "Authorization: Bearer $supabaseApiKey",
            "Content-Type: application/json"
        ]);
        curl_exec($ch2);
        curl_close($ch2);
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Checkout - GamerTech</title>
    <link rel="stylesheet" href="style.css?v=3">
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background-color: #121212;
            color: #ffffff;
            margin: 0;
            padding: 0;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            background-image: radial-gradient(circle at 50% 0%, #1e2029 0%, #121212 60%);
        }
        
        .checkout-wrapper {
            width: 100%;
            max-width: 1000px;
            margin: 40px 20px;
        }

        .order-container {
            background: rgba(30, 30, 30, 0.7);
            backdrop-filter: blur(10px);
            border: 1px solid rgba(0, 255, 136, 0.2);
            padding: 40px;
            border-radius: 16px;
            box-shadow: 0 15px 35px rgba(0,0,0,0.6), 0 0 40px rgba(0, 255, 136, 0.05);
            display: grid;
            gap: 40px;
            grid-template-columns: 1fr 1fr;
        }

        .single-column {
            grid-template-columns: 1fr;
            max-width: 600px;
            margin: 0 auto;
            text-align: center;
        }

        h1 {
            color: #00ff88;
            font-size: 2.2rem;
            margin-top: 0;
            margin-bottom: 25px;
            text-transform: uppercase;
            letter-spacing: 2px;
            text-shadow: 0 0 10px rgba(0, 255, 136, 0.3);
        }

        h2 {
            font-size: 1.4rem;
            border-bottom: 2px solid #333;
            padding-bottom: 15px;
            margin-top: 0;
            margin-bottom: 25px;
            color: #fff;
        }

        .product-summary {
            background: #14151b;
            border-radius: 12px;
            padding: 20px;
            border: 1px solid #2a2a35;
            height: fit-content;
        }

        .cart-item-row {
            display: flex;
            align-items: center;
            padding: 15px 0;
            border-bottom: 1px solid rgba(255,255,255,0.05);
            transition: background 0.3s;
        }

        .cart-item-row:last-child {
            border-bottom: none;
            padding-bottom: 0;
        }

        .cart-item-img {
            width: 60px;
            height: 60px;
            border-radius: 8px;
            margin-right: 15px;
            object-fit: cover;
            border: 1px solid #333;
            box-shadow: 0 4px 10px rgba(0,0,0,0.3);
        }

        .item-details {
            flex: 1;
        }

        .item-name {
            display: block;
            font-weight: 600;
            font-size: 1.1rem;
            margin-bottom: 5px;
        }

        .item-price {
            color: #00ff88;
            font-weight: bold;
            font-size: 1.1rem;
        }

        form {
            display: flex;
            flex-direction: column;
        }

        .form-group {
            margin-bottom: 20px;
        }

        form label {
            display: block;
            margin-bottom: 8px;
            font-size: 0.95rem;
            color: #aaa;
            text-transform: uppercase;
            letter-spacing: 1px;
            font-weight: 600;
        }

        form input[type="text"],
        form input[type="tel"],
        form textarea {
            width: 100%;
            padding: 14px 16px;
            border-radius: 8px;
            border: 1px solid #333;
            background: #101014;
            color: #fff;
            box-sizing: border-box;
            font-size: 1rem;
            transition: all 0.3s ease;
            font-family: inherit;
        }

        form input:focus,
        form textarea:focus {
            outline: none;
            border-color: #00ff88;
            box-shadow: 0 0 15px rgba(0, 255, 136, 0.2);
            background: #16171d;
        }

        form textarea {
            resize: vertical;
            min-height: 100px;
        }

        .btn-submit {
            margin-top: 10px;
            padding: 16px;
            border: none;
            border-radius: 8px;
            background: linear-gradient(135deg, #00ff88 0%, #00cc6a 100%);
            color: #121212;
            font-size: 1.1rem;
            font-weight: bold;
            cursor: pointer;
            text-transform: uppercase;
            letter-spacing: 1px;
            transition: all 0.3s ease;
            box-shadow: 0 4px 15px rgba(0, 255, 136, 0.3);
        }

        .btn-submit:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 25px rgba(0, 255, 136, 0.5);
            background: linear-gradient(135deg, #00ff88 20%, #00e67a 100%);
        }

        .btn-submit:active {
            transform: translateY(1px);
        }

        /* Success Page Styles */
        .success-icon {
            width: 80px;
            height: 80px;
            background: rgba(0, 255, 136, 0.1);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 20px;
            border: 2px solid #00ff88;
            box-shadow: 0 0 30px rgba(0, 255, 136, 0.3);
            color: #00ff88;
            font-size: 40px;
        }

        .success-message {
            text-align: center;
        }

        .success-message p {
            font-size: 1.1rem;
            color: #ddd;
            line-height: 1.6;
        }
        
        .success-message strong {
            color: #fff;
        }

        .return-btn {
            display: inline-block;
            margin-top: 30px;
            padding: 12px 30px;
            color: #00ff88;
            text-decoration: none;
            border: 2px solid #00ff88;
            border-radius: 6px;
            font-weight: bold;
            transition: all 0.3s;
            text-transform: uppercase;
            letter-spacing: 1px;
        }

        .return-btn:hover {
            background: #00ff88;
            color: #121212;
            box-shadow: 0 0 20px rgba(0, 255, 136, 0.4);
        }

        .store-header {
            position: absolute;
            top: 20px;
            left: 30px;
            color: #aaa;
            text-decoration: none;
            font-weight: bold;
            display: flex;
            align-items: center;
            transition: color 0.3s;
        }
        
        .store-header:hover {
            color: #00ff88;
        }

        @media (max-width: 768px) {
            .order-container {
                grid-template-columns: 1fr;
                padding: 25px;
            }
            .store-header {
                position: relative;
                top: 0;
                left: 0;
                margin-bottom: 20px;
                justify-content: center;
            }
            .checkout-wrapper {
                margin: 20px 10px;
            }
        }
    </style>
</head>
<body>
    <?php if (!$isSubmitted) : ?>
    <a href="cart.html" class="store-header">&larr; Back to Cart</a>
    <?php endif; ?>

    <div class="checkout-wrapper">
        <div class="order-container <?php echo $isSubmitted ? 'single-column' : ''; ?>">
            
            <?php if (!$isSubmitted) : ?>
                <!-- Left Column: Order Summary -->
                <div class="summary-section">
                    <h1>Checkout</h1>
                    <h2>Order Summary</h2>
                    <div class="product-summary">
                        <?php if (count($cartItems) > 0): ?>
                            <?php foreach ($cartItems as $item): ?>
                                <div class="cart-item-row">
                                    <?php if (!empty($item['image'])): ?>
                                        <img src="<?php echo htmlspecialchars($item['image']); ?>" alt="<?php echo htmlspecialchars($item['name']); ?>" class="cart-item-img">
                                    <?php endif; ?>
                                    <div class="item-details">
                                        <span class="item-name"><?php echo htmlspecialchars($item['name']); ?></span>
                                    </div>
                                    <span class="item-price"><?php echo htmlspecialchars($item['price']); ?></span>
                                </div>
                            <?php endforeach; ?>
                        <?php else: ?>
                            <p style="text-align: center; color: #aaa; padding: 20px 0;">Your cart is empty.</p>
                        <?php endif; ?>
                    </div>
                </div>
                
                <!-- Right Column: Form -->
                <div class="form-section">
                    <h2 style="margin-top: <?php echo (count($cartItems) > 0) ? '62px' : '0'; ?>; margin-bottom: 25px; border-bottom: none;">Billing Details</h2>
                    <?php if (count($cartItems) > 0): ?>
                    <form action="" method="post">
                        <input type="hidden" name="cart_data" value="<?php echo htmlspecialchars($cartDataStr); ?>">

                        <div class="form-group">
                            <label for="full_name">Full Name</label>
                            <input type="text" id="full_name" name="full_name" placeholder="John Doe" required>
                        </div>

                        <div class="form-group">
                            <label for="contact">Contact Number</label>
                            <input type="tel" id="contact" name="contact" placeholder="+63 912 345 6789" required>
                        </div>

                        <div class="form-group">
                            <label for="address">Shipping Address</label>
                            <textarea id="address" name="address" placeholder="123 Gamer Street, Tech City..." required></textarea>
                        </div>

                        <button type="submit" class="btn-submit">Complete Purchase</button>
                    </form>
                    <?php endif; ?>
                </div>

            <?php else : ?>
                <!-- Success Page -->
                <div class="success-message">
                    <div class="success-icon">✓</div>
                    <h1>Order Confirmed!</h1>
                    <p>Thank you for your purchase, <strong><?php echo htmlspecialchars($_POST['full_name']); ?></strong>! Your gear is getting ready.</p>
                    
                    <div class="product-summary" style="text-align: left; margin: 30px 0;">
                        <?php foreach ($cartItems as $item): ?>
                            <div class="cart-item-row">
                                <?php if (!empty($item['image'])): ?>
                                    <img src="<?php echo htmlspecialchars($item['image']); ?>" alt="<?php echo htmlspecialchars($item['name']); ?>" class="cart-item-img">
                                <?php endif; ?>
                                <div class="item-details">
                                    <span class="item-name"><?php echo htmlspecialchars($item['name']); ?></span>
                                </div>
                                <span class="item-price"><?php echo htmlspecialchars($item['price']); ?></span>
                            </div>
                        <?php endforeach; ?>
                    </div>

                    <p>Shipping to:<br><strong style="color: #00ff88; font-size: 1.1rem; display: block; margin-top: 5px;"><?php echo nl2br(htmlspecialchars($_POST['address'])); ?></strong></p>
                    <p style="margin-top: 15px;">We'll contact you at <strong><?php echo htmlspecialchars($_POST['contact']); ?></strong>.</p>
                    
                    <script>
                        // Clear the cart when order is placed
                        localStorage.removeItem('gamertech_cart');
                    </script>
                    
                    <a href="index.html" class="return-btn">Return to Store</a>
                </div>
            <?php endif; ?>
        </div>
    </div>
</body>
</html>
