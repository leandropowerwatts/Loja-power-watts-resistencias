// Função para atualizar o contador do carrinho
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

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    
    // Eventos para adicionar ao carrinho
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            const id = this.getAttribute('data-id');
            const nome = this.getAttribute('data-nome');
            const preco = parseFloat(this.getAttribute('data-preco'));
            
            let cart = JSON.parse(localStorage.getItem('cart')) || [];
            
            const existingItem = cart.find(item => item.id === id);
            if (existingItem) {
                existingItem.quantidade += 1;
            } else {
                cart.push({
                    id,
                    nome,
                    preco,
                    quantidade: 1
                });
            }
            
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartCount();
            
            // Animação de feedback
            const originalText = this.textContent;
            this.textContent = 'Adicionado!';
            this.style.backgroundColor = '#4caf50';
            
            setTimeout(() => {
                this.textContent = originalText;
                this.style.backgroundColor = '';
            }, 1000);
        });
    });
    
    // Eventos para thumbnails de produto
    document.querySelectorAll('.product-thumbnails img').forEach(thumb => {
        thumb.addEventListener('click', function() {
            document.querySelector('.product-thumbnails img.active').classList.remove('active');
            this.classList.add('active');
            document.getElementById('main-image').src = this.src;
        });
    });
});