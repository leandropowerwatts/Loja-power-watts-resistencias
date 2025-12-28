document.addEventListener('DOMContentLoaded', () => {
    // Eventos para controle de quantidade
    const decreaseBtn = document.querySelector('.decrease');
    const increaseBtn = document.querySelector('.increase');
    const quantityInput = document.querySelector('.quantity-input');
    
    if (decreaseBtn && increaseBtn && quantityInput) {
        decreaseBtn.addEventListener('click', () => {
            let value = parseInt(quantityInput.value);
            if (value > 1) {
                quantityInput.value = value - 1;
            }
        });
        
        increaseBtn.addEventListener('click', () => {
            let value = parseInt(quantityInput.value);
            quantityInput.value = value + 1;
        });
    }
    
    // Evento para adicionar ao carrinho
    const addToCartBtn = document.querySelector('.add-to-cart');
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', function() {
            const id = this.getAttribute('data-id');
            const nome = this.getAttribute('data-nome');
            const preco = parseFloat(this.getAttribute('data-preco'));
            const quantidade = parseInt(document.querySelector('.quantity-input').value);
            
            let cart = JSON.parse(localStorage.getItem('cart')) || [];
            
            const existingItem = cart.find(item => item.id === id);
            if (existingItem) {
                existingItem.quantidade += quantidade;
            } else {
                cart.push({
                    id,
                    nome,
                    preco,
                    quantidade
                });
            }
            
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartCount();
            
            // Animação de feedback
            const originalText = this.textContent;
            this.textContent = 'Adicionado ao carrinho!';
            this.style.backgroundColor = '#4caf50';
            
            setTimeout(() => {
                this.textContent = originalText;
                this.style.backgroundColor = '';
            }, 1500);
        });
    }
});

// Função para atualizar o contador do carrinho (reutilizada)
function updateCartCount() {
    const cartCount = document.querySelector('.cart-count');
    if (!cartCount) return;
    
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    let totalCount = 0;
    
    cart.forEach(item => {
        totalCount += item.quantidade || 1;
    });
    
    cartCount.textContent = totalCount;
}