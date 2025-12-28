// Lógica do Painel Administrativo V2 - Firebase Firestore
console.log("Admin V2 carregado com sucesso!");

// Função principal de inicialização
async function initAdmin() {
    console.log("Inicializando componentes do Admin...");
    
    if (!window.db) {
        console.error("ERRO CRÍTICO: Firebase (window.db) não encontrado!");
        if (typeof firebase !== 'undefined') {
            window.db = firebase.firestore();
        } else {
            alert("Erro: O banco de dados não foi carregado. Verifique sua conexão.");
            return;
        }
    }

    try {
        await loadDashboardData();
        await loadStoreSettings();
        await loadContactSettings();
        await loadPaymentSettings();
        await renderAdminProducts();
        await renderAdminCategories();
        await updateCategorySelect();
        console.log("Todos os dados carregados com sucesso!");
    } catch (e) {
        console.error("Erro na inicialização dos dados:", e);
    }
}

// Inicializar quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    initAdmin();
    setupFormListeners();
});

function setupFormListeners() {
    console.log("Configurando listeners de formulários...");

    // Form de Configurações da Loja
    const storeForm = document.getElementById('storeSettingsForm');
    if (storeForm) {
        storeForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const settings = {
                name: document.getElementById('storeName').value,
                slogan: document.getElementById('storeSlogan').value,
                colorPrimary: document.getElementById('colorPrimary').value,
                colorSecondary: document.getElementById('colorSecondary').value,
                heroText: document.getElementById('heroText').value,
                heroSubtext: document.getElementById('heroSubtext').value
            };
            
            try {
                await window.db.collection('settings').doc('store').set(settings);
                alert('Configurações da loja salvas!');
                location.reload();
            } catch (error) {
                alert('Erro ao salvar: ' + error.message);
            }
        });
    }

    // Form de Contato
    const contactForm = document.getElementById('contactSettingsForm');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const contact = {
                phone: document.getElementById('storePhone').value,
                email: document.getElementById('storeEmail').value,
                address: document.getElementById('storeAddress').value,
                aboutFooter: document.getElementById('aboutFooter').value
            };
            
            try {
                await window.db.collection('settings').doc('contact').set(contact);
                alert('Informações de contato salvas!');
            } catch (error) {
                alert('Erro: ' + error.message);
            }
        });
    }

    // Form de Produto (Novo/Editar)
    const productForm = document.getElementById('productForm');
    if (productForm) {
        productForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const prodId = document.getElementById('prodId').value;
            const isEditing = prodId && prodId.trim() !== '';
            const id = isEditing ? prodId : Date.now().toString();
            
            const newProduct = {
                id: id,
                nome: document.getElementById('prodNome').value,
                preco: parseFloat(document.getElementById('prodPreco').value),
                categoria: document.getElementById('prodCategoria').value,
                imagem: document.getElementById('prodImagem').value || 'images/placeholder.jpg',
                descricao: document.getElementById('prodDescricao').value,
                updatedAt: new Date().toISOString()
            };

            try {
                await window.db.collection('products').doc(id).set(newProduct);
                closeModal('productModal');
                productForm.reset();
                document.getElementById('prodId').value = '';
                await renderAdminProducts();
                await loadDashboardData();
                alert('Produto salvo com sucesso!');
            } catch (error) {
                alert('Erro ao salvar produto: ' + error.message);
            }
        });
    }

    // Form de Categoria
    const categoryForm = document.getElementById('categoryForm');
    if (categoryForm) {
        categoryForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const slug = document.getElementById('catSlug').value;
            const nome = document.getElementById('catNome').value;

            if (!slug || !nome) {
                alert('Preencha todos os campos!');
                return;
            }
            
            const newCategory = {
                nome: nome,
                slug: slug,
                updatedAt: new Date().toISOString()
            };

            try {
                await window.db.collection('categories').doc(slug).set(newCategory);
                closeModal('categoryModal');
                categoryForm.reset();
                await renderAdminCategories();
                await updateCategorySelect();
                await loadDashboardData();
                alert('Categoria salva com sucesso!');
            } catch (error) {
                alert('Erro ao salvar categoria: ' + error.message);
            }
        });
    }
}

async function loadDashboardData() {
    try {
        const prodSnap = await window.db.collection('products').get();
        const catSnap = await window.db.collection('categories').get();
        document.getElementById('dash-prod-count').textContent = `${prodSnap.size} produtos cadastrados`;
        document.getElementById('dash-cat-count').textContent = `${catSnap.size} categorias ativas`;
    } catch (e) { console.error(e); }
}

async function loadStoreSettings() {
    try {
        const doc = await window.db.collection('settings').doc('store').get();
        if (doc.exists) {
            const settings = doc.data();
            document.getElementById('storeName').value = settings.name || '';
            document.getElementById('storeSlogan').value = settings.slogan || '';
            document.getElementById('colorPrimary').value = settings.colorPrimary || '#e63946';
            document.getElementById('colorSecondary').value = settings.colorSecondary || '#1d3557';
            document.getElementById('heroText').value = settings.heroText || '';
            document.getElementById('heroSubtext').value = settings.heroSubtext || '';
        }
    } catch (e) { console.error(e); }
}

async function loadContactSettings() {
    try {
        const doc = await window.db.collection('settings').doc('contact').get();
        if (doc.exists) {
            const contact = doc.data();
            document.getElementById('storePhone').value = contact.phone || '';
            document.getElementById('storeEmail').value = contact.email || '';
            document.getElementById('storeAddress').value = contact.address || '';
            document.getElementById('aboutFooter').value = contact.aboutFooter || '';
        }
    } catch (e) { console.error(e); }
}

async function loadPaymentSettings() {
    try {
        const doc = await window.db.collection('settings').doc('payment').get();
        if (doc.exists) {
            const payment = doc.data();
            document.getElementById('mpPublicKey').value = payment.publicKey || '';
            document.getElementById('mpAccessToken').value = payment.accessToken || '';
            document.getElementById('mpMode').value = payment.mode || 'sandbox';
        }
    } catch (e) { console.error(e); }
}

async function renderAdminProducts() {
    try {
        const snapshot = await window.db.collection('products').orderBy('updatedAt', 'desc').get();
        const list = document.getElementById('admin-product-list');
        if (!list) return;
        list.innerHTML = '';
        
        snapshot.forEach(doc => {
            const p = doc.data();
            const item = document.createElement('div');
            item.className = 'product-list-item';
            item.innerHTML = `
                <div>
                    <strong>${p.nome}</strong> - R$ ${p.preco.toFixed(2)}
                    <br><small>${p.categoria}</small>
                </div>
                <div class="action-btns">
                    <i class="fas fa-edit btn-edit" onclick="editProduct('${p.id}')"></i>
                    <i class="fas fa-trash btn-delete" onclick="deleteProduct('${p.id}')"></i>
                </div>
            `;
            list.appendChild(item);
        });
    } catch (e) { console.error(e); }
}

async function renderAdminCategories() {
    try {
        const snapshot = await window.db.collection('categories').orderBy('nome').get();
        const list = document.getElementById('admin-category-list');
        if (!list) return;
        list.innerHTML = '';
        
        snapshot.forEach(doc => {
            const c = doc.data();
            const item = document.createElement('div');
            item.className = 'product-list-item';
            item.innerHTML = `
                <div>
                    <strong>${c.nome}</strong> (${c.slug})
                </div>
                <div class="action-btns">
                    <i class="fas fa-trash btn-delete" onclick="deleteCategory('${c.slug}')"></i>
                </div>
            `;
            list.appendChild(item);
        });
    } catch (e) { console.error(e); }
}

async function updateCategorySelect() {
    try {
        const snapshot = await window.db.collection('categories').orderBy('nome').get();
        const select = document.getElementById('prodCategoria');
        if (!select) return;
        
        select.innerHTML = '<option value="">Selecione uma categoria</option>';
        snapshot.forEach(doc => {
            const c = doc.data();
            select.innerHTML += `<option value="${c.slug}">${c.nome}</option>`;
        });
    } catch (e) { console.error(e); }
}

// Funções de Modal
function openProductModal() {
    document.getElementById('productModalTitle').textContent = 'Novo Produto';
    document.getElementById('productForm').reset();
    document.getElementById('prodId').value = '';
    document.getElementById('productModal').style.display = 'block';
}

function openCategoryModal() {
    document.getElementById('categoryForm').reset();
    document.getElementById('categoryModal').style.display = 'block';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

async function editProduct(id) {
    try {
        const doc = await window.db.collection('products').doc(id).get();
        if (doc.exists) {
            const p = doc.data();
            document.getElementById('productModalTitle').textContent = 'Editar Produto';
            document.getElementById('prodId').value = p.id;
            document.getElementById('prodNome').value = p.nome;
            document.getElementById('prodPreco').value = p.preco;
            document.getElementById('prodCategoria').value = p.categoria;
            document.getElementById('prodImagem').value = p.imagem;
            document.getElementById('prodDescricao').value = p.descricao || '';
            document.getElementById('productModal').style.display = 'block';
        }
    } catch (e) { console.error(e); }
}

async function deleteProduct(id) {
    if(confirm('Deseja realmente excluir este produto?')) {
        try {
            await window.db.collection('products').doc(id).delete();
            await renderAdminProducts();
            await loadDashboardData();
        } catch (e) { alert(e.message); }
    }
}

async function deleteCategory(slug) {
    if(confirm('Deseja realmente excluir esta categoria?')) {
        try {
            await window.db.collection('categories').doc(slug).delete();
            await renderAdminCategories();
            await updateCategorySelect();
            await loadDashboardData();
        } catch (e) { alert(e.message); }
    }
}

// Funções de Limpeza
async function deleteAllProducts() {
    if (!confirm('Deletar TODOS os produtos?')) return;
    const confirm2 = prompt('Digite SIM para confirmar:');
    if (confirm2 !== 'SIM') return;
    
    try {
        const snap = await window.db.collection('products').get();
        const batch = window.db.batch();
        snap.forEach(doc => batch.delete(doc.ref));
        await batch.commit();
        alert('Produtos deletados!');
        location.reload();
    } catch (e) { alert(e.message); }
}

async function deleteAllCategories() {
    if (!confirm('Deletar TODAS as categorias?')) return;
    const confirm2 = prompt('Digite SIM para confirmar:');
    if (confirm2 !== 'SIM') return;
    
    try {
        const snap = await window.db.collection('categories').get();
        const batch = window.db.batch();
        snap.forEach(doc => batch.delete(doc.ref));
        await batch.commit();
        alert('Categorias deletadas!');
        location.reload();
    } catch (e) { alert(e.message); }
}

async function deleteEverything() {
    if (!confirm('LIMPEZA TOTAL?')) return;
    const confirm2 = prompt('Digite SIM para confirmar:');
    if (confirm2 !== 'SIM') return;
    
    try {
        const batch = window.db.batch();
        const pSnap = await window.db.collection('products').get();
        const cSnap = await window.db.collection('categories').get();
        pSnap.forEach(doc => batch.delete(doc.ref));
        cSnap.forEach(doc => batch.delete(doc.ref));
        await batch.commit();
        alert('Banco de dados limpo!');
        location.reload();
    } catch (e) { alert(e.message); }
}

window.onclick = function(event) {
    if (event.target.className === 'modal') {
        event.target.style.display = 'none';
    }
}
