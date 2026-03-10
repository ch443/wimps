document.addEventListener('DOMContentLoaded', () => {
    // 1. Select UI Elements
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const loginSection = document.getElementById('login-section');
    const signupSection = document.getElementById('signup-section');
    
    const showSignupLink = document.getElementById('show-signup');
    const showLoginLink = document.getElementById('show-login');

    // --- UI TOGGLING LOGIC ---
    // These just switch the view, they don't talk to the server
    if (showSignupLink) {
        showSignupLink.onclick = (e) => {
            e.preventDefault();
            loginSection.style.display = 'none';
            signupSection.style.display = 'block';
        };
    }

    if (showLoginLink) {
        showLoginLink.onclick = (e) => {
            e.preventDefault();
            signupSection.style.display = 'none';
            loginSection.style.display = 'block';
        };
    }

    // --- SIGNUP LOGIC ---
    signupForm.onsubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(signupForm);
        const data = Object.fromEntries(formData);

        try {
            const res = await fetch('/api/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });

            const result = await res.json();

            if (res.ok) {
                alert("Account created successfully! Please log in.");
                // Automatically switch to login view after signup
                signupSection.style.display = 'none';
                loginSection.style.display = 'block';
                signupForm.reset();
            } else {
                alert(result.error || "Signup failed.");
            }
        } catch (err) {
            alert("Server connection failed.");
        }
    };

    // --- LOGIN LOGIC ---
    loginForm.onsubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(loginForm);
        const data = Object.fromEntries(formData);

        try {
            const res = await fetch('/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });

            const result = await res.json();

            if (res.ok && result.success) {
                // Check the role sent from server.js
                if (result.role === 'admin') {
                    window.location.href = '/htmls/admin.html';
                } else {
                    window.location.href = '/htmls/main.html';
                }
            } else {
                alert(result.error || "Invalid email or password.");
            }
        } catch (err) {
            alert("Server connection failed.");
        }
    };
});