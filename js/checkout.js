// checkout.js – handle order placement with preloader and success modal

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('checkoutForm');
    if (form) form.addEventListener('submit', placeOrder);
});

function showCheckoutPreloader(show) {
    const modal = document.getElementById('mpesaPreloader');
    if (!modal) return;
    if (show) modal.classList.add('active');
    else modal.classList.remove('active');
}

function showOrderSuccess(orderId) {
    const modal = document.getElementById('successOrderModal');
    if (!modal) return;
    document.getElementById('finalOrderId').innerText = orderId;
    modal.classList.add('active');
}

function closeSuccessModal() {
    const modal = document.getElementById('successOrderModal');
    if (modal) modal.classList.remove('active');
    // Navigate to home or products
    navigateTo('home');
}
window.closeSuccessModal = closeSuccessModal;

async function placeOrder(e) {
    e.preventDefault();

    const phone = document.getElementById('customerPhone').value;
    const name = document.getElementById('customerName').value;
    const location = document.getElementById('deliveryLocation').value;

    if (!phone || !name || !location) {
        alert('Please fill in all fields');
        return;
    }

    // Show preloader (M-Pesa simulation)
    showCheckoutPreloader(true);

    try {
        const response = await fetch('php/place_order.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            // You can send additional data like phone, name, location if needed
            body: JSON.stringify({ phone, name, location })
        });
        const result = await response.json();
        showCheckoutPreloader(false);
        if (result.success) {
            showOrderSuccess(result.data.order_id);
            // Clear cart count
            loadCartCount();
            // Optionally clear cart display
        } else {
            alert(result.message);
        }
    } catch (error) {
        showCheckoutPreloader(false);
        alert('Network error. Please try again.');
    }
}