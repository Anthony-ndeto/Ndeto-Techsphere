// app.js – core navigation, theme, user loading

let currentUser = null;
let cartCount = 0;

document.addEventListener('DOMContentLoaded', () => {
    loadUser();
    loadCartCount();
    initNavigation();
    initTheme();
    initSearch();
    // Make sure auth modals are hidden by default
    document.querySelectorAll('.modal-mpesa').forEach(m => m.classList.remove('active'));
});

function initNavigation() {
    window.navigateTo = (view) => {
        document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
        const target = document.getElementById(`view-${view}`);
        if (target) target.classList.add('active');
        else console.warn('View not found:', view);
        
        // Load dynamic content when switching views
        if (view === 'cart') loadCart();
        if (view === 'checkout') loadCheckout();
        if (view === 'dashboard') loadDashboard();
        if (view === 'products') loadAllProducts();
        // If user is not logged in and trying to access cart/checkout/dashboard, show login
        if (['cart', 'checkout', 'dashboard'].includes(view) && !currentUser) {
            navigateTo('auth');
        }
    };
}

function loadUser() {
    fetch('php/get_user_details.php')
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                currentUser = data.data;
                document.getElementById('userNameDisplay').innerText = currentUser.fullname;
                if (currentUser.role === 'admin') {
                    document.getElementById('dashboardNavLink').style.display = 'block';
                }
            } else {
                currentUser = null;
                document.getElementById('userNameDisplay').innerText = '';
                document.getElementById('dashboardNavLink').style.display = 'none';
            }
        })
        .catch(() => { currentUser = null; });
}

function loadCartCount() {
    fetch('php/get_cart.php')
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                cartCount = data.data.reduce((sum, item) => sum + item.quantity, 0);
                document.getElementById('cartCount').innerText = cartCount;
            }
        })
        .catch(() => {});
}

function handleUserClick() {
    if (currentUser) {
        // Logout
        fetch('php/logout.php', { method: 'POST' })
            .then(() => {
                window.location.reload();
            })
            .catch(() => window.location.reload());
    } else {
        navigateTo('auth');
    }
}
window.handleUserClick = handleUserClick;

function initTheme() {
    const toggle = document.getElementById('themeToggle');
    toggle.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        const icon = toggle.querySelector('i');
        if (document.body.classList.contains('light-mode')) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    });
}

function initSearch() {
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', () => {
        const term = searchInput.value;
        if (document.getElementById('view-products').classList.contains('active')) {
            loadAllProducts(term);
        }
    });
}