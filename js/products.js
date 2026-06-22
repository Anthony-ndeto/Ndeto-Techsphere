async function loadAllProducts(searchTerm = '') {
    const container = document.getElementById('allProducts');
    if (!container) return;
    const category = document.getElementById('categoryFilter')?.value || 'all';
    // ✅ Remove the leading slash
    const res = await fetch(`php/get_products.php?category=${category}&search=${encodeURIComponent(searchTerm)}`);
    const data = await res.json();
    if (data.success) {
        container.innerHTML = data.data.map(product => `
            <div class="product-card">
                <div class="product-img"><img src="${product.image || 'https://via.placeholder.com/300'}" alt="${product.name}"></div>
                <div class="product-info">
                    <h4>${product.name}</h4>
                    <p>${product.description?.substring(0, 60) || ''}</p>
                    <div class="product-price">$${product.price}</div>
                    <button class="btn-secondary" onclick="addToCart(${product.id})">Add to Cart</button>
                </div>
            </div>
        `).join('');
    } else {
        console.error('Failed to load products:', data.message);
    }
}

async function addToCart(productId, quantity = 1) {
    // ✅ Remove leading slash
    const response = await fetch('php/add_to_cart.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ product_id: productId, quantity })
    });
    const result = await response.json();
    if (result.success) {
        alert('Added to cart');
        if (typeof loadCartCount === 'function') loadCartCount(); // ensure function exists
    } else {
        alert(result.message);
    }
}

window.filterCategory = (cat) => {
    if (document.getElementById('categoryFilter')) {
        document.getElementById('categoryFilter').value = cat;
        loadAllProducts();
    }
};