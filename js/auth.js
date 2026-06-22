// auth.js – handles login/signup with preloader and success modal

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginFormElement');
    const signupForm = document.getElementById('signupFormElement');
    if (loginForm) loginForm.addEventListener('submit', handleLogin);
    if (signupForm) signupForm.addEventListener('submit', handleSignup);
});

// Show/Hide preloader helper
function showAuthPreloader(show) {
    const modal = document.getElementById('authPreloader');
    if (!modal) return;
    if (show) modal.classList.add('active');
    else modal.classList.remove('active');
}

function showAuthSuccess(message) {
    const modal = document.getElementById('authSuccessModal');
    if (!modal) return;
    document.getElementById('authSuccessMessage').innerText = message;
    modal.classList.add('active');
}

function closeAuthSuccessModal() {
    const modal = document.getElementById('authSuccessModal');
    if (modal) modal.classList.remove('active');
}
// Expose globally
window.closeAuthSuccessModal = closeAuthSuccessModal;

async function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    // Validate
    if (!email || !password) {
        alert('Please fill in all fields');
        return;
    }

    showAuthPreloader(true);
    try {
        const response = await fetch('php/login.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        const result = await response.json();
        showAuthPreloader(false);
        if (result.success) {
            showAuthSuccess('Login successful! Redirecting...');
            // Reload page after short delay to reflect user state
            setTimeout(() => {
                closeAuthSuccessModal();
                window.location.reload();
            }, 1500);
        } else {
            alert(result.message);
        }
    } catch (error) {
        showAuthPreloader(false);
        alert('Network error. Please try again.');
    }
}

async function handleSignup(e) {
    e.preventDefault();
    const fullname = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;

    // Validate
    if (!fullname || !email || !password) {
        alert('All fields are required');
        return;
    }
    if (password.length < 6) {
        alert('Password must be at least 6 characters');
        return;
    }

    showAuthPreloader(true);
    try {
        const response = await fetch('php/register.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ fullname, email, password })
        });
        const result = await response.json();
        showAuthPreloader(false);
        if (result.success) {
            showAuthSuccess('Registration successful! You can now login.');
            // Clear form and switch to login
            document.getElementById('signupFormElement').reset();
            setTimeout(() => {
                closeAuthSuccessModal();
                toggleAuthForm(); // switch to login view
            }, 2000);
        } else {
            alert(result.message);
        }
    } catch (error) {
        showAuthPreloader(false);
        alert('Network error. Please try again.');
    }
}

function toggleAuthForm() {
    const loginDiv = document.getElementById('loginFormContainer');
    const signupDiv = document.getElementById('signupFormContainer');
    if (loginDiv.style.display === 'none') {
        loginDiv.style.display = 'block';
        signupDiv.style.display = 'none';
    } else {
        loginDiv.style.display = 'none';
        signupDiv.style.display = 'block';
    }
}
window.toggleAuthForm = toggleAuthForm;