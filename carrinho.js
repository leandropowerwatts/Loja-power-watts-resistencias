document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    loadCartItems();
    
    // Evento para finalizar compra
    const checkoutBtn = document.querySelector('.cart-summary .btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function(e) {
            const cart = JSON.parse(localStorage.getItem('cart')) || [];
            if (cart.length === 0) {
                e.preventDefault();
                alert('Seu carrinho está vazio!');
            }
        });
    }
});

function loadCartItems() {
    const cartItemsContainer = document.getElementById('cart-items');
    if (!cartItemsContainer) return;
    
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart" style="font-size: 4rem; color: #ddd; margin: 20px 0;"></i>
                <p>Seu carrinho está vazio.</p>
                <a href="produtos.html?categoria=todos" class="btn btn-primary">Ver Produtos</a>
            </div>
        `;
        updateSummary(0, 0);
        return;
    }
    
    let html = '';
    let total = 0;
    let itemCount = 0;
    
    cart.forEach(item => {
        const subtotal = item.preco * item.quantidade;
        total += subtotal;
        itemCount += item.quantidade;
        
        html += `
            <div class="cart-item" data-id="${item.id}">
                <div class="cart-item-image">
                    <img src="assets/images/placeholder.jpg" alt="${item.nome}">
                </div>
                <div class="cart-item-details">
                    <h3>${item.nome}</h3>
                    <p>Código: PROD-${item.id}</p>
                </div>
                <div class="cart-item-price">R$ ${item.preco.toFixed(2).replace('.', ',')}</div>
                <div class="quantity-control">
                    <button class="quantity-btn decrease" data-id="${item.id}">-</button>
                    <input type="number" class="quantity-input" value="${item.quantidade}" min="1" data-id="${item.id}">
                    <button class="quantity-btn increase" data-id="${item.id}">+</button>
                </div>
                <button class="remove-item" data-id="${item.id}">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
    });
    
    cartItemsContainer.innerHTML = html;
    updateSummary(itemCount, total);
    
    // Adicionar eventos aos botões
    document.querySelectorAll('.decrease').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = this.getAttribute('data-id');
            updateQuantity(id, -1);
        });
    });
    
    document.querySelectorAll('.increase').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = this.getAttribute('data-id');
            updateQuantity(id, 1);
        });
    });
    
    document.querySelectorAll('.quantity-input').forEach(input => {
        input.addEventListener('change', function() {
            const id = this.getAttribute('data-id');
            const newQuantity = parseInt(this.value);
            if (newQuantity >= 1) {
                updateQuantity(id, newQuantity - (JSON.parse(localStorage.getItem('cart')) || []).find(i => i.id == id).quantidade);
            } else {
                this.value = 1;
            }
        });
    });
    
    document.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = this.getAttribute('data-id');
            removeFromCart(id);
        });
    });
}

function updateQuantity(id, change) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const itemIndex = cart.findIndex(item => item.id == id);
    
    if (itemIndex === -1) return;
    
    if (change === 'remove') {
        cart.splice(itemIndex, 1);
    } else {
        const newQuantity = cart[itemIndex].quantidade + change;
        if (newQuantity > 0) {
            cart[itemIndex].quantidade = newQuantity;
        } else {
            cart.splice(itemIndex, 1);
        }
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    loadCartItems();
    updateCartCount();
}

function removeFromCart(id) {
    updateQuantity(id, 'remove');
}

function updateSummary(itemCount, total) {
    const itemCountEl = document.getElementById('item-count');
    const totalAmountEl = document.getElementById('total-amount');
    
    if (itemCountEl) itemCountEl.textContent = itemCount;
    if (totalAmountEl) totalAmountEl.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
}