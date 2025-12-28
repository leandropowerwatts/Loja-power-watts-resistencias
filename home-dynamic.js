// Carregamento dinâmico de produtos e categorias na página inicial

document.addEventListener('DOMContentLoaded', async () => {
    console.log("Iniciando carregamento dinâmico da página inicial...");
    
    // Aguardar o Firebase estar pronto
    if (!window.db) {
        console.log("Aguardando Firebase...");
        setTimeout(() => {
            loadHomeData();
        }, 1000);
    } else {
        await loadHomeData();
    }
});

async function loadHomeData() {
    try {
        await loadHomeCategories();
        await loadFeaturedProducts();
    } catch (error) {
        console.error("Erro ao carregar dados da página inicial:", error);
    }
}

async function loadHomeCategories() {
    try {
        const snapshot = await db.collection('categories').orderBy('nome').get();
        const container = document.getElementById('home-categories');
        
        if (!container) {
            console.warn("Container de categorias não encontrado");
            return;
        }
        
        container.innerHTML = '';
        
        if (snapshot.empty) {
            container.innerHTML = '<p style="grid-column: span 4; text-align: center; color: #999;">Nenhuma categoria cadastrada ainda.</p>';
            return;
        }
        
        snapshot.forEach(doc => {
            const category = doc.data();
            const slug = category.slug || doc.id;
            
            const categoryCard = document.createElement('a');
            categoryCard.href = `produtos.html?categoria=${slug}`;
            categoryCard.className = 'category-card';
            categoryCard.innerHTML = `
                <i class="fas fa-box"></i>
                <h3>${category.nome}</h3>
            `;
            
            container.appendChild(categoryCard);
        });
    } catch (error) {
        console.error("Erro ao carregar categorias:", error);
    }
}

async function loadFeaturedProducts() {
    try {
        const snapshot = await db.collection('products').limit(6).get();
        const container = document.getElementById('featured-products');
        
        if (!container) {
            console.warn("Container de produtos não encontrado");
            return;
        }
        
        container.innerHTML = '';
        
        if (snapshot.empty) {
            container.innerHTML = '<p style="grid-column: span 3; text-align: center; padding: 40px; color: #999;">Nenhum produto cadastrado ainda. Acesse o painel administrativo para adicionar produtos.</p>';
            return;
        }
        
        snapshot.forEach(doc => {
            const product = doc.data();
            const productId = product.id || doc.id;
            
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.innerHTML = `
                <div class="product-image">
                    <img src="${product.imagem || 'images/placeholder.jpg'}" alt="${product.nome}" onerror="this.src='images/placeholder.jpg'">
                </div>
                <div class="product-info">
                    <h3>${product.nome}</h3>
                    <p>${product.descricao || 'Produto de qualidade industrial'}</p>
                    <span class="product-price">R$ ${parseFloat(product.preco).toFixed(2).replace('.', ',')}</span>
                    <button class="add-to-cart" data-id="${productId}" data-preco="${product.preco}" data-nome="${product.nome}">
                        Adicionar ao Carrinho
                    </button>
                </div>
            `;
            
            container.appendChild(productCard);
        });
        
        // Reativar os listeners do carrinho após carregar os produtos
        if (typeof attachCartListeners === 'function') {
            attachCartListeners();
        }
    } catch (error) {
        console.error("Erro ao carregar produtos em destaque:", error);
    }
}
