document.addEventListener('DOMContentLoaded', async () => {
    const categoria = new URLSearchParams(window.location.search).get('categoria') || 'todos';
    
    // Carregar categorias dinâmicas
    await loadDynamicCategories();
    
    // Carregar produtos da categoria
    await loadProductsByCategory(categoria);
});

async function loadDynamicCategories() {
    const container = document.getElementById('dynamic-categories');
    if (!container) return;
    
    const currentCategory = new URLSearchParams(window.location.search).get('categoria') || 'todos';
    
    try {
        const snapshot = await db.collection('categories').orderBy('nome').get();
        container.innerHTML = `<a href="produtos.html?categoria=todos" class="btn btn-secondary ${currentCategory === 'todos' ? 'active' : ''}">Todos</a>`;
        
        snapshot.forEach(doc => {
            const c = doc.data();
            container.innerHTML += `<a href="produtos.html?categoria=${c.slug}" class="btn btn-secondary ${currentCategory === c.slug ? 'active' : ''}">${c.nome}</a>`;
        });
    } catch (error) {
        console.error("Erro ao carregar categorias do Firebase:", error);
    }
}

async function loadProductsByCategory(categoria) {
    const productsGrid = document.getElementById('products-grid');
    if (!productsGrid) return;
    productsGrid.innerHTML = '<p>Carregando produtos...</p>';
    
    try {
        let query = db.collection('products');
        if (categoria !== 'todos') {
            query = query.where('categoria', '==', categoria);
        }
        
        const snapshot = await query.get();

        if (snapshot.empty) {
            productsGrid.innerHTML = '<p>Nenhum produto encontrado nesta categoria.</p>';
            return;
        }

        productsGrid.innerHTML = '';
        snapshot.forEach(doc => {
            const p = doc.data();
            productsGrid.innerHTML += `
                <div class="product-card">
                    <div class="product-image">
                        <img src="${p.imagem}" alt="${p.nome}">
                    </div>
                    <div class="product-info">
                        <h3>${p.nome}</h3>
                        <p>${p.descricao || 'Resistência industrial de alta qualidade.'}</p>
                        <span class="product-price">R$ ${p.preco.toFixed(2).replace('.', ',')}</span>
                        <button class="add-to-cart" data-id="${p.id}" data-preco="${p.preco}" data-nome="${p.nome}">
                            Adicionar ao Carrinho
                        </button>
                    </div>
                </div>
            `;
        });
        
        initAddToCartEvents();
    } catch (error) {
        console.error("Erro ao carregar produtos do Firebase:", error);
        productsGrid.innerHTML = '<p>Erro ao carregar produtos. Verifique sua conexão.</p>';
    }
}

function initAddToCartEvents() {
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
            
            const originalText = this.textContent;
            this.textContent = 'Adicionado!';
            this.style.backgroundColor = '#4caf50';
            
            setTimeout(() => {
                this.textContent = originalText;
                this.style.backgroundColor = '';
            }, 1000);
        });
    });
}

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
