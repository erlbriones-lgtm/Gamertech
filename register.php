<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Create Account</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.1.3/dist/css/bootstrap.min.css" rel="stylesheet">
    <style>
        body {
            background: linear-gradient(135deg, #00704A 0%, #008248 50%, #00A862 100%);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        .register-container {
            background: white;
            padding: 40px;
            border-radius: 20px;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
            width: 420px;
            animation: fadeIn 0.6s ease-in;
        }

        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(-20px); }
            to   { opacity: 1; transform: translateY(0); }
        }

        .register-container img {
            width: 80px;
            height: 80px;
            object-fit: contain;
            display: block;
            margin: 0 auto 20px;
        }

        .register-container h1 {
            color: #00704A;
            font-size: 26px;
            font-weight: 600;
            margin-bottom: 25px;
        }

        .form-label {
            font-size: 13px;
            font-weight: 600;
            color: #444;
            margin-bottom: 4px;
        }

        .form-control {
            padding: 11px 14px;
            border: 2px solid #e0e0e0;
            border-radius: 10px;
            transition: all 0.3s ease;
            font-size: 14px;
        }

        .form-control:focus {
            border-color: #00704A;
            box-shadow: 0 0 0 0.2rem rgba(0, 112, 74, 0.1);
        }

        .btn-primary {
            background: linear-gradient(135deg, #00704A 0%, #008248 100%);
            border: none;
            padding: 13px;
            border-radius: 10px;
            font-size: 16px;
            font-weight: 600;
            letter-spacing: 0.5px;
            transition: all 0.3s ease;
            box-shadow: 0 4px 15px rgba(0, 112, 74, 0.3);
        }

        .btn-primary:hover {
            background: linear-gradient(135deg, #005a3c 0%, #006d3d 100%);
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(0, 112, 74, 0.4);
        }

        .btn-primary:active {
            transform: translateY(0);
        }

        input::placeholder {
            color: #999;
        }

        .divider {
            border: none;
            border-top: 1px solid #e0e0e0;
            margin: 20px 0;
        }

        .login-link {
            font-size: 14px;
            color: #555;
        }

        .login-link a {
            color: #00704A;
            font-weight: 600;
            text-decoration: none;
        }

        .login-link a:hover {
            text-decoration: underline;
        }

        .invalid-feedback {
            font-size: 12px;
        }

        #successMsg {
            display: none;
        }
    </style>
</head>
<body>
    <div class="register-container text-center">
        <img src="logo.png" alt="Logo">
        <h1>Create Account</h1>

        <div id="successMsg" class="alert alert-success" role="alert">
            Account created! <a href="loginA.html" class="alert-link">Sign in now</a>
        </div>

        <form id="registerForm" novalidate>

            <!-- Full Name -->
            <div class="mb-3 text-start">
                <label for="fullName" class="form-label">Full Name</label>
                <input type="text" id="fullName" name="full_name"
                       class="form-control" placeholder="John Doe" required>
                <div class="invalid-feedback">Please enter your full name.</div>
            </div>

            <!-- Email -->
            <div class="mb-3 text-start">
                <label for="email" class="form-label">Email Address</label>
                <input type="email" id="email" name="email"
                       class="form-control" placeholder="example@email.com" required>
                <div class="invalid-feedback">Please enter a valid email address.</div>
            </div>

            <!-- Password -->
            <div class="mb-3 text-start">
                <label for="password" class="form-label">Password</label>
                <input type="password" id="password" name="password"
                       class="form-control" placeholder="At least 6 characters" required minlength="6">
                <div class="invalid-feedback">Password must be at least 6 characters.</div>
            </div>

            <!-- Address -->
            <div class="mb-3 text-start">
                <label for="address" class="form-label">Address</label>
                <textarea id="address" name="address"
                          class="form-control" placeholder="Street, City, Province, ZIP" rows="3" required></textarea>
                <div class="invalid-feedback">Please enter your address.</div>
            </div>

            <!-- Confirm Password -->
            <div class="mb-4 text-start">
                <label for="confirmPassword" class="form-label">Confirm Password</label>
                <input type="password" id="confirmPassword" name="confirm_password"
                       class="form-control" placeholder="Re-enter your password" required>
                <div class="invalid-feedback" id="confirmFeedback">Passwords do not match.</div>
            </div>

            <button type="submit" class="btn btn-lg btn-primary w-100">
                Create Account
            </button>
        </form>

        <hr class="divider">

        <p class="login-link mb-0">
            Already have an account? <a href="loginA.html">Sign in</a>
        </p>
    </div>

        <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
        <script>
        const form = document.getElementById('registerForm');
        const password = document.getElementById('password');
        const confirmPassword = document.getElementById('confirmPassword');
        const successMsg = document.getElementById('successMsg');
        const confirmFeedback = document.getElementById('confirmFeedback');

        // Supabase Init
        const supabaseUrl = "https://ofxnzhvfcittdbgbexmw.supabase.co";
        const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9meG56aHZmY2l0dGRiZ2JleG13Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ1OTE4MzksImV4cCI6MjA5MDE2NzgzOX0.gV4-kN-RIRPEk1DeRyz4g6ShJIr5LEQ4W-d9rWWvJbA";
        const supabase = window.supabase.createClient(supabaseUrl, supabaseKey);

        form.addEventListener('submit', async function (e) {
            e.preventDefault();

            // Custom: check password match First
            if (password.value !== confirmPassword.value) {
                confirmPassword.setCustomValidity('mismatch');
                confirmFeedback.textContent = 'Passwords do not match.';
            } else {
                confirmPassword.setCustomValidity('');
            }

            // Bootstrap native validation
            form.classList.add('was-validated');

            if (!form.checkValidity()) {
                // Form is invalid, stop here!
                return;
            }

            // Get form values using the correct IDs
            const email = document.getElementById('email').value;
            const pwd = document.getElementById('password').value;
            const fullName = document.getElementById('fullName').value;
            const address = document.getElementById('address').value;

            const submitBtn = form.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.textContent;
            submitBtn.textContent = 'Creating...';
            submitBtn.disabled = true;

            try {
                console.log("Attempting to connect to Supabase...");
                // 1. Register User in Supabase Auth
                const { data: authData, error: authError } = await supabase.auth.signUp({
                    email: email,
                    password: pwd,
                    options: {
                        data: {
                            full_name: fullName,
                            address: address
                        }
                    }
                });

                if (authError) {
                    console.error("Supabase Auth Error:", authError);
                    throw authError;
                }

                console.log("Success! Data:", authData);
                // Success!
                successMsg.innerHTML = `Account created successfully! <br><span style="font-size:12px; font-weight:normal;">Redirecting to login...</span>`;
                successMsg.style.display = 'block';
                form.style.display = 'none';

                // Ensure alert blocks execution until they hit OK, so they know it worked.
                alert("Account created successfully! Click OK to go to login.");

                // Redirect using both methods to guarantee it fires
                window.location.href = "loginA.html";
                setTimeout(function() {
                    window.location.assign("loginA.html");
                }, 500);

            } catch (error) {
                console.error("Caught error:", error);
                alert("FULL ERROR DETAILS:\n" + JSON.stringify(error) + "\n\nMessage: " + (error.message || "Unknown"));
                submitBtn.textContent = originalBtnText;
                submitBtn.disabled = false;
            }
        });

        // Live confirm-password check
        confirmPassword.addEventListener('input', function () {
            if (password.value !== confirmPassword.value) {
                confirmPassword.setCustomValidity('mismatch');
            } else {
                confirmPassword.setCustomValidity('');
            }
        });
    </script>
</body>
</html>
