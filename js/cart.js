async function loadCart() {
    const container = document.getElementById('cartItems');
    const totalSpan = document.getElementById('cartTotal');
    if (!container) return;
    const res = await fetch('php/get_cart.php');
    const data = await res.json();
    if (data.success && data.data.length) {
        let total = 0;
        container.innerHTML = data.data.map(item => {
            total += item.price * item.quantity;
            return `<div class="cart-item"><div><strong>${item.name}</strong><br>$${item.price} x ${item.quantity}</div><div><button onclick="updateCartItem(${item.id}, ${item.quantity + 1})">+</button><button onclick="updateCartItem(${item.id}, ${item.quantity - 1})">-</button><button onclick="updateCartItem(${item.id}, 0)">Remove</button></div></div>`;
        }).join('');
        totalSpan.innerText = total.toFixed(2);
    } else {
        container.innerHTML = '<p>Your cart is empty.</p>';
        totalSpan.innerText = '0';
    }
}

async function updateCartItem(cartId, newQty) {
    await fetch('php/update_cart_item.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cart_id: cartId, quantity: newQty })
    });
    loadCart();
    loadCartCount();
}