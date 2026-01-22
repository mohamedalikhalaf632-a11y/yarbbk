      // DOM Elements
        const container = document.getElementById('container');
        const signUpBtn = document.getElementById('signUp');
        const signInBtn = document.getElementById('signIn');
        const toast = document.getElementById('toast');

        // Login Form
        const loginForm = document.getElementById('loginForm');
        const signupForm = document.getElementById('signupForm');
        const forgotLink = document.getElementById('forgotLink');

        // Toggle Animation (Panel Switch)
        signUpBtn.addEventListener('click', () => {
            container.classList.add("right-panel-active");
        });

        signInBtn.addEventListener('click', () => {
            container.classList.remove("right-panel-active");
        });

        // Toast Notification Logic
        function showToast(message, type = 'success') {
            toast.textContent = message;
            toast.className = type; // Reset class
            toast.classList.add('show');
            
            // Hide after 3 seconds
            setTimeout(() => {
                toast.classList.remove('show');
            }, 3000);
        }

        // Simple Email Validation Regex
        function isValidEmail(email) {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return re.test(String(email).toLowerCase());
        }

        // Handle Login Submission
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value;
            const pass = document.getElementById('loginPass').value;

            if (!isValidEmail(email)) {
                showToast("Please enter a valid email address", "error");
                return;
            }

            if (pass.length < 6) {
                showToast("Password must be at least 6 characters", "error");
                return;
            }

            // Simulate API Call
            const btn = loginForm.querySelector('button');
            const originalText = btn.textContent;
            btn.textContent = "Signing in...";
            btn.disabled = true;

            setTimeout(() => {
                btn.textContent = originalText;
                btn.disabled = false;
                showToast("Successfully logged in!", "success");
                // Here you would typically redirect the user
            }, 1500);
        });

        // Handle Registration Submission
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('regName').value;
            const email = document.getElementById('regEmail').value;
            const pass = document.getElementById('regPass').value;

            if (name.length < 2) {
                showToast("Please enter your full name", "error");
                return;
            }

            if (!isValidEmail(email)) {
                showToast("Invalid email format", "error");
                return;
            }

            if (pass.length < 6) {
                showToast("Password too short", "error");
                return;
            }

            // Simulate API Call
            const btn = signupForm.querySelector('button');
            const originalText = btn.textContent;
            btn.textContent = "Creating...";
            btn.disabled = true;

            setTimeout(() => {
                btn.textContent = originalText;
                btn.disabled = false;
                showToast("Account created successfully!", "success");
                // Switch to login view automatically
                container.classList.remove("right-panel-active");
            }, 1500);
        });

        // Handle Forgot Password
        forgotLink.addEventListener('click', (e) => {
            e.preventDefault();
            showToast("Password reset link sent to email!", "success");
        });